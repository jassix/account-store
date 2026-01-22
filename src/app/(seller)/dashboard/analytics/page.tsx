"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatsCards } from "@/components/seller/stats-cards";
import { PageHeader } from "@/components/shared/page-header";
import { useAuthStore } from "@/stores/auth-store";
import { useOrderStats, useSellerOrders } from "@/hooks/use-orders";
import { formatCurrency } from "@/lib/utils";

export default function SellerAnalyticsPage() {
  const user = useAuthStore((state) => state.user);
  const { data: stats, isLoading } = useOrderStats(user?.id);
  const { data: orders } = useSellerOrders(user?.id || "", { limit: 100 });

  // Calculate additional stats
  const completedOrders = orders?.data.filter((o) => o.status === "completed") || [];
  const avgOrderValue =
    completedOrders.length > 0
      ? completedOrders.reduce((sum, o) => sum + o.total, 0) / completedOrders.length
      : 0;

  const platformFees =
    completedOrders.reduce((sum, o) => sum + o.platformFee, 0);
  const netRevenue = (stats?.totalRevenue || 0) - platformFees;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Analytics"
        description="Track your store performance"
      />

      <StatsCards
        stats={
          stats || {
            totalOrders: 0,
            completedOrders: 0,
            pendingOrders: 0,
            totalRevenue: 0,
          }
        }
        isLoading={isLoading}
      />

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Average Order Value
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(avgOrderValue)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Platform Fees</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-500">
              -{formatCurrency(platformFees)}
            </div>
            <p className="text-sm text-muted-foreground">10% of sales</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Net Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">
              {formatCurrency(netRevenue)}
            </div>
            <p className="text-sm text-muted-foreground">After platform fees</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Order Status Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="p-4 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
              <p className="text-sm text-muted-foreground">Pending</p>
              <p className="text-2xl font-bold">{stats?.pendingOrders || 0}</p>
            </div>
            <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <p className="text-sm text-muted-foreground">Processing</p>
              <p className="text-2xl font-bold">{stats?.processingOrders || 0}</p>
            </div>
            <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg">
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="text-2xl font-bold">{stats?.completedOrders || 0}</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">Total</p>
              <p className="text-2xl font-bold">{stats?.totalOrders || 0}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
