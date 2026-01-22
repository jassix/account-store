import type { Category } from "./category";

export type ProductStatus = "active" | "inactive" | "pending" | "rejected";

export interface ProductSeller {
  id: string;
  name: string;
  storeName: string;
  rating: number;
  totalSales: number;
  isVerified: boolean;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: Category;
  seller: ProductSeller;
  stock: number;
  status: ProductStatus;
  images: string[];
  accountType: string;
  features: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductFilters {
  category?: string;
  sellerId?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  status?: ProductStatus;
  sortBy?: "price_asc" | "price_desc" | "newest" | "popular";
  page?: number;
  limit?: number;
}

export interface CreateProductData {
  title: string;
  description: string;
  price: number;
  categoryId: string;
  stock: number;
  accountType: string;
  features: string[];
  images: string[];
}

export interface UpdateProductData extends Partial<CreateProductData> {
  status?: ProductStatus;
}
