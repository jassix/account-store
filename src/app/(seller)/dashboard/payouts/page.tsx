"use client";

import { useState } from "react";
import { Loader2, Wallet } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { useAuthStore } from "@/stores/auth-store";
import {
  useSellerPayouts,
  useSellerBalance,
  useRequestPayout,
} from "@/hooks/use-payouts";
import { formatCurrency, formatDate } from "@/lib/utils";
import { PAYOUT_STATUS_LABELS } from "@/lib/constants";
import {
  payoutRequestSchema,
  type PayoutRequestFormData,
} from "@/lib/validations/profile";
import type { Payout, PayoutStatus } from "@/types";

const statusColors: Record<PayoutStatus, string> = {
  pending: "bg-yellow-500",
  processing: "bg-blue-500",
  completed: "bg-green-500",
  rejected: "bg-red-500",
};

export default function SellerPayoutsPage() {
  const user = useAuthStore((state) => state.user);
  const { data: balance } = useSellerBalance(user?.id || "");
  const { data: payouts, isLoading } = useSellerPayouts(user?.id || "");
  const requestPayout = useRequestPayout();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<PayoutRequestFormData>({
    resolver: zodResolver(payoutRequestSchema),
  });

  const paymentMethod = watch("paymentMethod");

  const onSubmit = async (data: PayoutRequestFormData) => {
    if (!user?.id) return;

    try {
      await requestPayout.mutateAsync({
        sellerId: user.id,
        data,
      });
      toast.success("Payout requested successfully");
      reset();
    } catch (error: any) {
      toast.error(error.message || "Failed to request payout");
    }
  };

  const columns = [
    {
      key: "amount",
      header: "Amount",
      cell: (payout: Payout) => (
        <span className="font-medium">{formatCurrency(payout.amount)}</span>
      ),
    },
    {
      key: "method",
      header: "Method",
      cell: (payout: Payout) => payout.paymentMethod,
    },
    {
      key: "details",
      header: "Details",
      cell: (payout: Payout) => (
        <span className="text-muted-foreground">{payout.paymentDetails}</span>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (payout: Payout) => (
        <Badge className={statusColors[payout.status]}>
          {PAYOUT_STATUS_LABELS[payout.status]}
        </Badge>
      ),
    },
    {
      key: "date",
      header: "Requested",
      cell: (payout: Payout) => formatDate(payout.requestedAt),
    },
  ];

  return (
    <div className="space-y-8">
      <PageHeader title="Payouts" description="Request payouts for your earnings" />

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Available Balance
            </CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">
              {formatCurrency(balance?.available || 0)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-500">
              {formatCurrency(balance?.pending || 0)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Earned</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(balance?.total || 0)}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Request Payout</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="amount">Amount ($)</Label>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="10"
                  max={balance?.available || 0}
                  placeholder="0.00"
                  {...register("amount", { valueAsNumber: true })}
                />
                {errors.amount && (
                  <p className="text-sm text-destructive">
                    {errors.amount.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Payment Method</Label>
                <Select
                  value={paymentMethod}
                  onValueChange={(value) => setValue("paymentMethod", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PayPal">PayPal</SelectItem>
                    <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                    <SelectItem value="Crypto">Crypto</SelectItem>
                  </SelectContent>
                </Select>
                {errors.paymentMethod && (
                  <p className="text-sm text-destructive">
                    {errors.paymentMethod.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="paymentDetails">Payment Details</Label>
                <Input
                  id="paymentDetails"
                  placeholder="Email or wallet address"
                  {...register("paymentDetails")}
                />
                {errors.paymentDetails && (
                  <p className="text-sm text-destructive">
                    {errors.paymentDetails.message}
                  </p>
                )}
              </div>
            </div>

            <Button
              type="submit"
              disabled={requestPayout.isPending || (balance?.available || 0) < 10}
            >
              {requestPayout.isPending && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Request Payout
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Payout History</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={columns}
            data={payouts?.data || []}
            isLoading={isLoading}
            emptyMessage="No payout history"
          />
        </CardContent>
      </Card>
    </div>
  );
}
