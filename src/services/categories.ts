import { mockCategoriesHandler } from "./mock/handlers/categories";
import type { Category, CreateCategoryData, UpdateCategoryData } from "@/types";

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_DATA !== "false";

export const categoriesService = {
  getAll: async (): Promise<Category[]> => {
    if (USE_MOCK) {
      return mockCategoriesHandler.getAll();
    }
    throw new Error("Real API not implemented");
  },

  getById: async (id: string): Promise<Category> => {
    if (USE_MOCK) {
      return mockCategoriesHandler.getById(id);
    }
    throw new Error("Real API not implemented");
  },

  getBySlug: async (slug: string): Promise<Category> => {
    if (USE_MOCK) {
      return mockCategoriesHandler.getBySlug(slug);
    }
    throw new Error("Real API not implemented");
  },

  create: async (data: CreateCategoryData): Promise<Category> => {
    if (USE_MOCK) {
      return mockCategoriesHandler.create(data);
    }
    throw new Error("Real API not implemented");
  },

  update: async (id: string, data: UpdateCategoryData): Promise<Category> => {
    if (USE_MOCK) {
      return mockCategoriesHandler.update(id, data);
    }
    throw new Error("Real API not implemented");
  },

  delete: async (id: string): Promise<void> => {
    if (USE_MOCK) {
      return mockCategoriesHandler.delete(id);
    }
    throw new Error("Real API not implemented");
  },
};
