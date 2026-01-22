"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Gamepad2,
  Users,
  Play,
  Mail,
  Cloud,
  Shield,
  Briefcase,
  Package,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/constants";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Gamepad2,
  Users,
  Play,
  Mail,
  Cloud,
  Shield,
  Briefcase,
  Package,
};

interface CategoryNavProps {
  categories: Array<{
    id: string;
    name: string;
    slug: string;
    icon?: string;
    productCount: number;
  }>;
}

export function CategoryNav({ categories }: CategoryNavProps) {
  const pathname = usePathname();

  return (
    <ScrollArea className="w-full whitespace-nowrap">
      <div className="flex gap-2 pb-4">
        <Link
          href={ROUTES.CATALOG}
          className={cn(
            "inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-colors",
            pathname === ROUTES.CATALOG
              ? "bg-primary text-primary-foreground border-primary"
              : "hover:bg-muted"
          )}
        >
          All Products
        </Link>
        {categories.map((category) => {
          const Icon = iconMap[category.icon || "Package"] || Package;
          const isActive = pathname === `${ROUTES.CATALOG}/${category.slug}`;

          return (
            <Link
              key={category.id}
              href={`${ROUTES.CATALOG}/${category.slug}`}
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground border-primary"
                  : "hover:bg-muted"
              )}
            >
              <Icon className="h-4 w-4" />
              {category.name}
            </Link>
          );
        })}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
