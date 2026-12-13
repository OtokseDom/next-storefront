import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/products";

export default function HomePage() {
  const products = getProducts();

  return (
    <section>
      <div className="border-2 border-black bg-white p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] sm:p-6">
        <p className="font-mono text-xs uppercase tracking-wider text-neutral-500">
          {`// Catalog — ${products.length} products loaded`}
        </p>
        <h1 className="mt-2 font-black text-3xl uppercase leading-none tracking-tighter sm:text-4xl">
          All Products<span className="text-[#E5484D]">.</span>
        </h1>
        <p className="mt-3 max-w-xl font-mono text-xs leading-relaxed text-neutral-600">
          Member pricing is available at checkout. Toggle membership in the cart
          to switch every line item to member rates.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 pb-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.sku} product={product} />
        ))}
      </div>
    </section>
  );
}
