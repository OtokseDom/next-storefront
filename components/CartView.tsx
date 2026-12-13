"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { calcTotals, formatPrice, getUnitPrice } from "@/lib/pricing";
import { useCartStore } from "@/store/cart";
import type { CheckoutPayload, Product } from "@/types";

interface CartViewProps {
  products: Product[];
}

export default function CartView({ products }: CartViewProps) {
  const lines = useCartStore((state) => state.lines);
  const isMember = useCartStore((state) => state.isMember);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const toggleMembership = useCartStore((state) => state.toggleMembership);

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const items = useMemo(
    () =>
      lines.flatMap((line) => {
        const product = products.find((item) => item.sku === line.sku);
        return product ? [{ product, quantity: line.quantity }] : [];
      }),
    [lines, products],
  );

  // Totals derive from catalog prices, so the UI and the checkout API always agree.
  const totals = useMemo(
    () => calcTotals(lines, products, isMember),
    [lines, products, isMember],
  );

  async function handleCheckout() {
    setIsCheckingOut(true);
    setCheckoutError(null);

    try {
      // Only SKUs and the membership toggle are sent; the API rebuilds all prices.
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines, isMember } satisfies CheckoutPayload),
      });
      const data: { url?: string; error?: string } = await response.json();

      if (!response.ok || !data.url) {
        throw new Error(data.error ?? "Could not start checkout.");
      }

      // Hosted Stripe Checkout must be a full-page redirect.
      window.location.assign(data.url);
    } catch (error) {
      setCheckoutError(
        error instanceof Error ? error.message : "Could not start checkout.",
      );
      setIsCheckingOut(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-10 text-center">
        <p className="text-sm text-neutral-600">Your cart is empty.</p>
        <Link
          href="/"
          className="mt-2 inline-block text-sm font-medium text-emerald-700 hover:underline"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
      <ul className="space-y-3">
        {items.map(({ product, quantity }) => (
          <li
            key={product.sku}
            className="flex gap-4 rounded-2xl bg-white p-4 ring-1 ring-neutral-200"
          >
            <Link
              href={`/products/${product.sku}`}
              className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-neutral-100 sm:h-24 sm:w-24"
            >
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                sizes="96px"
                className="object-cover"
              />
            </Link>

            <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <Link
                    href={`/products/${product.sku}`}
                    className="text-sm font-medium hover:underline"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1 text-xs text-neutral-500">
                    Regular {formatPrice(product.regularPrice)} · Member{" "}
                    <span className="font-medium text-emerald-700">
                      {formatPrice(product.memberPrice)}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(product.sku)}
                  className="text-xs font-medium text-neutral-500 transition-colors hover:text-red-600"
                >
                  Remove
                </button>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center rounded-lg ring-1 ring-neutral-200">
                  <button
                    type="button"
                    onClick={() => setQuantity(product.sku, quantity - 1)}
                    disabled={quantity <= 1}
                    aria-label={`Decrease quantity of ${product.name}`}
                    className="flex h-11 w-11 items-center justify-center text-sm text-neutral-600 transition-colors hover:text-neutral-900 disabled:cursor-not-allowed disabled:text-neutral-300 sm:h-9 sm:w-9"
                  >
                    &minus;
                  </button>
                  <span className="w-8 text-center text-sm">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(product.sku, quantity + 1)}
                    disabled={quantity >= product.stock}
                    aria-label={`Increase quantity of ${product.name}`}
                    className="flex h-11 w-11 items-center justify-center text-sm text-neutral-600 transition-colors hover:text-neutral-900 disabled:cursor-not-allowed disabled:text-neutral-300 sm:h-9 sm:w-9"
                  >
                    +
                  </button>
                </div>

                <p className="text-sm font-semibold">
                  {formatPrice(getUnitPrice(product, isMember) * quantity)}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="space-y-4 lg:sticky lg:top-24">
        <div className="rounded-2xl bg-white p-5 ring-1 ring-neutral-200">
          <button
            type="button"
            role="switch"
            aria-checked={isMember}
            aria-label="Toggle member pricing"
            onClick={toggleMembership}
            className="flex w-full items-center justify-between gap-4 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            <span>
              <span className="block text-sm font-medium">
                {isMember ? "Membership active" : "Become a Member"}
              </span>
              <span className="mt-0.5 block text-xs text-neutral-500">
                Applies member pricing to every item in your cart.
              </span>
            </span>
            <span
              aria-hidden="true"
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                isMember ? "bg-emerald-600" : "bg-neutral-300"
              }`}
            >
              <span
                className={`h-4 w-4 rounded-full bg-white shadow transition-transform ${
                  isMember ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </span>
          </button>
          {isMember && totals.savings > 0 && (
            <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
              You save {formatPrice(totals.savings)} on this order.
            </p>
          )}
        </div>

        <div className="rounded-2xl bg-white p-5 ring-1 ring-neutral-200">
          <div className="flex items-baseline justify-between text-sm">
            <span className="text-neutral-600">
              Items ({totals.itemCount})
            </span>
            <span>{formatPrice(totals.subtotal)}</span>
          </div>
          <div className="mt-4 flex items-baseline justify-between border-t border-neutral-200 pt-4 text-base font-semibold">
            <span>Total</span>
            <span>{formatPrice(totals.subtotal)}</span>
          </div>

          {checkoutError && (
            <p className="mt-4 text-xs font-medium text-red-600">
              {checkoutError}
            </p>
          )}

          <button
            type="button"
            onClick={handleCheckout}
            disabled={isCheckingOut}
            className="mt-4 w-full rounded-lg bg-neutral-900 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-neutral-300"
          >
            {isCheckingOut ? "Redirecting to Stripe…" : "Checkout with Stripe"}
          </button>
          <p className="mt-3 text-center text-xs text-neutral-400">
            Stripe test mode — no real charges.
          </p>
        </div>
      </aside>
    </div>
  );
}
