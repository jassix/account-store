"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { payoutsService } from "@/services/payouts";
import type { PayoutRequest, Payout } from "@/types";

export function useSellerPayouts(
  sellerId: string,
  filters?: { page?: number; limit?: number }
) {
  return useQuery({
    queryKey: ["payouts", "seller", sellerId, filters],
    queryFn: () => payoutsService.getSellerPayouts(sellerId, filters),
    enabled: !!sellerId,
  });
}

export function useSellerBalance(sellerId: string) {
  return useQuery({
    queryKey: ["balance", sellerId],
    queryFn: () => payoutsService.getSellerBalance(sellerId),
    enabled: !!sellerId,
  });
}

export function useRequestPayout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ sellerId, data }: { sellerId: string; data: PayoutRequest }) =>
      payoutsService.requestPayout(sellerId, data),
    onSuccess: (_, { sellerId }) => {
      queryClient.invalidateQueries({ queryKey: ["payouts", "seller", sellerId] });
      queryClient.invalidateQueries({ queryKey: ["balance", sellerId] });
    },
  });
}

export function useAllPayouts(filters?: {
  status?: string;
  page?: number;
  limit?: number;
}) {
  return useQuery({
    queryKey: ["payouts", "all", filters],
    queryFn: () => payoutsService.getAllPayouts(filters),
  });
}

export function useUpdatePayoutStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: Payout["status"] }) =>
      payoutsService.updatePayoutStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["payouts"] });
    },
  });
}
