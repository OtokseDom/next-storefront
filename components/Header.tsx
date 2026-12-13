"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cart";

export default function Header() {
  // Selector returns a plain number, so the header only re-renders when the count changes.
  const itemCount = useCartStore((state) =>
    state.lines.reduce((total, line) => total + line.quantity, 0),
  );

  return (
    <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Storefront<span className="text-emerald-600">.</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link
            href="/"
            className="text-neutral-600 transition-colors hover:text-neutral-900"
          >
            Products
          </Link>
          <Link
            href="/cart"
            className="flex items-center gap-2 text-neutral-600 transition-colors hover:text-neutral-900"
          >
            Cart
            {itemCount > 0 && (
              <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-xs font-semibold leading-none text-white">
                {itemCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
