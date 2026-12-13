"use client";

import { useCartStore } from "@/store/cart";
import type { Product } from "@/types";

interface AddToCartButtonProps {
  product: Product;
  className?: string;
}

export default function AddToCartButton({
  product,
  className = "",
}: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);

  // Stock validation: sold-out products are disabled and can never be added.
  const isOutOfStock = product.stock <= 0;

  return (
    <button
      type="button"
      disabled={isOutOfStock}
      onClick={() => addItem(product.sku, product.stock)}
      className={`rounded-lg bg-neutral-900 px-3.5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-500 ${className}`}
    >
      {isOutOfStock ? "Out of stock" : "Add to cart"}
    </button>
  );
}
