export const APP_NAME = "Account Store";
export const APP_DESCRIPTION = "Digital marketplace for pre-registered accounts";

export const PLATFORM_FEE_PERCENT = 10;

export const ROUTES = {
  HOME: "/",
  CATALOG: "/catalog",
  PRODUCT: (id: string) => `/product/${id}`,
  SEARCH: "/search",
  SELLER_PROFILE: (id: string) => `/seller/${id}`,

  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",

  CART: "/cart",
  CHECKOUT: "/checkout",
  ORDERS: "/orders",
  ORDER_DETAIL: (id: string) => `/orders/${id}`,
  WALLET: "/wallet",
  PROFILE: "/profile",

  DASHBOARD: "/dashboard",
  DASHBOARD_PRODUCTS: "/dashboard/products",
  DASHBOARD_PRODUCT_NEW: "/dashboard/products/new",
  DASHBOARD_PRODUCT_EDIT: (id: string) => `/dashboard/products/${id}`,
  DASHBOARD_INVENTORY: "/dashboard/inventory",
  DASHBOARD_ORDERS: "/dashboard/orders",
  DASHBOARD_ORDER_DETAIL: (id: string) => `/dashboard/orders/${id}`,
  DASHBOARD_ANALYTICS: "/dashboard/analytics",
  DASHBOARD_PAYOUTS: "/dashboard/payouts",
  DASHBOARD_SETTINGS: "/dashboard/settings",
  DASHBOARD_ONBOARDING: "/dashboard/onboarding",

  ADMIN: "/admin",
  ADMIN_USERS: "/admin/users",
  ADMIN_USER_DETAIL: (id: string) => `/admin/users/${id}`,
  ADMIN_PRODUCTS: "/admin/products",
  ADMIN_PRODUCT_DETAIL: (id: string) => `/admin/products/${id}`,
  ADMIN_ORDERS: "/admin/orders",
  ADMIN_CATEGORIES: "/admin/categories",
  ADMIN_ANALYTICS: "/admin/analytics",
} as const;

export const CATEGORIES = [
  { id: "gaming", name: "Gaming", slug: "gaming", icon: "Gamepad2" },
  { id: "social", name: "Social Media", slug: "social", icon: "Users" },
  { id: "streaming", name: "Streaming", slug: "streaming", icon: "Play" },
  { id: "email", name: "Email", slug: "email", icon: "Mail" },
  { id: "cloud", name: "Cloud Storage", slug: "cloud", icon: "Cloud" },
  { id: "vpn", name: "VPN & Security", slug: "vpn", icon: "Shield" },
  { id: "productivity", name: "Productivity", slug: "productivity", icon: "Briefcase" },
  { id: "other", name: "Other", slug: "other", icon: "Package" },
] as const;

export const ORDER_STATUS_LABELS = {
  pending: "Pending",
  processing: "Processing",
  completed: "Completed",
  cancelled: "Cancelled",
  refunded: "Refunded",
} as const;

export const PRODUCT_STATUS_LABELS = {
  active: "Active",
  inactive: "Inactive",
  pending: "Pending Review",
  rejected: "Rejected",
} as const;

export const PAYOUT_STATUS_LABELS = {
  pending: "Pending",
  processing: "Processing",
  completed: "Completed",
  rejected: "Rejected",
} as const;

export const ITEMS_PER_PAGE = 12;
export const ADMIN_ITEMS_PER_PAGE = 20;
