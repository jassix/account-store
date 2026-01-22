"use client";

import { Wallet, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useAuthStore } from "@/stores/auth-store";
import { formatCurrency } from "@/lib/utils";

interface BalanceDisplayProps {
  requiredAmount: number;
}

export function BalanceDisplay({ requiredAmount }: BalanceDisplayProps) {
  const user = useAuthStore((state) => state.user);
  const balance = user?.balance || 0;
  const hasEnough = balance >= requiredAmount;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wallet className="h-5 w-5" />
          Your Balance
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-3xl font-bold">{formatCurrency(balance)}</div>

        {!hasEnough && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Insufficient balance. You need {formatCurrency(requiredAmount - balance)} more
              to complete this purchase.
            </AlertDescription>
          </Alert>
        )}

        {hasEnough && (
          <p className="text-sm text-muted-foreground">
            After this purchase, your remaining balance will be{" "}
            <span className="font-medium">
              {formatCurrency(balance - requiredAmount)}
            </span>
          </p>
        )}
      </CardContent>
    </Card>
  );
}
