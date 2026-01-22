import { mockAuthHandler } from "./mock/handlers/auth";
import type { LoginCredentials, RegisterData, AuthResponse, User } from "@/types";

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_DATA !== "false";

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    if (USE_MOCK) {
      return mockAuthHandler.login(credentials);
    }
    throw new Error("Real API not implemented");
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    if (USE_MOCK) {
      return mockAuthHandler.register(data);
    }
    throw new Error("Real API not implemented");
  },

  getCurrentUser: async (): Promise<User> => {
    if (USE_MOCK) {
      return mockAuthHandler.getCurrentUser();
    }
    throw new Error("Real API not implemented");
  },

  logout: async (): Promise<void> => {
    if (USE_MOCK) {
      return mockAuthHandler.logout();
    }
    throw new Error("Real API not implemented");
  },

  updateProfile: async (updates: Partial<User>): Promise<User> => {
    if (USE_MOCK) {
      return mockAuthHandler.updateProfile(updates);
    }
    throw new Error("Real API not implemented");
  },
};
