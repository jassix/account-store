import { simulateDelay } from "../delay";
import { allMockUsers, mockSellers } from "../data/users";
import type { User, Seller, PaginatedResponse } from "@/types";

export const mockUsersHandler = {
  getAll: async (filters?: {
    role?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<PaginatedResponse<User>> => {
    await simulateDelay(300, 600);

    let filtered = [...allMockUsers];

    if (filters?.role) {
      filtered = filtered.filter((u) => u.role === filters.role);
    }

    if (filters?.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(
        (u) =>
          u.name.toLowerCase().includes(search) ||
          u.email.toLowerCase().includes(search)
      );
    }

    const page = filters?.page || 1;
    const limit = filters?.limit || 20;
    const start = (page - 1) * limit;
    const paginated = filtered.slice(start, start + limit);

    return {
      data: paginated,
      meta: {
        total: filtered.length,
        page,
        limit,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  },

  getById: async (id: string): Promise<User> => {
    await simulateDelay(200, 400);

    const user = allMockUsers.find((u) => u.id === id);
    if (!user) {
      throw new Error("User not found");
    }

    return user;
  },

  getSeller: async (id: string): Promise<Seller> => {
    await simulateDelay(200, 400);

    const seller = mockSellers.find((s) => s.id === id);
    if (!seller) {
      throw new Error("Seller not found");
    }

    return seller;
  },

  getAllSellers: async (): Promise<Seller[]> => {
    await simulateDelay(200, 400);
    return mockSellers;
  },

  updateUser: async (id: string, data: Partial<User>): Promise<User> => {
    await simulateDelay(300, 500);

    const index = allMockUsers.findIndex((u) => u.id === id);
    if (index === -1) {
      throw new Error("User not found");
    }

    const updated = {
      ...allMockUsers[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    return updated;
  },

  getStats: async () => {
    await simulateDelay(200, 400);

    return {
      totalUsers: allMockUsers.length,
      buyers: allMockUsers.filter((u) => u.role === "buyer").length,
      sellers: mockSellers.length,
      admins: allMockUsers.filter((u) => u.role === "admin").length,
      verifiedSellers: mockSellers.filter((s) => s.isVerified).length,
    };
  },
};
