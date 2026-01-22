import { create } from "zustand";
import type { ProductFilters } from "@/types";

interface FiltersState {
  filters: ProductFilters;
  setFilters: (filters: Partial<ProductFilters>) => void;
  resetFilters: () => void;
  setCategory: (category: string | undefined) => void;
  setPriceRange: (min: number | undefined, max: number | undefined) => void;
  setSearch: (search: string | undefined) => void;
  setSortBy: (sortBy: ProductFilters["sortBy"]) => void;
  setPage: (page: number) => void;
}

const defaultFilters: ProductFilters = {
  page: 1,
  limit: 12,
  sortBy: "newest",
};

export const useFiltersStore = create<FiltersState>((set) => ({
  filters: defaultFilters,

  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters, page: 1 },
    })),

  resetFilters: () => set({ filters: defaultFilters }),

  setCategory: (category) =>
    set((state) => ({
      filters: { ...state.filters, category, page: 1 },
    })),

  setPriceRange: (minPrice, maxPrice) =>
    set((state) => ({
      filters: { ...state.filters, minPrice, maxPrice, page: 1 },
    })),

  setSearch: (search) =>
    set((state) => ({
      filters: { ...state.filters, search, page: 1 },
    })),

  setSortBy: (sortBy) =>
    set((state) => ({
      filters: { ...state.filters, sortBy },
    })),

  setPage: (page) =>
    set((state) => ({
      filters: { ...state.filters, page },
    })),
}));
