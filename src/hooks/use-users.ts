"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { usersService } from "@/services/users";
import type { User } from "@/types";

export function useUsers(filters?: {
  role?: string;
  search?: string;
  page?: number;
  limit?: number;
}) {
  return useQuery({
    queryKey: ["users", filters],
    queryFn: () => usersService.getAll(filters),
  });
}

export function useUser(id: string) {
  return useQuery({
    queryKey: ["user", id],
    queryFn: () => usersService.getById(id),
    enabled: !!id,
  });
}

export function useSeller(id: string) {
  return useQuery({
    queryKey: ["seller", id],
    queryFn: () => usersService.getSeller(id),
    enabled: !!id,
  });
}

export function useSellers() {
  return useQuery({
    queryKey: ["sellers"],
    queryFn: () => usersService.getAllSellers(),
  });
}

export function useUserStats() {
  return useQuery({
    queryKey: ["users", "stats"],
    queryFn: () => usersService.getStats(),
  });
}

export function useUpdateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<User> }) =>
      usersService.updateUser(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      queryClient.invalidateQueries({ queryKey: ["user", id] });
    },
  });
}
