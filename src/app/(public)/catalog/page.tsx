"use client";

import { useEffect } from "react";
import { ProductGrid } from "@/components/catalog/product-grid";
import { CategoryNav } from "@/components/catalog/category-nav";
import { ProductFilters } from "@/components/catalog/product-filters";
import { Pagination } from "@/components/shared/pagination";
import { PageHeader } from "@/components/shared/page-header";
import { useProducts } from "@/hooks/use-products";
import { useCategories } from "@/hooks/use-categories";
import { useFiltersStore } from "@/stores/filters-store";

export default function CatalogPage() {
  const { filters, setPage, resetFilters } = useFiltersStore();
  const { data: categories } = useCategories();
  const { data, isLoading } = useProducts(filters);

  useEffect(() => {
    resetFilters();
  }, [resetFilters]);

  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="All Products"
        description="Browse our complete catalog of pre-registered accounts"
      />

      {categories && <CategoryNav categories={categories} />}

      <div className="flex justify-end mb-6">
        <ProductFilters />
      </div>

      <ProductGrid products={data?.data || []} isLoading={isLoading} />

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
  );
}
