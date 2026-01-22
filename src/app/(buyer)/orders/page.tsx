"use client";

import Link from "next/link";
import { Package, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Pagination } from "@/components/shared/pagination";
import { useBuyerOrders } from "@/hooks/use-orders";
import { useAuthStore } from "@/stores/auth-store";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ORDER_STATUS_LABELS, ROUTES } from "@/lib/constants";
import { useState } from "react";
import type { OrderStatus } from "@/types";

const statusColors: Record<OrderStatus, string> = {
  pending: "bg-yellow-500",
  processing: "bg-blue-500",
  completed: "bg-green-500",
  cancelled: "bg-gray-500",
  refunded: "bg-purple-500",
};

export default function OrdersPage() {
  const [page, setPage] = useState(1);
  const user = useAuthStore((state) => state.user);
  const { data, isLoading } = useBuyerOrders(user?.id || "", { page });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <PageHeader title="My Orders" />
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
      </div>
    );
  }

  const orders = data?.data || [];

  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="My Orders"
        description="View and track your order history"
      />

      {orders.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No orders yet"
          message="Your order history will appear here after your first purchase"
          action={
            <Button asChild>
              <Link href={ROUTES.CATALOG}>Start Shopping</Link>
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Card key={order.id}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div>
                  <p className="font-mono text-sm text-muted-foreground">
                    {order.orderNumber}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {formatDate(order.createdAt)}
                  </p>
                </div>
                <Badge className={statusColors[order.status]}>
                  {ORDER_STATUS_LABELS[order.status]}
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">
                      {order.items.length} item{order.items.length > 1 ? "s" : ""}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      from {order.seller.storeName}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="font-semibold">{formatCurrency(order.total)}</p>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={ROUTES.ORDER_DETAIL(order.id)}>
                        View Details
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {data?.meta && data.meta.totalPages > 1 && (
            <div className="mt-8">
              <Pagination
                currentPage={data.meta.page}
                totalPages={data.meta.totalPages}
                onPageChange={setPage}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
