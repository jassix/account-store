"use client";

import Link from "next/link";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CheckoutForm } from "@/components/checkout/checkout-form";
import { BalanceDisplay } from "@/components/checkout/balance-display";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { useCartStore } from "@/stores/cart-store";
import { ROUTES } from "@/lib/constants";

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <PageHeader title="Checkout" />
        <EmptyState
          icon={ShoppingCart}
          title="No items to checkout"
          message="Add items to your cart before checking out"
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
      <Button variant="ghost" asChild className="mb-4">
        <Link href={ROUTES.CART}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Cart
        </Link>
      </Button>

      <PageHeader title="Checkout" description="Complete your purchase" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <CheckoutForm />
        <BalanceDisplay requiredAmount={getTotalPrice()} />
      </div>
    </div>
  );
}
