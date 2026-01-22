"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ordersService } from "@/services/orders";
import type { OrderFilters, CreateOrderData, Order, CartItem } from "@/types";

export function useOrders(filters?: OrderFilters) {
  return useQuery({
    queryKey: ["orders", filters],
    queryFn: () => ordersService.getAll(filters),
  });
}

export function useOrder(id: string) {
  return useQuery({
    queryKey: ["order", id],
    queryFn: () => ordersService.getById(id),
    enabled: !!id,
  });
}

export function useBuyerOrders(buyerId: string, filters?: OrderFilters) {
  return useQuery({
    queryKey: ["orders", "buyer", buyerId, filters],
    queryFn: () => ordersService.getBuyerOrders(buyerId, filters),
    enabled: !!buyerId,
  });
}

export function useSellerOrders(sellerId: string, filters?: OrderFilters) {
  return useQuery({
    queryKey: ["orders", "seller", sellerId, filters],
    queryFn: () => ordersService.getSellerOrders(sellerId, filters),
    enabled: !!sellerId,
  });
}

export function useOrderStats(sellerId?: string) {
  return useQuery({
    queryKey: ["orders", "stats", sellerId],
    queryFn: () => ordersService.getStats(sellerId),
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      data,
      buyer,
      cartItems,
    }: {
      data: CreateOrderData;
      buyer: { id: string; name: string; email: string };
      cartItems: CartItem[];
    }) => ordersService.create(data, buyer, cartItems),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      status,
      accountData,
    }: {
      id: string;
      status: Order["status"];
      accountData?: string;
    }) => ordersService.updateStatus(id, status, accountData),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["order", id] });
    },
  });
}
