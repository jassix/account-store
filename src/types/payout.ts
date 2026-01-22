export type PayoutStatus = "pending" | "processing" | "completed" | "rejected";

export interface Payout {
  id: string;
  sellerId: string;
  amount: number;
  status: PayoutStatus;
  paymentMethod: string;
  paymentDetails: string;
  requestedAt: string;
  processedAt?: string;
  note?: string;
}

export interface PayoutRequest {
  amount: number;
  paymentMethod: string;
  paymentDetails: string;
}

export interface SellerBalance {
  available: number;
  pending: number;
  total: number;
}
