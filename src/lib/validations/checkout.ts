import { z } from "zod/v4";

export const checkoutSchema = z.object({
  acceptTerms: z.literal(true, {
    message: "You must accept the terms and conditions",
  }),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;
