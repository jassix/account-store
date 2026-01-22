"use client";

import { useEffect } from "react";
import { use } from "react";
import { ProductGrid } from "@/components/catalog/product-grid";
import { CategoryNav } from "@/components/catalog/category-nav";
import { ProductFilters } from "@/components/catalog/product-filters";
import { Pagination } from "@/components/shared/pagination";
import { PageHeader } from "@/components/shared/page-header";
import { useProducts } from "@/hooks/use-products";
import { useCategories, useCategoryBySlug } from "@/hooks/use-categories";
import { useFiltersStore } from "@/stores/filters-store";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = use(params);
  const { filters, setPage, setCategory } = useFiltersStore();
  const { data: categories } = useCategories();
  const { data: category } = useCategoryBySlug(categorySlug);
  const { data, isLoading } = useProducts({ ...filters, category: categorySlug });

  useEffect(() => {
    setCategory(categorySlug);
  }, [categorySlug, setCategory]);

  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title={category?.name || "Category"}
        description={category?.description || "Browse products in this category"}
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
