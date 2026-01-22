import { simulateDelay } from "../delay";
import { mockProducts } from "../data/products";
import { mockCategories } from "../data/categories";
import type {
  Product,
  ProductFilters,
  PaginatedResponse,
  CreateProductData,
  UpdateProductData,
} from "@/types";

let products = [...mockProducts];

export const mockProductsHandler = {
  getAll: async (filters?: ProductFilters): Promise<PaginatedResponse<Product>> => {
    await simulateDelay(300, 600);

    let filtered = products.filter((p) => p.status === "active");

    if (filters?.category) {
      filtered = filtered.filter(
        (p) =>
          p.category.id === filters.category ||
          p.category.slug === filters.category
      );
    }

    if (filters?.sellerId) {
      filtered = filtered.filter((p) => p.seller.id === filters.sellerId);
    }

    if (filters?.minPrice !== undefined) {
      filtered = filtered.filter((p) => p.price >= filters.minPrice!);
    }

    if (filters?.maxPrice !== undefined) {
      filtered = filtered.filter((p) => p.price <= filters.maxPrice!);
    }

    if (filters?.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(search) ||
          p.description.toLowerCase().includes(search) ||
          p.accountType.toLowerCase().includes(search)
      );
    }

    if (filters?.status) {
      filtered = products.filter((p) => p.status === filters.status);
    }

    // Sorting
    if (filters?.sortBy) {
      filtered.sort((a, b) => {
        switch (filters.sortBy) {
          case "price_asc":
            return a.price - b.price;
          case "price_desc":
            return b.price - a.price;
          case "newest":
            return (
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            );
          case "popular":
            return b.seller.totalSales - a.seller.totalSales;
          default:
            return 0;
        }
      });
    }

    // Pagination
    const page = filters?.page || 1;
    const limit = filters?.limit || 12;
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

  getById: async (id: string): Promise<Product> => {
    await simulateDelay(200, 400);

    const product = products.find((p) => p.id === id);

    if (!product) {
      throw new Error("Product not found");
    }

    return product;
  },

  create: async (data: CreateProductData, sellerId: string): Promise<Product> => {
    await simulateDelay(400, 800);

    const category = mockCategories.find((c) => c.id === data.categoryId);
    if (!category) {
      throw new Error("Category not found");
    }

    const newProduct: Product = {
      id: `prod_${Date.now()}`,
      title: data.title,
      description: data.description,
      price: data.price,
      category,
      seller: {
        id: sellerId,
        name: "Current Seller",
        storeName: "My Store",
        rating: 4.5,
        totalSales: 0,
        isVerified: false,
      },
      stock: data.stock,
      status: "pending",
      images: data.images.length > 0 ? data.images : ["/placeholder.svg"],
      accountType: data.accountType,
      features: data.features,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    products.push(newProduct);
    return newProduct;
  },

  update: async (id: string, data: UpdateProductData): Promise<Product> => {
    await simulateDelay(300, 600);

    const index = products.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new Error("Product not found");
    }

    const updated = {
      ...products[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    if (data.categoryId) {
      const category = mockCategories.find((c) => c.id === data.categoryId);
      if (category) {
        updated.category = category;
      }
    }

    products[index] = updated;
    return updated;
  },

  delete: async (id: string): Promise<void> => {
    await simulateDelay(300, 500);

    const index = products.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new Error("Product not found");
    }

    products.splice(index, 1);
  },

  getSellerProducts: async (
    sellerId: string,
    filters?: ProductFilters
  ): Promise<PaginatedResponse<Product>> => {
    await simulateDelay(300, 600);

    let filtered = products.filter((p) => p.seller.id === sellerId);

    if (filters?.status) {
      filtered = filtered.filter((p) => p.status === filters.status);
    }

    if (filters?.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(search)
      );
    }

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

  getFeatured: async (limit = 8): Promise<Product[]> => {
    await simulateDelay(200, 400);

    return products
      .filter((p) => p.status === "active")
      .sort((a, b) => b.seller.totalSales - a.seller.totalSales)
      .slice(0, limit);
  },
};
