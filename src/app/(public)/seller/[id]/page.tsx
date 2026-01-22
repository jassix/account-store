"use client";

import { use } from "react";
import { Star, Shield, Calendar, ShoppingBag } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ProductGrid } from "@/components/catalog/product-grid";
import { Pagination } from "@/components/shared/pagination";
import { useSeller } from "@/hooks/use-users";
import { useProducts } from "@/hooks/use-products";
import { formatDate, formatCurrency } from "@/lib/utils";
import { useState } from "react";

interface SellerPageProps {
  params: Promise<{ id: string }>;
}

export default function SellerPage({ params }: SellerPageProps) {
  const { id } = use(params);
  const [page, setPage] = useState(1);
  const { data: seller, isLoading: sellerLoading } = useSeller(id);
  const { data: products, isLoading: productsLoading } = useProducts({
    sellerId: id,
    page,
    limit: 8,
  });

  if (sellerLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-6 mb-12">
          <Skeleton className="h-24 w-24 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-64" />
          </div>
        </div>
        <Skeleton className="h-8 w-32 mb-6" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="aspect-video w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (!seller) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold">Seller not found</h1>
      </div>
    );
  }

  const initials = seller.storeName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Seller Header */}
      <div className="bg-muted/30 rounded-lg p-8 mb-12">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <Avatar className="h-24 w-24 text-2xl">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold">{seller.storeName}</h1>
              {seller.isVerified && (
                <Badge className="gap-1">
                  <Shield className="h-3 w-3" />
                  Verified Seller
                </Badge>
              )}
            </div>
            {seller.storeDescription && (
              <p className="text-muted-foreground mb-4 max-w-2xl">
                {seller.storeDescription}
              </p>
            )}
            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{seller.rating.toFixed(1)}</span>
                <span className="text-muted-foreground">rating</span>
              </div>
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">{seller.totalSales.toLocaleString()}</span>
                <span className="text-muted-foreground">sales</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">
                  Joined {formatDate(seller.joinedAt)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Seller Products */}
      <h2 className="text-2xl font-bold mb-6">
        Products ({products?.meta.total || 0})
      </h2>

      <ProductGrid
        products={products?.data || []}
        isLoading={productsLoading}
      />

      {products?.meta && products.meta.totalPages > 1 && (
        <div className="mt-8">
          <Pagination
            currentPage={products.meta.page}
            totalPages={products.meta.totalPages}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
