import { simulateDelay } from "../delay";
import { mockPayouts } from "../data/payouts";
import type { Payout, PayoutRequest, SellerBalance, PaginatedResponse } from "@/types";

let payouts = [...mockPayouts];

export const mockPayoutsHandler = {
  getSellerPayouts: async (
    sellerId: string,
    filters?: { page?: number; limit?: number }
  ): Promise<PaginatedResponse<Payout>> => {
    await simulateDelay(300, 500);

    const filtered = payouts
      .filter((p) => p.sellerId === sellerId)
      .sort(
        (a, b) =>
          new Date(b.requestedAt).getTime() - new Date(a.requestedAt).getTime()
      );

    const page = filters?.page || 1;
    const limit = filters?.limit || 10;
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

  getSellerBalance: async (sellerId: string): Promise<SellerBalance> => {
    await simulateDelay(200, 400);

    // Mock balance calculation
    const pendingPayouts = payouts
      .filter((p) => p.sellerId === sellerId && p.status === "pending")
      .reduce((sum, p) => sum + p.amount, 0);

    const processingPayouts = payouts
      .filter((p) => p.sellerId === sellerId && p.status === "processing")
      .reduce((sum, p) => sum + p.amount, 0);

    // These would come from actual order calculations
    const available = 1250.0 - pendingPayouts - processingPayouts;
    const pending = pendingPayouts + processingPayouts;

    return {
      available: Math.max(0, available),
      pending,
      total: available + pending,
    };
  },

  requestPayout: async (
    sellerId: string,
    data: PayoutRequest
  ): Promise<Payout> => {
    await simulateDelay(400, 800);

    const balance = await mockPayoutsHandler.getSellerBalance(sellerId);

    if (data.amount > balance.available) {
      throw new Error("Insufficient balance");
    }

    if (data.amount < 10) {
      throw new Error("Minimum payout is $10");
    }

    const newPayout: Payout = {
      id: `payout_${Date.now()}`,
      sellerId,
      amount: data.amount,
      status: "pending",
      paymentMethod: data.paymentMethod,
      paymentDetails: data.paymentDetails,
      requestedAt: new Date().toISOString(),
    };

    payouts.unshift(newPayout);
    return newPayout;
  },

  getAllPayouts: async (filters?: {
    status?: string;
    page?: number;
    limit?: number;
  }): Promise<PaginatedResponse<Payout>> => {
    await simulateDelay(300, 500);

    let filtered = [...payouts];

    if (filters?.status) {
      filtered = filtered.filter((p) => p.status === filters.status);
    }

    filtered.sort(
      (a, b) =>
        new Date(b.requestedAt).getTime() - new Date(a.requestedAt).getTime()
    );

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

  updatePayoutStatus: async (
    id: string,
    status: Payout["status"]
  ): Promise<Payout> => {
    await simulateDelay(300, 500);

    const index = payouts.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new Error("Payout not found");
    }

    payouts[index] = {
      ...payouts[index],
      status,
      processedAt:
        status === "completed" || status === "rejected"
          ? new Date().toISOString()
          : undefined,
    };

    return payouts[index];
  },
};
