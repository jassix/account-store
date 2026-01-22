"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Store, User } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import { useAuthStore } from "@/stores/auth-store";
import { useUpdateProfile } from "@/hooks/use-auth";
import {
  sellerProfileSchema,
  type SellerProfileFormData,
} from "@/lib/validations/profile";
import { formatDate } from "@/lib/utils";
import type { Seller } from "@/types";

export default function SellerSettingsPage() {
  const user = useAuthStore((state) => state.user) as Seller;
  const updateProfile = useUpdateProfile();

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<SellerProfileFormData>({
    resolver: zodResolver(sellerProfileSchema),
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      storeName: user?.storeName || "",
      storeDescription: user?.storeDescription || "",
    },
  });

  const onSubmit = (data: SellerProfileFormData) => {
    updateProfile.mutate(data as any, {
      onSuccess: () => {
        toast.success("Settings updated successfully");
      },
      onError: () => {
        toast.error("Failed to update settings");
      },
    });
  };

  const initials = user?.storeName
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="space-y-8">
      <PageHeader title="Settings" description="Manage your seller account" />

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-1">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <Avatar className="h-24 w-24 mb-4">
                <AvatarFallback className="text-2xl">{initials}</AvatarFallback>
              </Avatar>
              <h2 className="text-xl font-semibold">{user?.storeName}</h2>
              <div className="flex items-center gap-2 mt-2">
                {user?.isVerified ? (
                  <Badge>Verified Seller</Badge>
                ) : (
                  <Badge variant="secondary">Unverified</Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Member since {user?.joinedAt ? formatDate(user.joinedAt) : "N/A"}
              </p>
              <div className="mt-4 text-sm">
                <p>
                  <span className="text-muted-foreground">Rating:</span>{" "}
                  {user?.rating?.toFixed(1) || "N/A"}
                </p>
                <p>
                  <span className="text-muted-foreground">Total Sales:</span>{" "}
                  {user?.totalSales?.toLocaleString() || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Store className="h-5 w-5" />
              Store Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Your Name</Label>
                  <Input id="name" {...register("name")} />
                  {errors.name && (
                    <p className="text-sm text-destructive">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" {...register("email")} />
                  {errors.email && (
                    <p className="text-sm text-destructive">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="storeName">Store Name</Label>
                <Input id="storeName" {...register("storeName")} />
                {errors.storeName && (
                  <p className="text-sm text-destructive">
                    {errors.storeName.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="storeDescription">Store Description</Label>
                <Textarea
                  id="storeDescription"
                  placeholder="Tell customers about your store..."
                  rows={4}
                  {...register("storeDescription")}
                />
                {errors.storeDescription && (
                  <p className="text-sm text-destructive">
                    {errors.storeDescription.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={!isDirty || updateProfile.isPending}
              >
                {updateProfile.isPending && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Save Changes
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
