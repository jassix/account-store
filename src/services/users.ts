import { mockUsersHandler } from "./mock/handlers/users";
import type { User, Seller, PaginatedResponse } from "@/types";

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_DATA !== "false";

export const usersService = {
  getAll: async (filters?: {
    role?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<PaginatedResponse<User>> => {
    if (USE_MOCK) {
      return mockUsersHandler.getAll(filters);
    }
    throw new Error("Real API not implemented");
  },

  getById: async (id: string): Promise<User> => {
    if (USE_MOCK) {
      return mockUsersHandler.getById(id);
    }
    throw new Error("Real API not implemented");
  },

  getSeller: async (id: string): Promise<Seller> => {
    if (USE_MOCK) {
      return mockUsersHandler.getSeller(id);
    }
    throw new Error("Real API not implemented");
  },

  getAllSellers: async (): Promise<Seller[]> => {
    if (USE_MOCK) {
      return mockUsersHandler.getAllSellers();
    }
    throw new Error("Real API not implemented");
  },

  updateUser: async (id: string, data: Partial<User>): Promise<User> => {
    if (USE_MOCK) {
      return mockUsersHandler.updateUser(id, data);
    }
    throw new Error("Real API not implemented");
  },

  getStats: async () => {
    if (USE_MOCK) {
      return mockUsersHandler.getStats();
    }
    throw new Error("Real API not implemented");
  },
};
