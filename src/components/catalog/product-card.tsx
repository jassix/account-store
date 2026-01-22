"use client";

import Link from "next/link";
import { ShoppingCart, Star } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cart-store";
import { useAuthStore } from "@/stores/auth-store";
import { formatCurrency } from "@/lib/utils";
import { ROUTES } from "@/lib/constants";
import type { Product } from "@/types";

function generateGradient(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash);
  }
  const h1 = Math.abs(hash % 360);
  const h2 = (h1 + 40 + (hash % 60)) % 360;
  const angle = Math.abs((hash >> 8) % 180);
  return `linear-gradient(${angle}deg, hsl(${h1}, 70%, 60%), hsl(${h2}, 80%, 50%))`;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const { isAuthenticated } = useAuthStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error("Please sign in to add items to cart");
      return;
    }
    addItem(product);
    toast.success("Added to cart");
  };

  return (
    <Card className="group overflow-hidden h-full flex flex-col">
      <Link href={ROUTES.PRODUCT(product.id)} className="flex-1 flex flex-col">
        <div className="relative aspect-video overflow-hidden">
          <div
            className="absolute inset-0 transition-transform group-hover:scale-105"
            style={{ background: generateGradient(product.id) }}
          />
          <Badge className="absolute top-2 left-2" variant="secondary">
            {product.category.name}
          </Badge>
          {product.stock <= 3 && product.stock > 0 && (
            <Badge className="absolute top-2 right-2" variant="destructive">
              Only {product.stock} left
            </Badge>
          )}
          {product.stock === 0 && (
            <Badge className="absolute top-2 right-2" variant="destructive">
              Out of stock
            </Badge>
          )}
        </div>
        <CardContent className="p-4 flex-1">
          <h3 className="font-semibold line-clamp-2 group-hover:text-primary transition-colors">
            {product.title}
          </h3>
          <div className="flex items-center gap-1 mt-2 text-sm text-muted-foreground">
            <span>{product.seller.storeName}</span>
            {product.seller.isVerified && (
              <Badge variant="outline" className="ml-1 text-xs py-0">
                Verified
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-1 mt-1">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span className="text-sm">{product.seller.rating.toFixed(1)}</span>
            <span className="text-sm text-muted-foreground">
              ({product.seller.totalSales} sales)
            </span>
          </div>
          <p className="text-xl font-bold mt-3 text-primary">
            {formatCurrency(product.price)}
          </p>
        </CardContent>
      </Link>
      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full"
          onClick={handleAddToCart}
          disabled={product.stock === 0}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </Button>
      </CardFooter>
    </Card>
  );
}
