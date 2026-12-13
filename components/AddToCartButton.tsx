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
      className={`border-2 border-black bg-[#E5484D] px-3.5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all enabled:hover:translate-x-[3px] enabled:hover:translate-y-[3px] enabled:hover:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black disabled:cursor-not-allowed disabled:border-neutral-400 disabled:bg-neutral-100 disabled:text-neutral-400 disabled:shadow-none ${className}`}
    >
      {isOutOfStock ? "Out of stock" : "Add to cart"}
    </button>
  );
}
