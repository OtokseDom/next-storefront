import type { Metadata } from "next";
import Link from "next/link";
import ClearCartOnMount from "@/components/ClearCartOnMount";

export const metadata: Metadata = {
  title: "Order confirmed",
};

export default function CheckoutSuccessPage() {
  return (
    <section className="mx-auto max-w-lg py-12 text-center">
      <ClearCartOnMount />

      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
        <svg
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
            clipRule="evenodd"
          />
        </svg>
      </div>

      <h1 className="mt-4 text-2xl font-semibold tracking-tight">
        Thanks for your order
      </h1>
      <p className="mt-2 text-sm text-neutral-600">
        Your Stripe test payment was completed. This demo does not fulfil
        orders.
      </p>

      <Link
        href="/"
        className="mt-6 inline-block rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
      >
        Continue shopping
      </Link>
    </section>
  );
}
