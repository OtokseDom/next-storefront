"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cart";

export default function Header() {
  // Selector returns a plain number, so the header only re-renders when the count changes.
  const itemCount = useCartStore((state) =>
    state.lines.reduce((total, line) => total + line.quantity, 0),
  );

  return (
    <header className="sticky top-0 z-20 border-b-2 border-black bg-white">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-2">
          <span aria-hidden="true" className="h-3 w-3 shrink-0 bg-[#E5484D]" />
          <span className="truncate font-black text-base uppercase leading-none tracking-tighter sm:text-lg">
            Storefront
          </span>
          <span className="hidden font-mono text-xs text-neutral-500 md:inline">
            {"// escoto.dev"}
          </span>
        </Link>

        <nav className="flex shrink-0 items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider sm:text-[11px]">
          <Link
            href="/"
            className="border-2 border-black bg-white px-2 py-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-neutral-100 hover:shadow-none"
          >
            Index
          </Link>
          <Link
            href="/cart"
            className="border-2 border-black bg-black px-2 py-1.5 text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[#E5484D] hover:text-black hover:shadow-none"
          >
            Cart [{itemCount}]
          </Link>
        </nav>
      </div>
    </header>
  );
}
