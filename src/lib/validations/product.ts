import { z } from "zod/v4";

export const productSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title must be less than 100 characters"),
  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(2000, "Description must be less than 2000 characters"),
  price: z.number().min(0.01, "Price must be at least $0.01"),
  categoryId: z.string().min(1, "Please select a category"),
  stock: z.number().int().min(0, "Stock cannot be negative"),
  accountType: z
    .string()
    .min(2, "Account type must be at least 2 characters"),
  features: z.array(z.string()).optional().default([]),
  images: z.array(z.string()).optional().default([]),
});

export const inventoryUpdateSchema = z.object({
  stock: z.number().int().min(0, "Stock cannot be negative"),
});

export type ProductFormData = z.infer<typeof productSchema>;
export type InventoryUpdateData = z.infer<typeof inventoryUpdateSchema>;
