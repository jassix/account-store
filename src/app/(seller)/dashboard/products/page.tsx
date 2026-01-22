"use client";

import Link from "next/link";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { Pagination } from "@/components/shared/pagination";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { useAuthStore } from "@/stores/auth-store";
import { useSellerProducts, useDeleteProduct } from "@/hooks/use-products";
import { formatCurrency, formatDate } from "@/lib/utils";
import { PRODUCT_STATUS_LABELS, ROUTES } from "@/lib/constants";
import { useState } from "react";
import type { Product, ProductStatus } from "@/types";

const statusColors: Record<ProductStatus, string> = {
  active: "bg-green-500",
  inactive: "bg-gray-500",
  pending: "bg-yellow-500",
  rejected: "bg-red-500",
};

export default function SellerProductsPage() {
  const [page, setPage] = useState(1);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const user = useAuthStore((state) => state.user);
  const { data, isLoading } = useSellerProducts(user?.id || "", { page });
  const deleteProduct = useDeleteProduct();

  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      await deleteProduct.mutateAsync(deleteId);
      toast.success("Product deleted");
      setDeleteId(null);
    } catch {
      toast.error("Failed to delete product");
    }
  };

  const columns = [
    {
      key: "title",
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
      cell: (product: Product) => (
        <span className={product.stock <= 3 ? "text-orange-500 font-medium" : ""}>
          {product.stock}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (product: Product) => (
        <Badge className={statusColors[product.status]}>
          {PRODUCT_STATUS_LABELS[product.status]}
        </Badge>
      ),
    },
    {
      key: "createdAt",
      header: "Created",
      cell: (product: Product) => formatDate(product.createdAt),
    },
    {
      key: "actions",
      header: "",
      cell: (product: Product) => (
        <div className="flex justify-end gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href={ROUTES.DASHBOARD_PRODUCT_EDIT(product.id)}>
              <Pencil className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-destructive"
            onClick={() => setDeleteId(product.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
      className: "w-24",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Products"
        description="Manage your product listings"
        action={
          <Button asChild>
            <Link href={ROUTES.DASHBOARD_PRODUCT_NEW}>
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Link>
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={data?.data || []}
        isLoading={isLoading}
        emptyMessage="No products yet. Create your first product to get started."
      />

      {data?.meta && data.meta.totalPages > 1 && (
        <Pagination
          currentPage={data.meta.page}
          totalPages={data.meta.totalPages}
          onPageChange={setPage}
        />
      )}

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
        title="Delete Product"
        description="Are you sure you want to delete this product? This action cannot be undone."
        confirmText="Delete"
        variant="destructive"
        onConfirm={handleDelete}
        loading={deleteProduct.isPending}
      />
    </div>
  );
}
