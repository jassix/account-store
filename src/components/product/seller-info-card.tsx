import Link from "next/link";
import { Star, Shield, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ROUTES } from "@/lib/constants";
import type { Product } from "@/types";

interface SellerInfoCardProps {
  seller: Product["seller"];
}

export function SellerInfoCard({ seller }: SellerInfoCardProps) {
  const initials = seller.storeName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Seller Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">{seller.storeName}</span>
              {seller.isVerified && (
                <Badge variant="secondary" className="gap-1">
                  <Shield className="h-3 w-3" />
                  Verified
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span>{seller.rating.toFixed(1)} rating</span>
              <span>|</span>
              <span>{seller.totalSales.toLocaleString()} sales</span>
            </div>
          </div>
        </div>

        <Button variant="outline" asChild className="w-full">
          <Link href={ROUTES.SELLER_PROFILE(seller.id)}>
            <ExternalLink className="h-4 w-4 mr-2" />
            View Store
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
