import { simulateDelay } from "../delay";
import { mockCategories } from "../data/categories";
import type { Category, CreateCategoryData, UpdateCategoryData } from "@/types";

let categories = [...mockCategories];

export const mockCategoriesHandler = {
  getAll: async (): Promise<Category[]> => {
    await simulateDelay(200, 400);
    return categories;
  },

  getById: async (id: string): Promise<Category> => {
    await simulateDelay(100, 200);

    const category = categories.find((c) => c.id === id);
    if (!category) {
      throw new Error("Category not found");
    }

    return category;
  },

  getBySlug: async (slug: string): Promise<Category> => {
    await simulateDelay(100, 200);

    const category = categories.find((c) => c.slug === slug);
    if (!category) {
      throw new Error("Category not found");
    }

    return category;
  },

  create: async (data: CreateCategoryData): Promise<Category> => {
    await simulateDelay(300, 500);

    const newCategory: Category = {
      id: `cat_${Date.now()}`,
      name: data.name,
      slug: data.slug,
      description: data.description,
      icon: data.icon,
      productCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    categories.push(newCategory);
    return newCategory;
  },

  update: async (id: string, data: UpdateCategoryData): Promise<Category> => {
    await simulateDelay(300, 500);

    const index = categories.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new Error("Category not found");
    }

    categories[index] = {
      ...categories[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    return categories[index];
  },

  delete: async (id: string): Promise<void> => {
    await simulateDelay(200, 400);

    const index = categories.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new Error("Category not found");
    }

    categories.splice(index, 1);
  },
};
