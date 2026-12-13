import type { Metadata } from "next";
import CartView from "@/components/CartView";
import { getProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Cart",
};

export default function CartPage() {
  const products = getProducts();

  return (
    <section>
      <p className="font-mono text-xs uppercase tracking-wider text-neutral-500">
        {"// Cart readout"}
      </p>
      <h1 className="mt-2 font-black text-3xl uppercase tracking-tighter sm:text-4xl">
        Cart<span className="text-[#E5484D]">.</span>
      </h1>
      <div className="mt-6">
        <CartView products={products} />
      </div>
    </section>
  );
}
