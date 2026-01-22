"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingBag,
  FolderTree,
  BarChart3,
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
    href: ROUTES.ADMIN,
    icon: LayoutDashboard,
  },
  {
    title: "Users",
    href: ROUTES.ADMIN_USERS,
    icon: Users,
  },
  {
    title: "Products",
    href: ROUTES.ADMIN_PRODUCTS,
    icon: Package,
  },
  {
    title: "Orders",
    href: ROUTES.ADMIN_ORDERS,
    icon: ShoppingBag,
  },
  {
    title: "Categories",
    href: ROUTES.ADMIN_CATEGORIES,
    icon: FolderTree,
  },
  {
    title: "Analytics",
    href: ROUTES.ADMIN_ANALYTICS,
    icon: BarChart3,
  },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="flex min-h-screen">
        <Sidebar items={sidebarItems} title="Admin Panel" />
        <div className="flex-1 flex flex-col">
          <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-16 items-center gap-4 px-4">
              <MobileSidebar items={sidebarItems} title="Admin Panel" />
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
