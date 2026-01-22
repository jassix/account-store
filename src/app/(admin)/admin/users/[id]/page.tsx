"use client";

import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Mail,
  Calendar,
  Store,
  ShieldCheck,
  Package,
  ShoppingBag,
  Star,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { useUser, useUpdateUser } from "@/hooks/use-users";
import { useOrders } from "@/hooks/use-orders";
import { useSellerProducts } from "@/hooks/use-products";
import { formatDate, formatCurrency } from "@/lib/utils";
import { ROUTES, ORDER_STATUS_LABELS } from "@/lib/constants";
import type { Order, Product, Seller } from "@/types";

const roleColors: Record<string, string> = {
  buyer: "bg-blue-500",
  seller: "bg-green-500",
  admin: "bg-purple-500",
};

const statusColors: Record<string, string> = {
  pending: "bg-yellow-500",
  processing: "bg-blue-500",
  completed: "bg-green-500",
  cancelled: "bg-red-500",
  refunded: "bg-gray-500",
};

export default function AdminUserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { data: user, isLoading } = useUser(id);
  const updateUser = useUpdateUser();

  // Fetch orders based on role
  const { data: buyerOrders } = useOrders({
    buyerId: user?.role === "buyer" ? id : undefined,
    limit: 10,
  });

  const { data: sellerOrders } = useOrders({
    sellerId: user?.role === "seller" ? id : undefined,
    limit: 10,
  });

  const { data: sellerProducts } = useSellerProducts(
    user?.role === "seller" ? id : "",
    { limit: 10 }
  );

  const orders = user?.role === "buyer" ? buyerOrders : sellerOrders;

  const handleVerifySeller = async () => {
    try {
      await updateUser.mutateAsync({
        id,
        data: { isVerified: true } as any,
      });
      toast.success("Seller verified successfully");
    } catch {
      toast.error("Failed to verify seller");
    }
  };

  const handleUnverifySeller = async () => {
    try {
      await updateUser.mutateAsync({
        id,
        data: { isVerified: false } as any,
      });
      toast.success("Seller unverified");
    } catch {
      toast.error("Failed to update seller");
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">User not found</p>
        <Button variant="link" asChild>
          <Link href={ROUTES.ADMIN_USERS}>Back to users</Link>
        </Button>
      </div>
    );
  }

  const seller = user.role === "seller" ? (user as Seller) : null;
  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const orderColumns = [
    {
      key: "order",
      header: "Order",
      cell: (order: Order) => (
        <div>
          <p className="font-medium">{order.orderNumber}</p>
          <p className="text-sm text-muted-foreground">
            {formatDate(order.createdAt)}
          </p>
        </div>
      ),
    },
    {
      key: "total",
      header: "Total",
      cell: (order: Order) => formatCurrency(order.total),
    },
    {
      key: "status",
      header: "Status",
      cell: (order: Order) => (
        <Badge className={statusColors[order.status]}>
          {ORDER_STATUS_LABELS[order.status]}
        </Badge>
      ),
    },
  ];

  const productColumns = [
    {
      key: "product",
      header: "Product",
      cell: (product: Product) => (
        <div>
          <p className="font-medium line-clamp-1">{product.title}</p>
          <p className="text-sm text-muted-foreground">{product.accountType}</p>
        </div>
      ),
    },
    {
      key: "price",
      header: "Price",
      cell: (product: Product) => formatCurrency(product.price),
    },
    {
      key: "stock",
      header: "Stock",
      cell: (product: Product) => product.stock,
    },
    {
      key: "status",
      header: "Status",
      cell: (product: Product) => (
        <Badge variant={product.status === "active" ? "default" : "secondary"}>
          {product.status}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href={ROUTES.ADMIN_USERS}>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <PageHeader title="User Details" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* User Profile Card */}
        <Card className="lg:col-span-1">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <Avatar className="h-24 w-24 mb-4">
                <AvatarFallback className="text-2xl">{initials}</AvatarFallback>
              </Avatar>
              <h2 className="text-xl font-semibold">{user.name}</h2>
              {seller?.storeName && (
                <p className="text-muted-foreground">{seller.storeName}</p>
              )}
              <div className="flex items-center gap-2 mt-2">
                <Badge className={roleColors[user.role]}>{user.role}</Badge>
                {seller && (
                  seller.isVerified ? (
                    <Badge variant="outline" className="border-green-500 text-green-500">
                      Verified
                    </Badge>
                  ) : (
                    <Badge variant="secondary">Unverified</Badge>
                  )
                )}
              </div>

              <div className="w-full mt-6 space-y-3 text-sm text-left">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Joined {formatDate(user.createdAt)}</span>
                </div>
                {seller && (
                  <>
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-muted-foreground" />
                      <span>Rating: {seller.rating?.toFixed(1) || "N/A"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                      <span>
                        Total Sales: {seller.totalSales?.toLocaleString() || 0}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {seller && (
                <div className="w-full mt-6">
                  {seller.isVerified ? (
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={handleUnverifySeller}
                      disabled={updateUser.isPending}
                    >
                      Remove Verification
                    </Button>
                  ) : (
                    <Button
                      className="w-full"
                      onClick={handleVerifySeller}
                      disabled={updateUser.isPending}
                    >
                      <ShieldCheck className="mr-2 h-4 w-4" />
                      Verify Seller
                    </Button>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Activity Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Orders */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5" />
                {user.role === "buyer" ? "Purchase History" : "Sales History"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <DataTable
                columns={orderColumns}
                data={orders?.data || []}
                emptyMessage="No orders found"
              />
            </CardContent>
          </Card>

          {/* Seller Products */}
          {seller && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Products
                </CardTitle>
              </CardHeader>
              <CardContent>
                <DataTable
                  columns={productColumns}
                  data={sellerProducts?.data || []}
                  emptyMessage="No products found"
                  onRowClick={(product) =>
                    router.push(ROUTES.ADMIN_PRODUCT_DETAIL(product.id))
                  }
                />
              </CardContent>
            </Card>
          )}

          {/* Seller Description */}
          {seller?.storeDescription && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Store className="h-5 w-5" />
                  Store Description
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{seller.storeDescription}</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
