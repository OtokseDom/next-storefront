import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/products";

export default function HomePage() {
  const products = getProducts();

  return (
    <section>
      <div className="max-w-2xl">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Products
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Members save on every order. Join from the cart to switch all prices
          to member rates.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.sku} product={product} />
        ))}
      </div>
    </section>
  );
}
