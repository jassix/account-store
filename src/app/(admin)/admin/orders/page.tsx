"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Filter, Eye } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DataTable } from "@/components/shared/data-table";
import { Pagination } from "@/components/shared/pagination";
import { PageHeader } from "@/components/shared/page-header";
import { useOrders } from "@/hooks/use-orders";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ADMIN_ITEMS_PER_PAGE, ORDER_STATUS_LABELS } from "@/lib/constants";
import type { Order, OrderStatus } from "@/types";

const statusColors: Record<OrderStatus, string> = {
  pending: "bg-yellow-500",
  processing: "bg-blue-500",
  completed: "bg-green-500",
  cancelled: "bg-red-500",
  refunded: "bg-gray-500",
};

export default function AdminOrdersPage() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const { data, isLoading } = useOrders({
    page,
    limit: ADMIN_ITEMS_PER_PAGE,
    status: status !== "all" ? (status as OrderStatus) : undefined,
  });

  const columns = [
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
      key: "seller",
      header: "Seller",
      cell: (order: Order) => (
        <div>
          <p className="font-medium">{order.seller.storeName}</p>
          <p className="text-sm text-muted-foreground">{order.seller.name}</p>
        </div>
      ),
    },
    {
      key: "items",
      header: "Items",
      cell: (order: Order) => (
        <span>
          {order.items.reduce((sum, item) => sum + item.quantity, 0)} item(s)
        </span>
      ),
    },
    {
      key: "total",
      header: "Total",
      cell: (order: Order) => (
        <div>
          <p className="font-medium">{formatCurrency(order.total)}</p>
          <p className="text-xs text-muted-foreground">
            Fee: {formatCurrency(order.platformFee)}
          </p>
        </div>
      ),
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
        <Button
          variant="ghost"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedOrder(order);
          }}
        >
          <Eye className="h-4 w-4" />
        </Button>
      ),
      className: "w-12",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Orders"
        description="View and monitor all platform orders"
      />

      <div className="flex flex-col sm:flex-row gap-4">
        <Select
          value={status}
          onValueChange={(value) => {
            setStatus(value);
            setPage(1);
          }}
        >
          <SelectTrigger className="w-[180px]">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="processing">Processing</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
            <SelectItem value="refunded">Refunded</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <DataTable
        columns={columns}
        data={data?.data || []}
        isLoading={isLoading}
        emptyMessage="No orders found"
        onRowClick={(order) => setSelectedOrder(order)}
      />

      {data?.meta && data.meta.totalPages > 1 && (
        <Pagination
          currentPage={data.meta.page}
          totalPages={data.meta.totalPages}
          onPageChange={setPage}
        />
      )}

      {/* Order Detail Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-1">
                    Order Number
                  </h4>
                  <p className="font-medium">{selectedOrder.orderNumber}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-1">
                    Status
                  </h4>
                  <Badge className={statusColors[selectedOrder.status]}>
                    {ORDER_STATUS_LABELS[selectedOrder.status]}
                  </Badge>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-1">
                    Created
                  </h4>
                  <p>{formatDate(selectedOrder.createdAt)}</p>
                </div>
                {selectedOrder.completedAt && (
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-1">
                      Completed
                    </h4>
                    <p>{formatDate(selectedOrder.completedAt)}</p>
                  </div>
                )}
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium mb-3">Participants</h4>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Buyer</p>
                    <p className="font-medium">{selectedOrder.buyer.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {selectedOrder.buyer.email}
                    </p>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Seller</p>
                    <p className="font-medium">{selectedOrder.seller.storeName}</p>
                    <p className="text-sm text-muted-foreground">
                      {selectedOrder.seller.name}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium mb-3">Items</h4>
                <div className="space-y-2">
                  {selectedOrder.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 border rounded-lg"
                    >
                      <div>
                        <p className="font-medium">{item.title}</p>
                        <p className="text-sm text-muted-foreground">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="font-medium">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatCurrency(selectedOrder.subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Platform Fee (10%)</span>
                    <span className="text-orange-500">
                      {formatCurrency(selectedOrder.platformFee)}
                    </span>
                  </div>
                  <div className="flex justify-between font-medium text-lg border-t pt-2">
                    <span>Total</span>
                    <span>{formatCurrency(selectedOrder.total)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
