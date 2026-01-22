import { mockProductsHandler } from "./mock/handlers/products";
import type {
  Product,
  ProductFilters,
  PaginatedResponse,
  CreateProductData,
  UpdateProductData,
} from "@/types";

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_DATA !== "false";

export const productsService = {
  getAll: async (filters?: ProductFilters): Promise<PaginatedResponse<Product>> => {
    if (USE_MOCK) {
      return mockProductsHandler.getAll(filters);
    }
    throw new Error("Real API not implemented");
  },

  getById: async (id: string): Promise<Product> => {
    if (USE_MOCK) {
      return mockProductsHandler.getById(id);
    }
    throw new Error("Real API not implemented");
  },

  create: async (data: CreateProductData, sellerId: string): Promise<Product> => {
    if (USE_MOCK) {
      return mockProductsHandler.create(data, sellerId);
    }
    throw new Error("Real API not implemented");
  },

  update: async (id: string, data: UpdateProductData): Promise<Product> => {
    if (USE_MOCK) {
      return mockProductsHandler.update(id, data);
    }
    throw new Error("Real API not implemented");
  },

  delete: async (id: string): Promise<void> => {
    if (USE_MOCK) {
      return mockProductsHandler.delete(id);
    }
    throw new Error("Real API not implemented");
  },

  getSellerProducts: async (
    sellerId: string,
    filters?: ProductFilters
  ): Promise<PaginatedResponse<Product>> => {
    if (USE_MOCK) {
      return mockProductsHandler.getSellerProducts(sellerId, filters);
    }
    throw new Error("Real API not implemented");
  },

  getFeatured: async (limit?: number): Promise<Product[]> => {
    if (USE_MOCK) {
      return mockProductsHandler.getFeatured(limit);
    }
    throw new Error("Real API not implemented");
  },
};
