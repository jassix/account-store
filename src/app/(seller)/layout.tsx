"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  BarChart3,
  Wallet,
  Settings,
  Boxes,
} from "lucide-react";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { Sidebar } from "@/components/layout/sidebar";
import { MobileSidebar } from "@/components/layout/mobile-sidebar";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { UserMenu } from "@/components/layout/user-menu";
import { APP_NAME, ROUTES } from "@/lib/constants";

const sidebarItems = [
  {
    title: "Dashboard",
    href: ROUTES.DASHBOARD,
    icon: LayoutDashboard,
  },
  {
    title: "Products",
    href: ROUTES.DASHBOARD_PRODUCTS,
    icon: Package,
  },
  {
    title: "Inventory",
    href: ROUTES.DASHBOARD_INVENTORY,
    icon: Boxes,
  },
  {
    title: "Orders",
    href: ROUTES.DASHBOARD_ORDERS,
    icon: ShoppingBag,
  },
  {
    title: "Analytics",
    href: ROUTES.DASHBOARD_ANALYTICS,
    icon: BarChart3,
  },
  {
    title: "Payouts",
    href: ROUTES.DASHBOARD_PAYOUTS,
    icon: Wallet,
  },
  {
    title: "Settings",
    href: ROUTES.DASHBOARD_SETTINGS,
    icon: Settings,
  },
];

export default function SellerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={["seller", "admin"]}>
      <div className="flex min-h-screen">
        <Sidebar items={sidebarItems} title="Seller Dashboard" />
        <div className="flex-1 flex flex-col">
          <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-16 items-center gap-4 px-4">
              <MobileSidebar items={sidebarItems} title="Seller Dashboard" />
              <Link href={ROUTES.HOME} className="font-semibold lg:hidden">
                {APP_NAME}
              </Link>
              <div className="flex-1" />
              <ThemeToggle />
              <UserMenu />
            </div>
          </header>
          <main className="flex-1 p-6">{children}</main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
