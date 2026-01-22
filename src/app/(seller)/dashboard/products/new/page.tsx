"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ProductForm } from "@/components/seller/product-form";
import { PageHeader } from "@/components/shared/page-header";
import { useAuthStore } from "@/stores/auth-store";
import { useCreateProduct } from "@/hooks/use-products";
import { ROUTES } from "@/lib/constants";
import type { ProductFormData } from "@/lib/validations/product";

export default function NewProductPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const createProduct = useCreateProduct();

  const handleSubmit = async (data: ProductFormData) => {
    if (!user?.id) return;

    try {
      await createProduct.mutateAsync({
        data: {
          ...data,
          features: [],
          images: [],
        },
        sellerId: user.id,
      });
      toast.success("Product created successfully");
      router.push(ROUTES.DASHBOARD_PRODUCTS);
    } catch {
      toast.error("Failed to create product");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Add New Product"
        description="Create a new product listing"
      />
      <ProductForm onSubmit={handleSubmit} isLoading={createProduct.isPending} />
    </div>
  );
}
