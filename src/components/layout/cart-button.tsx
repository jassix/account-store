"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cart-store";
import { ROUTES } from "@/lib/constants";

export function CartButton() {
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <Button variant="ghost" size="icon" className="relative" asChild>
      <Link href={ROUTES.CART}>
        <ShoppingCart className="h-5 w-5" />
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-xs text-primary-foreground flex items-center justify-center">
            {totalItems > 9 ? "9+" : totalItems}
          </span>
        )}
        <span className="sr-only">Cart ({totalItems} items)</span>
      </Link>
    </Button>
  );
}
