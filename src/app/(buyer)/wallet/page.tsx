"use client";

import { Wallet, Plus, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { useAuthStore } from "@/stores/auth-store";
import { formatCurrency } from "@/lib/utils";

export default function WalletPage() {
  const user = useAuthStore((state) => state.user);
  const balance = user?.balance || 0;

  // Mock transaction history
  const transactions = [
    { id: 1, type: "credit", amount: 100, description: "Deposit", date: "2024-12-01" },
    { id: 2, type: "debit", amount: 49.99, description: "Order #ORD-M5X2K", date: "2024-11-28" },
    { id: 3, type: "credit", amount: 200, description: "Deposit", date: "2024-11-25" },
    { id: 4, type: "debit", amount: 29.99, description: "Order #ORD-N6Y3L", date: "2024-11-20" },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader title="Wallet" description="Manage your account balance" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="h-5 w-5" />
                Current Balance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-primary">
                {formatCurrency(balance)}
              </p>
              <div className="mt-6">
                <Button className="w-full" disabled>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Funds (Coming Soon)
                </Button>
                <p className="text-xs text-muted-foreground text-center mt-2">
                  Contact support to add funds to your account
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between py-3 border-b last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-full ${
                          tx.type === "credit" ? "bg-green-100" : "bg-red-100"
                        }`}
                      >
                        {tx.type === "credit" ? (
                          <ArrowDownRight className="h-4 w-4 text-green-600" />
                        ) : (
                          <ArrowUpRight className="h-4 w-4 text-red-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{tx.description}</p>
                        <p className="text-sm text-muted-foreground">{tx.date}</p>
                      </div>
                    </div>
                    <p
                      className={`font-semibold ${
                        tx.type === "credit" ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {tx.type === "credit" ? "+" : "-"}
                      {formatCurrency(tx.amount)}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
