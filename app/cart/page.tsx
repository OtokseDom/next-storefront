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
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        Cart
      </h1>
      <div className="mt-6">
        <CartView products={products} />
      </div>
    </section>
  );
}
