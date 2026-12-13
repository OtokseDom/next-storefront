"use client";

import { useEffect } from "react";
import { useCartStore } from "@/store/cart";

export default function ClearCartOnMount() {
  const clearCart = useCartStore((state) => state.clearCart);

  // The Stripe redirect lands here after payment, so empty the local cart once.
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return null;
}
