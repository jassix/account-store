"use client";

import Link from "next/link";
import { CheckCircle, Circle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { useAuthStore } from "@/stores/auth-store";
import { useSellerProducts } from "@/hooks/use-products";
import { ROUTES } from "@/lib/constants";
import type { Seller } from "@/types";

export default function SellerOnboardingPage() {
  const user = useAuthStore((state) => state.user) as Seller;
  const { data: products } = useSellerProducts(user?.id || "");

  const steps = [
    {
      title: "Create Your Account",
      description: "Sign up as a seller",
      completed: true,
      action: null,
    },
    {
      title: "Complete Your Profile",
      description: "Add your store name and description",
      completed: !!user?.storeName,
      action: ROUTES.DASHBOARD_SETTINGS,
      actionText: "Complete Profile",
    },
    {
      title: "Add Your First Product",
      description: "List an account for sale",
      completed: (products?.data.length || 0) > 0,
      action: ROUTES.DASHBOARD_PRODUCT_NEW,
      actionText: "Add Product",
    },
    {
      title: "Get Verified",
      description: "Build trust with buyers",
      completed: user?.isVerified || false,
      action: null,
      actionText: "Contact Support",
    },
  ];

  const completedSteps = steps.filter((s) => s.completed).length;
  const progress = (completedSteps / steps.length) * 100;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Welcome to Account Store!"
        description="Complete these steps to start selling"
      />

      <Card>
        <CardHeader>
          <CardTitle>Getting Started Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span>
                {completedSteps} of {steps.length} steps completed
              </span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="space-y-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 border rounded-lg"
              >
                <div className="mt-0.5">
                  {step.completed ? (
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  ) : (
                    <Circle className="h-6 w-6 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
                {!step.completed && step.action && (
                  <Button size="sm" asChild>
                    <Link href={step.action}>
                      {step.actionText}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                )}
                {step.completed && (
                  <span className="text-sm text-green-500 font-medium">
                    Completed
                  </span>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {completedSteps === steps.length && (
        <Card className="border-green-500">
          <CardContent className="pt-6">
            <div className="text-center">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">You're All Set!</h2>
              <p className="text-muted-foreground mb-6">
                Your store is ready to start selling. Good luck!
              </p>
              <Button asChild>
                <Link href={ROUTES.DASHBOARD}>Go to Dashboard</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
