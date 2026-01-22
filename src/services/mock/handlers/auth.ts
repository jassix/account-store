import { simulateDelay } from "../delay";
import { allMockUsers, mockSellers } from "../data/users";
import type { User, LoginCredentials, RegisterData, AuthResponse } from "@/types";

let currentUser: User | null = null;

export const mockAuthHandler = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    await simulateDelay(500, 1000);

    const user = allMockUsers.find(
      (u) => u.email.toLowerCase() === credentials.email.toLowerCase()
    );

    if (!user) {
      throw new Error("Invalid email or password");
    }

    // In mock, any password works
    if (credentials.password.length < 6) {
      throw new Error("Invalid email or password");
    }

    currentUser = user;

    return {
      user,
      token: `mock_token_${user.id}_${Date.now()}`,
    };
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    await simulateDelay(500, 1000);

    const existingUser = allMockUsers.find(
      (u) => u.email.toLowerCase() === data.email.toLowerCase()
    );

    if (existingUser) {
      throw new Error("Email already registered");
    }

    const newUser: User = {
      id: `user_${Date.now()}`,
      email: data.email,
      name: data.name,
      role: data.role,
      balance: 100.0, // Give new users some starting balance
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (data.role === "seller" && data.storeName) {
      const seller = {
        ...newUser,
        storeName: data.storeName,
        storeDescription: "",
        rating: 0,
        totalSales: 0,
        totalRevenue: 0,
        isVerified: false,
        joinedAt: new Date().toISOString(),
      };
      mockSellers.push(seller as any);
      currentUser = seller;
    } else {
      currentUser = newUser;
    }

    return {
      user: currentUser,
      token: `mock_token_${currentUser.id}_${Date.now()}`,
    };
  },

  getCurrentUser: async (): Promise<User> => {
    await simulateDelay(200, 400);

    if (!currentUser) {
      throw new Error("Not authenticated");
    }

    return currentUser;
  },

  logout: async (): Promise<void> => {
    await simulateDelay(100, 200);
    currentUser = null;
  },

  updateProfile: async (updates: Partial<User>): Promise<User> => {
    await simulateDelay(300, 600);

    if (!currentUser) {
      throw new Error("Not authenticated");
    }

    currentUser = { ...currentUser, ...updates, updatedAt: new Date().toISOString() };
    return currentUser;
  },
};
