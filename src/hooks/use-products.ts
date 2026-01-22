"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { productsService } from "@/services/products";
import type { ProductFilters, CreateProductData, UpdateProductData } from "@/types";

export function useProducts(filters?: ProductFilters) {
  return useQuery({
    queryKey: ["products", filters],
    queryFn: () => productsService.getAll(filters),
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => productsService.getById(id),
    enabled: !!id,
  });
}

export function useFeaturedProducts(limit?: number) {
  return useQuery({
    queryKey: ["products", "featured", limit],
    queryFn: () => productsService.getFeatured(limit),
  });
}

export function useSellerProducts(sellerId: string, filters?: ProductFilters) {
  return useQuery({
    queryKey: ["products", "seller", sellerId, filters],
    queryFn: () => productsService.getSellerProducts(sellerId, filters),
    enabled: !!sellerId,
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ data, sellerId }: { data: CreateProductData; sellerId: string }) =>
      productsService.create(data, sellerId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateProductData }) =>
      productsService.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["product", id] });
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => productsService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}
