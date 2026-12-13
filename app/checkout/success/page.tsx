import type { Metadata } from "next";
import Link from "next/link";
import ClearCartOnMount from "@/components/ClearCartOnMount";

export const metadata: Metadata = {
  title: "Order confirmed",
};

export default function CheckoutSuccessPage() {
  return (
    <section className="mx-auto max-w-lg py-10 text-center">
      <ClearCartOnMount />

      <p className="font-mono text-xs uppercase tracking-wider text-neutral-500">
        {"// Transaction complete"}
      </p>

      <div className="mt-4 border-2 border-black bg-white p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="mx-auto flex h-14 w-14 items-center justify-center border-2 border-black bg-[#E5484D] text-black">
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-7 w-7"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
              clipRule="evenodd"
            />
          </svg>
        </div>

        <h1 className="mt-4 font-black text-2xl uppercase leading-none tracking-tighter sm:text-3xl">
          Thanks for your order
        </h1>
        <p className="mt-3 font-mono text-xs leading-relaxed text-neutral-600">
          Stripe test payment completed. This demo does not fulfil orders.
        </p>

        <Link
          href="/"
          className="mt-6 inline-block border-2 border-black bg-black px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5484D]"
        >
          Continue shopping
        </Link>
      </div>
    </section>
  );
}
