"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartItem } from "@/components/cart/cart-item";
import { CartSummary } from "@/components/cart/cart-summary";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { useCartStore } from "@/stores/cart-store";
import { ROUTES } from "@/lib/constants";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <PageHeader title="Shopping Cart" />
        <EmptyState
          icon={ShoppingCart}
          title="Your cart is empty"
          message="Browse our catalog and add items to your cart"
          action={
            <Button asChild>
              <Link href={ROUTES.CATALOG}>Browse Catalog</Link>
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Shopping Cart"
        action={
          <Button variant="outline" onClick={clearCart}>
            Clear Cart
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {items.map((item) => (
            <CartItem key={item.productId} item={item} />
          ))}
        </div>
        <div>
          <CartSummary />
        </div>
      </div>
    </div>
  );
}
