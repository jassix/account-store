"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  X,
  Store,
  Calendar,
  Tag,
  Package,
  Star,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PageHeader } from "@/components/shared/page-header";
import { useProduct, useUpdateProduct } from "@/hooks/use-products";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ROUTES, PRODUCT_STATUS_LABELS } from "@/lib/constants";
import type { ProductStatus } from "@/types";

const statusColors: Record<ProductStatus, string> = {
  active: "bg-green-500",
  inactive: "bg-gray-500",
  pending: "bg-yellow-500",
  rejected: "bg-red-500",
};

export default function AdminProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { data: product, isLoading } = useProduct(id);
  const updateProduct = useUpdateProduct();

  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);

  const handleApprove = async () => {
    try {
      await updateProduct.mutateAsync({
        id,
        data: { status: "active" },
      });
      toast.success("Product approved successfully");
    } catch {
      toast.error("Failed to approve product");
    }
  };

  const handleReject = async () => {
    if (!rejectReason.trim()) {
      toast.error("Please provide a rejection reason");
      return;
    }

    try {
      await updateProduct.mutateAsync({
        id,
        data: { status: "rejected" },
      });
      toast.success("Product rejected");
      setShowRejectDialog(false);
    } catch {
      toast.error("Failed to reject product");
    }
  };

  const handleDeactivate = async () => {
    try {
      await updateProduct.mutateAsync({
        id,
        data: { status: "inactive" },
      });
      toast.success("Product deactivated");
    } catch {
      toast.error("Failed to deactivate product");
    }
  };

  const handleReactivate = async () => {
    try {
      await updateProduct.mutateAsync({
        id,
        data: { status: "active" },
      });
      toast.success("Product reactivated");
    } catch {
      toast.error("Failed to reactivate product");
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Product not found</p>
        <Button variant="link" asChild>
          <Link href={ROUTES.ADMIN_PRODUCTS}>Back to products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href={ROUTES.ADMIN_PRODUCTS}>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <PageHeader title="Product Review" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Product Images */}
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="aspect-square rounded-lg overflow-hidden bg-muted">
                  <img
                    src={product.images[selectedImage] || "/placeholder.svg"}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                {product.images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto">
                    {product.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`w-16 h-16 rounded-md overflow-hidden flex-shrink-0 border-2 ${
                          selectedImage === index
                            ? "border-primary"
                            : "border-transparent"
                        }`}
                      >
                        <img
                          src={image}
                          alt={`${product.title} ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Seller Info */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Store className="h-5 w-5" />
                Seller Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <p className="font-medium">{product.seller.storeName}</p>
                  <p className="text-sm text-muted-foreground">
                    {product.seller.name}
                  </p>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span>{product.seller.rating?.toFixed(1) || "N/A"}</span>
                  </div>
                  <span className="text-muted-foreground">
                    {product.seller.totalSales} sales
                  </span>
                </div>
                {product.seller.isVerified && (
                  <Badge variant="outline" className="border-green-500 text-green-500">
                    Verified Seller
                  </Badge>
                )}
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link href={ROUTES.ADMIN_USER_DETAIL(product.seller.id)}>
                    View Seller Profile
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Product Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl">{product.title}</CardTitle>
                  <p className="text-muted-foreground mt-1">
                    {product.accountType}
                  </p>
                </div>
                <Badge className={statusColors[product.status]}>
                  {PRODUCT_STATUS_LABELS[product.status]}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Category:</span>
                  <span>{product.category.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Stock:</span>
                  <span
                    className={
                      product.stock === 0
                        ? "text-red-500"
                        : product.stock <= 3
                          ? "text-orange-500"
                          : ""
                    }
                  >
                    {product.stock} units
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Created:</span>
                  <span>{formatDate(product.createdAt)}</span>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">Price:</span>
                  <span className="text-2xl font-bold ml-2">
                    {formatCurrency(product.price)}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="font-medium mb-2">Description</h3>
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {product.description}
                </p>
              </div>

              {product.features && product.features.length > 0 && (
                <div>
                  <h3 className="font-medium mb-2">Features</h3>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    {product.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {product.status === "pending" && (
                  <>
                    <Button
                      onClick={handleApprove}
                      disabled={updateProduct.isPending}
                    >
                      <Check className="mr-2 h-4 w-4" />
                      Approve Product
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() => setShowRejectDialog(true)}
                      disabled={updateProduct.isPending}
                    >
                      <X className="mr-2 h-4 w-4" />
                      Reject Product
                    </Button>
                  </>
                )}
                {product.status === "active" && (
                  <Button
                    variant="outline"
                    onClick={handleDeactivate}
                    disabled={updateProduct.isPending}
                  >
                    Deactivate Product
                  </Button>
                )}
                {(product.status === "inactive" || product.status === "rejected") && (
                  <Button
                    onClick={handleReactivate}
                    disabled={updateProduct.isPending}
                  >
                    Reactivate Product
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Reject Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Product</DialogTitle>
            <DialogDescription>
              Please provide a reason for rejecting this product. This will be
              sent to the seller.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reason">Rejection Reason</Label>
              <Textarea
                id="reason"
                placeholder="Enter the reason for rejection..."
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowRejectDialog(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleReject}
              disabled={updateProduct.isPending || !rejectReason.trim()}
            >
              Reject Product
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
