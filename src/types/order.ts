export type OrderStatus =
  | "pending"
  | "processing"
  | "completed"
  | "cancelled"
  | "refunded";

export interface OrderItem {
  id: string;
  productId: string;
  title: string;
  price: number;
  quantity: number;
  accountData?: string;
}

export interface OrderSeller {
  id: string;
  name: string;
  storeName: string;
}

export interface OrderBuyer {
  id: string;
  name: string;
  email: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  buyer: OrderBuyer;
  seller: OrderSeller;
  items: OrderItem[];
  status: OrderStatus;
  subtotal: number;
  platformFee: number;
  total: number;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

export interface OrderFilters {
  status?: OrderStatus;
  sellerId?: string;
  buyerId?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}

export interface CreateOrderData {
  items: {
    productId: string;
    quantity: number;
  }[];
}
