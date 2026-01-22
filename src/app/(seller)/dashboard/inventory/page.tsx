"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { Pagination } from "@/components/shared/pagination";
import { useAuthStore } from "@/stores/auth-store";
import { useSellerProducts, useUpdateProduct } from "@/hooks/use-products";
import { formatCurrency } from "@/lib/utils";
import type { Product } from "@/types";

export default function SellerInventoryPage() {
  const [page, setPage] = useState(1);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editStock, setEditStock] = useState(0);
  const user = useAuthStore((state) => state.user);
  const { data, isLoading } = useSellerProducts(user?.id || "", { page });
  const updateProduct = useUpdateProduct();

  const handleEditStock = (product: Product) => {
    setEditingId(product.id);
    setEditStock(product.stock);
  };

  const handleSaveStock = async (productId: string) => {
    try {
      await updateProduct.mutateAsync({
        id: productId,
        data: { stock: editStock },
      });
      toast.success("Stock updated");
      setEditingId(null);
    } catch {
      toast.error("Failed to update stock");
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
      cell: (product: Product) => {
        if (editingId === product.id) {
          return (
            <div className="flex items-center gap-2">
              <Input
                type="number"
                min="0"
                value={editStock}
                onChange={(e) => setEditStock(Number(e.target.value))}
                className="w-20"
              />
              <Button
                size="sm"
                onClick={() => handleSaveStock(product.id)}
                disabled={updateProduct.isPending}
              >
                Save
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setEditingId(null)}
              >
                Cancel
              </Button>
            </div>
          );
        }

        return (
          <div className="flex items-center gap-2">
            <span
              className={
                product.stock === 0
                  ? "text-red-500 font-medium"
                  : product.stock <= 3
                    ? "text-orange-500 font-medium"
                    : ""
              }
            >
              {product.stock}
            </span>
            {product.stock === 0 && (
              <Badge variant="destructive">Out of stock</Badge>
            )}
            {product.stock > 0 && product.stock <= 3 && (
              <Badge variant="secondary">Low stock</Badge>
            )}
          </div>
        );
      },
    },
    {
      key: "actions",
      header: "",
      cell: (product: Product) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => handleEditStock(product)}
          disabled={editingId === product.id}
        >
          Update Stock
        </Button>
      ),
      className: "w-32",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Inventory"
        description="Manage your product stock levels"
      />

      <DataTable
        columns={columns}
        data={data?.data || []}
        isLoading={isLoading}
        emptyMessage="No products to manage"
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
