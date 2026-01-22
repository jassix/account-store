"use client";

import { use, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useOrder, useUpdateOrderStatus } from "@/hooks/use-orders";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { ORDER_STATUS_LABELS, ROUTES } from "@/lib/constants";
import type { OrderStatus } from "@/types";

const statusColors: Record<OrderStatus, string> = {
  pending: "bg-yellow-500",
  processing: "bg-blue-500",
  completed: "bg-green-500",
  cancelled: "bg-gray-500",
  refunded: "bg-purple-500",
};

interface OrderDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function SellerOrderDetailPage({ params }: OrderDetailPageProps) {
  const { id } = use(params);
  const { data: order, isLoading } = useOrder(id);
  const updateStatus = useUpdateOrderStatus();
  const [accountData, setAccountData] = useState("");

  const handleComplete = async () => {
    if (!accountData.trim()) {
      toast.error("Please provide account details");
      return;
    }

    try {
      await updateStatus.mutateAsync({
        id,
        status: "completed",
        accountData,
      });
      toast.success("Order completed");
    } catch {
      toast.error("Failed to complete order");
    }
  };

  const handleProcess = async () => {
    try {
      await updateStatus.mutateAsync({
        id,
        status: "processing",
      });
      toast.success("Order marked as processing");
    } catch {
      toast.error("Failed to update order");
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold mb-4">Order not found</h1>
        <Button asChild>
          <Link href={ROUTES.DASHBOARD_ORDERS}>Back to Orders</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Button variant="ghost" asChild>
        <Link href={ROUTES.DASHBOARD_ORDERS}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Orders
        </Link>
      </Button>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Order Details</h1>
          <p className="text-muted-foreground font-mono">{order.orderNumber}</p>
        </div>
        <Badge className={statusColors[order.status]}>
          {ORDER_STATUS_LABELS[order.status]}
        </Badge>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Order Items</CardTitle>
          </CardHeader>
          <CardContent>
            {order.items.map((item) => (
              <div key={item.id} className="py-4 border-b last:border-0">
                <div className="flex justify-between mb-2">
                  <span className="font-medium">{item.title}</span>
                  <span>x{item.quantity}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Unit price</span>
                  <span>{formatCurrency(item.price)}</span>
                </div>
              </div>
            ))}
            <Separator className="my-4" />
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>{formatCurrency(order.total)}</span>
            </div>
            <div className="flex justify-between text-sm text-muted-foreground mt-2">
              <span>Platform fee (10%)</span>
              <span>-{formatCurrency(order.platformFee)}</span>
            </div>
            <div className="flex justify-between font-semibold text-green-600 mt-2">
              <span>Your earnings</span>
              <span>{formatCurrency(order.subtotal - order.platformFee)}</span>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Buyer Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="font-medium">{order.buyer.name}</p>
              <p className="text-muted-foreground">{order.buyer.email}</p>
              <p className="text-sm text-muted-foreground">
                Order placed: {formatDateTime(order.createdAt)}
              </p>
            </CardContent>
          </Card>

          {order.status === "pending" && (
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  className="w-full"
                  onClick={handleProcess}
                  disabled={updateStatus.isPending}
                >
                  {updateStatus.isPending && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Mark as Processing
                </Button>
              </CardContent>
            </Card>
          )}

          {order.status === "processing" && (
            <Card>
              <CardHeader>
                <CardTitle>Complete Order</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="accountData">Account Details</Label>
                  <Textarea
                    id="accountData"
                    placeholder="Enter account credentials (email, password, etc.)"
                    rows={4}
                    value={accountData}
                    onChange={(e) => setAccountData(e.target.value)}
                  />
                  <p className="text-sm text-muted-foreground">
                    This will be shared with the buyer upon completion.
                  </p>
                </div>
                <Button
                  className="w-full"
                  onClick={handleComplete}
                  disabled={updateStatus.isPending}
                >
                  {updateStatus.isPending ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <CheckCircle className="mr-2 h-4 w-4" />
                  )}
                  Complete Order
                </Button>
              </CardContent>
            </Card>
          )}

          {order.status === "completed" && (
            <Card className="border-green-500">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="h-5 w-5" />
                  <span className="font-medium">Order Completed</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  Completed at: {order.completedAt && formatDateTime(order.completedAt)}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
