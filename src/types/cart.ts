export interface CartItem {
  productId: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
  stock: number;
  sellerId: string;
  sellerName: string;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  itemCount: number;
}
