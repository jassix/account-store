import { mockOrdersHandler } from "./mock/handlers/orders";
import type {
  Order,
  OrderFilters,
  PaginatedResponse,
  CreateOrderData,
  CartItem,
} from "@/types";

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_DATA !== "false";

export const ordersService = {
  getAll: async (filters?: OrderFilters): Promise<PaginatedResponse<Order>> => {
    if (USE_MOCK) {
      return mockOrdersHandler.getAll(filters);
    }
    throw new Error("Real API not implemented");
  },

  getById: async (id: string): Promise<Order> => {
    if (USE_MOCK) {
      return mockOrdersHandler.getById(id);
    }
    throw new Error("Real API not implemented");
  },

  create: async (
    data: CreateOrderData,
    buyer: { id: string; name: string; email: string },
    cartItems: CartItem[]
  ): Promise<Order> => {
    if (USE_MOCK) {
      return mockOrdersHandler.create(data, buyer, cartItems);
    }
    throw new Error("Real API not implemented");
  },

  updateStatus: async (
    id: string,
    status: Order["status"],
    accountData?: string
  ): Promise<Order> => {
    if (USE_MOCK) {
      return mockOrdersHandler.updateStatus(id, status, accountData);
    }
    throw new Error("Real API not implemented");
  },

  getBuyerOrders: async (
    buyerId: string,
    filters?: OrderFilters
  ): Promise<PaginatedResponse<Order>> => {
    if (USE_MOCK) {
      return mockOrdersHandler.getBuyerOrders(buyerId, filters);
    }
    throw new Error("Real API not implemented");
  },

  getSellerOrders: async (
    sellerId: string,
    filters?: OrderFilters
  ): Promise<PaginatedResponse<Order>> => {
    if (USE_MOCK) {
      return mockOrdersHandler.getSellerOrders(sellerId, filters);
    }
    throw new Error("Real API not implemented");
  },

  getStats: async (sellerId?: string) => {
    if (USE_MOCK) {
      return mockOrdersHandler.getStats(sellerId);
    }
    throw new Error("Real API not implemented");
  },
};
