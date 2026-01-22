import { mockPayoutsHandler } from "./mock/handlers/payouts";
import type { Payout, PayoutRequest, SellerBalance, PaginatedResponse } from "@/types";

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_DATA !== "false";

export const payoutsService = {
  getSellerPayouts: async (
    sellerId: string,
    filters?: { page?: number; limit?: number }
  ): Promise<PaginatedResponse<Payout>> => {
    if (USE_MOCK) {
      return mockPayoutsHandler.getSellerPayouts(sellerId, filters);
    }
    throw new Error("Real API not implemented");
  },

  getSellerBalance: async (sellerId: string): Promise<SellerBalance> => {
    if (USE_MOCK) {
      return mockPayoutsHandler.getSellerBalance(sellerId);
    }
    throw new Error("Real API not implemented");
  },

  requestPayout: async (sellerId: string, data: PayoutRequest): Promise<Payout> => {
    if (USE_MOCK) {
      return mockPayoutsHandler.requestPayout(sellerId, data);
    }
    throw new Error("Real API not implemented");
  },

  getAllPayouts: async (filters?: {
    status?: string;
    page?: number;
    limit?: number;
  }): Promise<PaginatedResponse<Payout>> => {
    if (USE_MOCK) {
      return mockPayoutsHandler.getAllPayouts(filters);
    }
    throw new Error("Real API not implemented");
  },

  updatePayoutStatus: async (id: string, status: Payout["status"]): Promise<Payout> => {
    if (USE_MOCK) {
      return mockPayoutsHandler.updatePayoutStatus(id, status);
    }
    throw new Error("Real API not implemented");
  },
};
