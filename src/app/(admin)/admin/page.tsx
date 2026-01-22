"use client";

import Link from "next/link";
import {
  Users,
  Package,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHeader } from "@/components/shared/page-header";
import { useUserStats } from "@/hooks/use-users";
import { useOrderStats, useOrders } from "@/hooks/use-orders";
import { useProducts } from "@/hooks/use-products";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ROUTES, ORDER_STATUS_LABELS } from "@/lib/constants";
import type { Order, Product } from "@/types";

export default function AdminDashboardPage() {
  const { data: userStats, isLoading: usersLoading } = useUserStats();
  const { data: orderStats, isLoading: ordersLoading } = useOrderStats();
  const { data: recentOrders, isLoading: recentOrdersLoading } = useOrders({
    limit: 5,
  });
  const { data: pendingProducts, isLoading: productsLoading } = useProducts({
    status: "pending",
    limit: 5,
  });

  const isLoading = usersLoading || ordersLoading;

  const statCards = [
    {
      title: "Total Users",
      value: userStats?.totalUsers || 0,
      icon: Users,
      color: "text-blue-500",
      href: ROUTES.ADMIN_USERS,
    },
    {
      title: "Active Products",
      value: pendingProducts?.meta?.total !== undefined ? "—" : 0,
      icon: Package,
      color: "text-green-500",
      href: ROUTES.ADMIN_PRODUCTS,
    },
    {
      title: "Total Orders",
      value: orderStats?.totalOrders || 0,
      icon: ShoppingBag,
      color: "text-purple-500",
      href: ROUTES.ADMIN_ORDERS,
    },
    {
      title: "Platform Revenue",
      value: formatCurrency(orderStats?.platformFees || 0),
      icon: DollarSign,
      color: "text-emerald-500",
      href: ROUTES.ADMIN_ANALYTICS,
    },
  ];

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-500",
    processing: "bg-blue-500",
    completed: "bg-green-500",
    cancelled: "bg-red-500",
    refunded: "bg-gray-500",
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Admin Dashboard"
        description="Platform overview and management"
      />

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {isLoading
          ? [...Array(4)].map((_, i) => (
              <Card key={i}>
                <CardHeader className="pb-2">
                  <Skeleton className="h-4 w-24" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-32" />
                </CardContent>
              </Card>
            ))
          : statCards.map((card) => (
              <Link key={card.title} href={card.href}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {card.title}
                    </CardTitle>
                    <card.icon className={`h-4 w-4 ${card.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{card.value}</div>
                  </CardContent>
                </Card>
              </Link>
            ))}
      </div>

      {/* User Distribution */}
      {userStats && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              User Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <p className="text-sm text-muted-foreground">Buyers</p>
                <p className="text-2xl font-bold">{userStats.buyers}</p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                <p className="text-sm text-muted-foreground">Sellers</p>
                <p className="text-2xl font-bold">{userStats.sellers}</p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
                <p className="text-sm text-muted-foreground">Verified Sellers</p>
                <p className="text-2xl font-bold">{userStats.verifiedSellers}</p>
              </div>
              <div className="p-4 bg-orange-50 dark:bg-orange-950 rounded-lg">
                <p className="text-sm text-muted-foreground">Admins</p>
                <p className="text-2xl font-bold">{userStats.admins}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Orders */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5" />
              Recent Orders
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href={ROUTES.ADMIN_ORDERS}>
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentOrdersLoading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : recentOrders?.data.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                No orders yet
              </p>
            ) : (
              <div className="space-y-4">
                {recentOrders?.data.map((order: Order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div>
                      <p className="font-medium">{order.orderNumber}</p>
                      <p className="text-sm text-muted-foreground">
                        {order.buyer.name}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge className={statusColors[order.status]}>
                        {ORDER_STATUS_LABELS[order.status]}
                      </Badge>
                      <p className="text-sm text-muted-foreground mt-1">
                        {formatCurrency(order.total)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pending Products for Review */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-orange-500" />
              Pending Review
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href={`${ROUTES.ADMIN_PRODUCTS}?status=pending`}>
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {productsLoading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : pendingProducts?.data.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                No products pending review
              </p>
            ) : (
              <div className="space-y-4">
                {pendingProducts?.data.map((product: Product) => (
                  <Link
                    key={product.id}
                    href={ROUTES.ADMIN_PRODUCT_DETAIL(product.id)}
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div>
                      <p className="font-medium line-clamp-1">{product.title}</p>
                      <p className="text-sm text-muted-foreground">
                        by {product.seller.storeName}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge variant="secondary">Pending</Badge>
                      <p className="text-sm text-muted-foreground mt-1">
                        {formatCurrency(product.price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Order Stats */}
      {orderStats && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Order Statistics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-5">
              <div className="p-4 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold">{orderStats.pendingOrders}</p>
              </div>
              <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <p className="text-sm text-muted-foreground">Processing</p>
                <p className="text-2xl font-bold">{orderStats.processingOrders}</p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold">{orderStats.completedOrders}</p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold">
                  {formatCurrency(orderStats.totalRevenue)}
                </p>
              </div>
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950 rounded-lg">
                <p className="text-sm text-muted-foreground">Platform Fees</p>
                <p className="text-2xl font-bold text-emerald-600">
                  {formatCurrency(orderStats.platformFees)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
