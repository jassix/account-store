import { simulateDelay } from "../delay";
import { mockOrders } from "../data/orders";
import { mockProducts } from "../data/products";
import { generateOrderNumber, calculatePlatformFee } from "@/lib/utils";
import type {
  Order,
  OrderFilters,
  PaginatedResponse,
  CreateOrderData,
  CartItem,
} from "@/types";

let orders = [...mockOrders];

export const mockOrdersHandler = {
  getAll: async (filters?: OrderFilters): Promise<PaginatedResponse<Order>> => {
    await simulateDelay(300, 600);

    let filtered = [...orders];

    if (filters?.status) {
      filtered = filtered.filter((o) => o.status === filters.status);
    }

    if (filters?.sellerId) {
      filtered = filtered.filter((o) => o.seller.id === filters.sellerId);
    }

    if (filters?.buyerId) {
      filtered = filtered.filter((o) => o.buyer.id === filters.buyerId);
    }

    if (filters?.startDate) {
      filtered = filtered.filter(
        (o) => new Date(o.createdAt) >= new Date(filters.startDate!)
      );
    }

    if (filters?.endDate) {
      filtered = filtered.filter(
        (o) => new Date(o.createdAt) <= new Date(filters.endDate!)
      );
    }

    // Sort by newest first
    filtered.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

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

  getById: async (id: string): Promise<Order> => {
    await simulateDelay(200, 400);

    const order = orders.find((o) => o.id === id);

    if (!order) {
      throw new Error("Order not found");
    }

    return order;
  },

  create: async (
    data: CreateOrderData,
    buyer: { id: string; name: string; email: string },
    cartItems: CartItem[]
  ): Promise<Order> => {
    await simulateDelay(500, 1000);

    // Group items by seller
    const sellerGroups = cartItems.reduce(
      (acc, item) => {
        if (!acc[item.sellerId]) {
          acc[item.sellerId] = [];
        }
        acc[item.sellerId].push(item);
        return acc;
      },
      {} as Record<string, CartItem[]>
    );

    // For simplicity, create one order (in real app, might create per seller)
    const firstSellerId = Object.keys(sellerGroups)[0];
    const items = sellerGroups[firstSellerId];

    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const platformFee = calculatePlatformFee(subtotal);

    const product = mockProducts.find((p) => p.id === items[0].productId);

    const newOrder: Order = {
      id: `order_${Date.now()}`,
      orderNumber: generateOrderNumber(),
      buyer,
      seller: {
        id: firstSellerId,
        name: items[0].sellerName,
        storeName: product?.seller.storeName || items[0].sellerName,
      },
      items: items.map((item, index) => ({
        id: `item_${Date.now()}_${index}`,
        productId: item.productId,
        title: item.title,
        price: item.price,
        quantity: item.quantity,
      })),
      status: "pending",
      subtotal,
      platformFee,
      total: subtotal,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    orders.unshift(newOrder);
    return newOrder;
  },

  updateStatus: async (
    id: string,
    status: Order["status"],
    accountData?: string
  ): Promise<Order> => {
    await simulateDelay(300, 600);

    const index = orders.findIndex((o) => o.id === id);
    if (index === -1) {
      throw new Error("Order not found");
    }

    orders[index] = {
      ...orders[index],
      status,
      updatedAt: new Date().toISOString(),
      completedAt: status === "completed" ? new Date().toISOString() : undefined,
      items: accountData
        ? orders[index].items.map((item) => ({ ...item, accountData }))
        : orders[index].items,
    };

    return orders[index];
  },

  getBuyerOrders: async (
    buyerId: string,
    filters?: OrderFilters
  ): Promise<PaginatedResponse<Order>> => {
    return mockOrdersHandler.getAll({ ...filters, buyerId });
  },

  getSellerOrders: async (
    sellerId: string,
    filters?: OrderFilters
  ): Promise<PaginatedResponse<Order>> => {
    return mockOrdersHandler.getAll({ ...filters, sellerId });
  },

  getStats: async (sellerId?: string) => {
    await simulateDelay(200, 400);

    const filtered = sellerId
      ? orders.filter((o) => o.seller.id === sellerId)
      : orders;

    const completed = filtered.filter((o) => o.status === "completed");
    const pending = filtered.filter((o) => o.status === "pending");
    const processing = filtered.filter((o) => o.status === "processing");

    return {
      totalOrders: filtered.length,
      completedOrders: completed.length,
      pendingOrders: pending.length,
      processingOrders: processing.length,
      totalRevenue: completed.reduce((sum, o) => sum + o.subtotal, 0),
      platformFees: completed.reduce((sum, o) => sum + o.platformFee, 0),
    };
  },
};
