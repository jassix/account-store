"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useCartStore } from "@/stores/cart-store";
import { useAuthStore } from "@/stores/auth-store";
import { useCreateOrder } from "@/hooks/use-orders";
import { checkoutSchema, type CheckoutFormData } from "@/lib/validations/checkout";
import { formatCurrency } from "@/lib/utils";
import { ROUTES } from "@/lib/constants";

export function CheckoutForm() {
  const router = useRouter();
  const [isSuccess, setIsSuccess] = useState(false);
  const items = useCartStore((state) => state.items);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const clearCart = useCartStore((state) => state.clearCart);
  const { user, updateBalance } = useAuthStore();
  const createOrder = useCreateOrder();

  const total = getTotalPrice();
  const hasEnoughBalance = (user?.balance || 0) >= total;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  });

  const acceptTerms = watch("acceptTerms");

  const onSubmit = async () => {
    if (!user) {
      toast.error("Please sign in to complete checkout");
      return;
    }

    if (!hasEnoughBalance) {
      toast.error("Insufficient balance");
      return;
    }

    try {
      await createOrder.mutateAsync({
        data: {
          items: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
          })),
        },
        buyer: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
        cartItems: items,
      });

      // Deduct balance
      updateBalance(-total);

      // Clear cart
      clearCart();

      // Show success
      setIsSuccess(true);

      toast.success("Order placed successfully!");
    } catch (error) {
      toast.error("Failed to place order. Please try again.");
    }
  };

  if (isSuccess) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center py-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Order Placed!</h2>
            <p className="text-muted-foreground mb-6">
              Your order has been placed successfully. Check your orders page for
              account details.
            </p>
            <div className="flex gap-4 justify-center">
              <Button onClick={() => router.push(ROUTES.ORDERS)}>
                View Orders
              </Button>
              <Button variant="outline" onClick={() => router.push(ROUTES.CATALOG)}>
                Continue Shopping
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Complete Purchase</CardTitle>
        <CardDescription>
          Review your order and confirm the purchase
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="font-medium">Order Items</h3>
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex justify-between text-sm py-2 border-b"
              >
                <span>
                  {item.title} x {item.quantity}
                </span>
                <span>{formatCurrency(item.price * item.quantity)}</span>
              </div>
            ))}
            <div className="flex justify-between font-semibold pt-2">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>

          <div className="flex items-start space-x-2">
            <Checkbox
              id="terms"
              checked={acceptTerms}
              onCheckedChange={(checked) =>
                setValue("acceptTerms", checked === true ? true : undefined as any)
              }
            />
            <div className="grid gap-1.5 leading-none">
              <Label htmlFor="terms" className="text-sm font-normal">
                I agree to the terms and conditions and understand that digital
                goods are non-refundable.
              </Label>
              {errors.acceptTerms && (
                <p className="text-sm text-destructive">
                  {errors.acceptTerms.message}
                </p>
              )}
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            type="submit"
            className="w-full"
            disabled={
              !hasEnoughBalance || items.length === 0 || createOrder.isPending
            }
          >
            {createOrder.isPending && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            {!hasEnoughBalance
              ? "Insufficient Balance"
              : `Pay ${formatCurrency(total)}`}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
