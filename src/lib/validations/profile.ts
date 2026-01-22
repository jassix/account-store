import { z } from "zod/v4";

export const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email("Please enter a valid email address"),
});

export const sellerProfileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email("Please enter a valid email address"),
  storeName: z.string().min(2, "Store name must be at least 2 characters"),
  storeDescription: z.string().max(500, "Description must be less than 500 characters").optional(),
});

export const payoutRequestSchema = z.object({
  amount: z.number().min(10, "Minimum payout is $10"),
  paymentMethod: z.string().min(1, "Please select a payment method"),
  paymentDetails: z.string().min(5, "Please provide payment details"),
});

export type ProfileFormData = z.infer<typeof profileSchema>;
export type SellerProfileFormData = z.infer<typeof sellerProfileSchema>;
export type PayoutRequestFormData = z.infer<typeof payoutRequestSchema>;
