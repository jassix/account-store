"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ProductGrid } from "@/components/catalog/product-grid";
import { SearchBar } from "@/components/catalog/search-bar";
import { ProductFilters } from "@/components/catalog/product-filters";
import { Pagination } from "@/components/shared/pagination";
import { PageHeader } from "@/components/shared/page-header";
import { useProducts } from "@/hooks/use-products";
import { useFiltersStore } from "@/stores/filters-store";

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const { filters, setPage, setSearch } = useFiltersStore();

  const { data, isLoading } = useProducts({
    ...filters,
    search: query || filters.search,
  });

  const handleSearch = (newQuery: string) => {
    setSearch(newQuery || undefined);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Search Results"
        description={
          query
            ? `Showing results for "${query}"`
            : "Search for accounts across all categories"
        }
      />

      <div className="mb-8 max-w-xl">
        <SearchBar defaultValue={query} onSearch={handleSearch} />
      </div>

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

export default function SearchPage() {
  return (
    <Suspense>
      <SearchContent />
    </Suspense>
  );
}
