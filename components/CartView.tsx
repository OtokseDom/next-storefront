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
      <div className="border-2 border-black bg-white p-10 text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <p className="font-mono text-xs uppercase tracking-wider text-neutral-500">
          {"// Cart_empty"}
        </p>
        <p className="mt-2 font-black text-xl uppercase tracking-tight">
          Nothing in the buffer
        </p>
        <Link
          href="/"
          className="mt-5 inline-block border-2 border-black bg-[#E5484D] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          Browse the catalog
        </Link>
      </div>
    );
  }

  const regularSubtotal = totals.subtotal + totals.savings;

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
      <ul className="divide-y-2 divide-black border-2 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        {items.map(({ product, quantity }) => (
          <li key={product.sku} className="flex gap-3 p-3 sm:gap-4 sm:p-4">
            <Link
              href={`/products/${product.sku}`}
              className="relative h-20 w-20 shrink-0 overflow-hidden border-2 border-black bg-neutral-100 sm:h-24 sm:w-24"
            >
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                sizes="96px"
                className="object-cover grayscale transition-all duration-300 hover:grayscale-0"
              />
            </Link>

            <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                    SKU:{product.sku}
                  </p>
                  <Link
                    href={`/products/${product.sku}`}
                    className="font-bold text-sm uppercase leading-tight tracking-tight transition-colors hover:text-[#E5484D]"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1 font-mono text-[11px] text-neutral-500">
                    Reg {formatPrice(product.regularPrice)} · Mem{" "}
                    <span className="font-bold text-[#E5484D]">
                      {formatPrice(product.memberPrice)}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(product.sku)}
                  className="shrink-0 border-2 border-black bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  Del
                </button>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center border-2 border-black bg-white font-mono">
                  <button
                    type="button"
                    onClick={() => setQuantity(product.sku, quantity - 1)}
                    disabled={quantity <= 1}
                    aria-label={`Decrease quantity of ${product.name}`}
                    className="flex h-11 w-11 items-center justify-center text-sm font-bold transition-colors enabled:hover:bg-black enabled:hover:text-white disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-300 sm:h-9 sm:w-9"
                  >
                    &minus;
                  </button>
                  <span className="w-8 border-x-2 border-black py-2 text-center text-xs font-bold">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(product.sku, quantity + 1)}
                    disabled={quantity >= product.stock}
                    aria-label={`Increase quantity of ${product.name}`}
                    className="flex h-11 w-11 items-center justify-center text-sm font-bold transition-colors enabled:hover:bg-black enabled:hover:text-white disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-300 sm:h-9 sm:w-9"
                  >
                    +
                  </button>
                </div>

                <p className="font-mono text-sm font-bold">
                  {formatPrice(getUnitPrice(product, isMember) * quantity)}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="space-y-4 lg:sticky lg:top-20">
        <div className="border-2 border-black bg-white p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <button
            type="button"
            role="switch"
            aria-checked={isMember}
            aria-label="Toggle member pricing"
            onClick={toggleMembership}
            className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5484D]"
          >
            <span>
              <span className="block font-mono text-sm font-bold uppercase tracking-wider">
                {isMember ? "Member mode: on" : "Member mode: off"}
              </span>
              <span className="mt-1 block font-mono text-[11px] leading-relaxed text-neutral-500">
                Applies member pricing to every line item.
              </span>
            </span>
            <span
              aria-hidden="true"
              className={`flex h-8 w-8 shrink-0 items-center justify-center border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                isMember ? "bg-[#E5484D]" : "bg-white"
              }`}
            >
              <span className="font-mono text-sm font-black leading-none">
                {isMember ? "X" : ""}
              </span>
            </span>
          </button>
          {isMember && totals.savings > 0 && (
            <p className="mt-3 border-t-2 border-black pt-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#E5484D]">
              {`// You save ${formatPrice(totals.savings)} on this order`}
            </p>
          )}
        </div>

        <div className="border-2 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <p className="border-b-2 border-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider">
            [ Invoice ]
          </p>
          <div className="space-y-2 px-4 py-3 font-mono text-xs">
            <div className="flex items-baseline justify-between gap-4">
              <span className="uppercase text-neutral-500">
                Items ({String(totals.itemCount).padStart(2, "0")})
              </span>
              <span>{formatPrice(regularSubtotal)}</span>
            </div>
            {isMember && (
              <div className="flex items-baseline justify-between gap-4">
                <span className="uppercase text-neutral-500">
                  Member savings
                </span>
                <span className="font-bold text-[#E5484D]">
                  -{formatPrice(totals.savings)}
                </span>
              </div>
            )}
            <div className="flex items-baseline justify-between gap-4 border-t-2 border-black pt-2 text-base font-black uppercase">
              <span>Total</span>
              <span>{formatPrice(totals.subtotal)}</span>
            </div>
          </div>

          <div className="px-4 pb-4">
            {checkoutError && (
              <p className="mb-3 border-2 border-black bg-[#E5484D] px-2 py-1.5 font-mono text-[11px] font-bold uppercase">
                [ Error ] {checkoutError}
              </p>
            )}
            <button
              type="button"
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="w-full border-2 border-black bg-[#E5484D] px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all enabled:hover:translate-x-[3px] enabled:hover:translate-y-[3px] enabled:hover:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black disabled:cursor-not-allowed disabled:border-neutral-400 disabled:bg-neutral-100 disabled:text-neutral-400 disabled:shadow-none"
            >
              {isCheckingOut ? "Redirecting..." : "Checkout with Stripe"}
            </button>
            <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-wider text-neutral-500">
              {"// Stripe test mode — no real charges"}
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
