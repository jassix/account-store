"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, Filter } from "lucide-react";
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
import { DataTable } from "@/components/shared/data-table";
import { Pagination } from "@/components/shared/pagination";
import { PageHeader } from "@/components/shared/page-header";
import { useProducts } from "@/hooks/use-products";
import { useDebounce } from "@/hooks/use-debounce";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ROUTES, ADMIN_ITEMS_PER_PAGE, PRODUCT_STATUS_LABELS } from "@/lib/constants";
import type { Product, ProductStatus } from "@/types";

const statusColors: Record<ProductStatus, string> = {
  active: "bg-green-500",
  inactive: "bg-gray-500",
  pending: "bg-yellow-500",
  rejected: "bg-red-500",
};

export default function AdminProductsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialStatus = searchParams.get("status") || "all";

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<string>(initialStatus);

  const debouncedSearch = useDebounce(search, 300);

  const { data, isLoading } = useProducts({
    page,
    limit: ADMIN_ITEMS_PER_PAGE,
    search: debouncedSearch || undefined,
    status: status !== "all" ? (status as ProductStatus) : undefined,
  });

  const columns = [
    {
      key: "product",
      header: "Product",
      cell: (product: Product) => (
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-md overflow-hidden bg-muted">
            <img
              src={product.images[0] || "/placeholder.svg"}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="font-medium line-clamp-1">{product.title}</p>
            <p className="text-sm text-muted-foreground">{product.accountType}</p>
          </div>
        </div>
      ),
    },
    {
      key: "seller",
      header: "Seller",
      cell: (product: Product) => (
        <div>
          <p className="font-medium">{product.seller.storeName}</p>
          {product.seller.isVerified && (
            <Badge variant="outline" className="text-xs">Verified</Badge>
          )}
        </div>
      ),
    },
    {
      key: "category",
      header: "Category",
      cell: (product: Product) => product.category.name,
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
        <span
          className={
            product.stock === 0
              ? "text-red-500"
              : product.stock <= 3
                ? "text-orange-500"
                : ""
          }
        >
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
      key: "created",
      header: "Created",
      cell: (product: Product) => formatDate(product.createdAt),
    },
    {
      key: "actions",
      header: "",
      cell: (product: Product) => (
        <Button variant="ghost" size="sm" asChild>
          <Link href={ROUTES.ADMIN_PRODUCT_DETAIL(product.id)}>Review</Link>
        </Button>
      ),
      className: "w-20",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Products"
        description="Review and moderate product listings"
      />

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="pl-9"
          />
        </div>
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
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="pending">Pending Review</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <DataTable
        columns={columns}
        data={data?.data || []}
        isLoading={isLoading}
        emptyMessage="No products found"
        onRowClick={(product) => router.push(ROUTES.ADMIN_PRODUCT_DETAIL(product.id))}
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
