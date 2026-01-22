"use client";

import { ShoppingCart, Check, Star } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/stores/cart-store";
import { useAuthStore } from "@/stores/auth-store";
import { formatCurrency } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductInfoProps {
  product: Product;
}

export function ProductInfo({ product }: ProductInfoProps) {
  const addItem = useCartStore((state) => state.addItem);
  const getItemQuantity = useCartStore((state) => state.getItemQuantity);
  const { isAuthenticated } = useAuthStore();

  const cartQuantity = getItemQuantity(product.id);

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error("Please sign in to add items to cart");
      return;
    }
    addItem(product);
    toast.success("Added to cart");
  };

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="secondary" className="mb-2">
          {product.category.name}
        </Badge>
        <h1 className="text-3xl font-bold">{product.title}</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1">
          <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
          <span className="font-medium">{product.seller.rating.toFixed(1)}</span>
        </div>
        <Separator orientation="vertical" className="h-5" />
        <span className="text-muted-foreground">
          {product.seller.totalSales} sales
        </span>
        <Separator orientation="vertical" className="h-5" />
        <span
          className={
            product.stock > 5
              ? "text-green-600"
              : product.stock > 0
                ? "text-orange-500"
                : "text-red-500"
          }
        >
          {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
        </span>
      </div>

      <p className="text-4xl font-bold text-primary">
        {formatCurrency(product.price)}
      </p>

      <Separator />

      <div className="space-y-4">
        <h3 className="font-semibold">Description</h3>
        <p className="text-muted-foreground whitespace-pre-line">
          {product.description}
        </p>
      </div>

      {product.features.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-semibold">Features</h3>
          <ul className="space-y-2">
            {product.features.map((feature, index) => (
              <li key={index} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="space-y-4">
        <h3 className="font-semibold">Account Type</h3>
        <Badge variant="outline" className="text-base">
          {product.accountType}
        </Badge>
      </div>

      <Separator />

      <div className="flex gap-4">
        <Button
          size="lg"
          className="flex-1"
          onClick={handleAddToCart}
          disabled={product.stock === 0}
        >
          <ShoppingCart className="h-5 w-5 mr-2" />
          {product.stock === 0
            ? "Out of Stock"
            : cartQuantity > 0
              ? `Add More (${cartQuantity} in cart)`
              : "Add to Cart"}
        </Button>
      </div>
    </div>
  );
}
