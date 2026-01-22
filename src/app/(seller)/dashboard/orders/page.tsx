"use client";

import Link from "next/link";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { Pagination } from "@/components/shared/pagination";
import { useAuthStore } from "@/stores/auth-store";
import { useSellerOrders } from "@/hooks/use-orders";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ORDER_STATUS_LABELS, ROUTES } from "@/lib/constants";
import { useState } from "react";
import type { Order, OrderStatus } from "@/types";

const statusColors: Record<OrderStatus, string> = {
  pending: "bg-yellow-500",
  processing: "bg-blue-500",
  completed: "bg-green-500",
  cancelled: "bg-gray-500",
  refunded: "bg-purple-500",
};

export default function SellerOrdersPage() {
  const [page, setPage] = useState(1);
  const user = useAuthStore((state) => state.user);
  const { data, isLoading } = useSellerOrders(user?.id || "", { page });

  const columns = [
    {
      key: "orderNumber",
      header: "Order",
      cell: (order: Order) => (
        <div>
          <p className="font-mono text-sm">{order.orderNumber}</p>
          <p className="text-sm text-muted-foreground">
            {formatDate(order.createdAt)}
          </p>
        </div>
      ),
    },
    {
      key: "buyer",
      header: "Buyer",
      cell: (order: Order) => (
        <div>
          <p className="font-medium">{order.buyer.name}</p>
          <p className="text-sm text-muted-foreground">{order.buyer.email}</p>
        </div>
      ),
    },
    {
      key: "items",
      header: "Items",
      cell: (order: Order) => (
        <span>
          {order.items.length} item{order.items.length > 1 ? "s" : ""}
        </span>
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
    {
      key: "actions",
      header: "",
      cell: (order: Order) => (
        <Button variant="ghost" size="icon" asChild>
          <Link href={ROUTES.DASHBOARD_ORDER_DETAIL(order.id)}>
            <Eye className="h-4 w-4" />
          </Link>
        </Button>
      ),
      className: "w-16",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Orders"
        description="Manage and fulfill customer orders"
      />

      <DataTable
        columns={columns}
        data={data?.data || []}
        isLoading={isLoading}
        emptyMessage="No orders yet"
      />

      {data?.meta && data.meta.totalPages > 1 && (
        <Pagination
          currentPage={data.meta.page}
          totalPages={data.meta.totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}
