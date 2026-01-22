export type UserRole = "buyer" | "seller" | "admin";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  balance: number;
  createdAt: string;
  updatedAt: string;
}

export interface Seller extends User {
  role: "seller";
  storeName: string;
  storeDescription?: string;
  rating: number;
  totalSales: number;
  totalRevenue: number;
  isVerified: boolean;
  joinedAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  role: "buyer" | "seller";
  storeName?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}
