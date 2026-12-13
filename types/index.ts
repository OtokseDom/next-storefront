export interface Product {
  sku: string;
  name: string;
  description: string;
  imageUrl: string;
  regularPrice: number; // Integer cents — avoids floating point errors and matches Stripe amounts.
  memberPrice: number; // Integer cents, always lower than regularPrice.
  stock: number;
}

export interface CartLine {
  sku: string;
  quantity: number;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number; // Cents at the active (regular or member) price.
  savings: number; // Cents saved versus regular pricing.
}

export interface CartStore {
  lines: CartLine[];
  isMember: boolean;
  addItem: (sku: string, stock: number) => void;
  removeItem: (sku: string) => void;
  setQuantity: (sku: string, quantity: number) => void;
  toggleMembership: () => void;
  clearCart: () => void;
}

export interface CheckoutPayload {
  lines: CartLine[];
  isMember: boolean;
}
