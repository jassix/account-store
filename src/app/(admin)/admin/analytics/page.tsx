"use client";

import {
  DollarSign,
  ShoppingBag,
  Users,
  TrendingUp,
  Package,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHeader } from "@/components/shared/page-header";
import { useOrderStats, useOrders } from "@/hooks/use-orders";
import { useUserStats } from "@/hooks/use-users";
import { useProducts } from "@/hooks/use-products";
import { formatCurrency } from "@/lib/utils";

export default function AdminAnalyticsPage() {
  const { data: orderStats, isLoading: ordersLoading } = useOrderStats();
  const { data: userStats, isLoading: usersLoading } = useUserStats();
  const { data: recentOrders } = useOrders({ limit: 100 });
  const { data: products } = useProducts({ limit: 100 });

  const isLoading = ordersLoading || usersLoading;

  // Calculate some analytics
  const completedOrders =
    recentOrders?.data.filter((o) => o.status === "completed") || [];
  const avgOrderValue =
    completedOrders.length > 0
      ? completedOrders.reduce((sum, o) => sum + o.total, 0) / completedOrders.length
      : 0;

  const activeProducts =
    products?.data.filter((p) => p.status === "active").length || 0;
  const totalProducts = products?.meta?.total || 0;

  // Calculate conversion rate (completed / total orders)
  const conversionRate =
    orderStats?.totalOrders && orderStats.totalOrders > 0
      ? ((orderStats.completedOrders / orderStats.totalOrders) * 100).toFixed(1)
      : "0";

  const statCards = [
    {
      title: "Total Revenue",
      value: formatCurrency(orderStats?.totalRevenue || 0),
      icon: DollarSign,
      color: "text-green-500",
      bg: "bg-green-50 dark:bg-green-950",
      change: "+12.5%",
      trend: "up",
    },
    {
      title: "Platform Fees",
      value: formatCurrency(orderStats?.platformFees || 0),
      icon: TrendingUp,
      color: "text-emerald-500",
      bg: "bg-emerald-50 dark:bg-emerald-950",
      change: "+8.2%",
      trend: "up",
    },
    {
      title: "Total Orders",
      value: orderStats?.totalOrders?.toString() || "0",
      icon: ShoppingBag,
      color: "text-blue-500",
      bg: "bg-blue-50 dark:bg-blue-950",
      change: "+15.3%",
      trend: "up",
    },
    {
      title: "Total Users",
      value: userStats?.totalUsers?.toString() || "0",
      icon: Users,
      color: "text-purple-500",
      bg: "bg-purple-50 dark:bg-purple-950",
      change: "+22.1%",
      trend: "up",
    },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Analytics"
        description="Platform performance and insights"
      />

      {/* Main Stats */}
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
              <Card key={card.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {card.title}
                  </CardTitle>
                  <div className={`p-2 rounded-full ${card.bg}`}>
                    <card.icon className={`h-4 w-4 ${card.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{card.value}</div>
                  <div className="flex items-center gap-1 text-xs mt-1">
                    {card.trend === "up" ? (
                      <ArrowUpRight className="h-3 w-3 text-green-500" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3 text-red-500" />
                    )}
                    <span
                      className={
                        card.trend === "up" ? "text-green-500" : "text-red-500"
                      }
                    >
                      {card.change}
                    </span>
                    <span className="text-muted-foreground">vs last month</span>
                  </div>
                </CardContent>
              </Card>
            ))}
      </div>

      {/* Secondary Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Average Order Value
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {formatCurrency(avgOrderValue)}
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Based on {completedOrders.length} completed orders
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Conversion Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{conversionRate}%</div>
            <p className="text-sm text-muted-foreground mt-1">
              Orders completed successfully
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Active Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {activeProducts}/{totalProducts}
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Products available for sale
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Order Status Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Order Status Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-5">
            <div className="p-4 bg-yellow-50 dark:bg-yellow-950 rounded-lg text-center">
              <p className="text-sm text-muted-foreground">Pending</p>
              <p className="text-3xl font-bold">
                {orderStats?.pendingOrders || 0}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {orderStats?.totalOrders
                  ? (
                      ((orderStats.pendingOrders || 0) / orderStats.totalOrders) *
                      100
                    ).toFixed(1)
                  : 0}
                %
              </p>
            </div>
            <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg text-center">
              <p className="text-sm text-muted-foreground">Processing</p>
              <p className="text-3xl font-bold">
                {orderStats?.processingOrders || 0}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {orderStats?.totalOrders
                  ? (
                      ((orderStats.processingOrders || 0) /
                        orderStats.totalOrders) *
                      100
                    ).toFixed(1)
                  : 0}
                %
              </p>
            </div>
            <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg text-center">
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="text-3xl font-bold">
                {orderStats?.completedOrders || 0}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {orderStats?.totalOrders
                  ? (
                      ((orderStats.completedOrders || 0) /
                        orderStats.totalOrders) *
                      100
                    ).toFixed(1)
                  : 0}
                %
              </p>
            </div>
            <div className="p-4 bg-muted rounded-lg text-center">
              <p className="text-sm text-muted-foreground">Total</p>
              <p className="text-3xl font-bold">{orderStats?.totalOrders || 0}</p>
              <p className="text-xs text-muted-foreground mt-1">All time</p>
            </div>
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950 rounded-lg text-center">
              <p className="text-sm text-muted-foreground">Revenue</p>
              <p className="text-2xl font-bold">
                {formatCurrency(orderStats?.totalRevenue || 0)}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Gross sales
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* User Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>User Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg text-center">
              <Users className="h-8 w-8 mx-auto mb-2 text-blue-500" />
              <p className="text-sm text-muted-foreground">Buyers</p>
              <p className="text-3xl font-bold">{userStats?.buyers || 0}</p>
            </div>
            <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg text-center">
              <Package className="h-8 w-8 mx-auto mb-2 text-green-500" />
              <p className="text-sm text-muted-foreground">Sellers</p>
              <p className="text-3xl font-bold">{userStats?.sellers || 0}</p>
            </div>
            <div className="p-4 bg-purple-50 dark:bg-purple-950 rounded-lg text-center">
              <TrendingUp className="h-8 w-8 mx-auto mb-2 text-purple-500" />
              <p className="text-sm text-muted-foreground">Verified Sellers</p>
              <p className="text-3xl font-bold">
                {userStats?.verifiedSellers || 0}
              </p>
            </div>
            <div className="p-4 bg-orange-50 dark:bg-orange-950 rounded-lg text-center">
              <Users className="h-8 w-8 mx-auto mb-2 text-orange-500" />
              <p className="text-sm text-muted-foreground">Admins</p>
              <p className="text-3xl font-bold">{userStats?.admins || 0}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Fee Breakdown */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Fee Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span className="text-muted-foreground">Gross Revenue</span>
                <span className="font-medium">
                  {formatCurrency(orderStats?.totalRevenue || 0)}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-950 rounded-lg">
                <span className="text-muted-foreground">
                  Platform Fees (10%)
                </span>
                <span className="font-medium text-emerald-600">
                  {formatCurrency(orderStats?.platformFees || 0)}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span className="text-muted-foreground">Seller Payouts</span>
                <span className="font-medium">
                  {formatCurrency(
                    (orderStats?.totalRevenue || 0) -
                      (orderStats?.platformFees || 0)
                  )}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Avg. Fee per Order</span>
                <span className="font-medium">
                  {formatCurrency(
                    orderStats?.completedOrders
                      ? (orderStats.platformFees || 0) / orderStats.completedOrders
                      : 0
                  )}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  Seller Verification Rate
                </span>
                <span className="font-medium">
                  {userStats?.sellers
                    ? (
                        ((userStats.verifiedSellers || 0) / userStats.sellers) *
                        100
                      ).toFixed(1)
                    : 0}
                  %
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Products per Seller</span>
                <span className="font-medium">
                  {userStats?.sellers && totalProducts
                    ? (totalProducts / userStats.sellers).toFixed(1)
                    : 0}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  Orders per Buyer (avg)
                </span>
                <span className="font-medium">
                  {userStats?.buyers && orderStats?.totalOrders
                    ? (orderStats.totalOrders / userStats.buyers).toFixed(1)
                    : 0}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
