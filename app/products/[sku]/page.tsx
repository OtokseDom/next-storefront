import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AddToCartButton from "@/components/AddToCartButton";
import { formatPrice } from "@/lib/pricing";
import { getProductBySku, getProducts } from "@/lib/products";

export function generateStaticParams() {
  return getProducts().map((product) => ({ sku: product.sku }));
}

export default function ProductPage({ params }: PageProps<"/products/[sku]">) {
  return (
    <div>
      <Link
        href="/"
        className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-600 transition-colors hover:text-[#E5484D]"
      >
        &larr; Back to index
      </Link>

      {/* Params are awaited inside the boundary, keeping the page shell instant to prefetch. */}
      <Suspense fallback={<ProductDetailsSkeleton />}>
        <ProductDetails params={params} />
      </Suspense>
    </div>
  );
}

async function ProductDetails({
  params,
}: Pick<PageProps<"/products/[sku]">, "params">) {
  const { sku } = await params;
  const product = getProductBySku(sku);

  if (!product) notFound();

  const savings = product.regularPrice - product.memberPrice;
  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 3;

  return (
    <div className="mt-4 grid gap-8 lg:grid-cols-2">
      <div className="group relative aspect-square overflow-hidden border-2 border-black bg-neutral-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className={
            isOutOfStock
              ? "object-cover grayscale contrast-150"
              : "object-cover grayscale transition-all duration-300 group-hover:grayscale-0"
          }
        />

        {isOutOfStock && (
          <span className="absolute inset-x-3 top-1/2 -translate-y-1/2 -rotate-6 border-y-4 border-black bg-[#E5484D] py-3 text-center font-mono text-xl font-black uppercase tracking-tight text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            [ Out of stock ]
          </span>
        )}
      </div>

      <div className="flex flex-col">
        <p className="font-mono text-xs uppercase tracking-wider text-neutral-500">
          {`// Product data — SKU:${product.sku}`}
        </p>
        <h1 className="mt-2 font-black text-3xl uppercase leading-none tracking-tighter sm:text-4xl">
          {product.name}
        </h1>

        <p className="mt-4 border-l-4 border-[#E5484D] pl-3 font-mono text-sm leading-relaxed text-neutral-700">
          <span className="text-[#E5484D]">&gt;</span> {product.description}
        </p>

        <div className="mt-6 border-2 border-black bg-white font-mono text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center justify-between gap-4 border-b-2 border-black px-4 py-3">
            <span className="uppercase text-neutral-500">Regular price</span>
            <span>{formatPrice(product.regularPrice)}</span>
          </div>
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            <span className="border border-black bg-[#E5484D] px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none text-black">
              Member price
            </span>
            <span className="text-lg font-bold text-[#E5484D]">
              {formatPrice(product.memberPrice)}
            </span>
          </div>
          <p className="border-t-2 border-black bg-neutral-50 px-4 py-2 text-xs text-neutral-600">
            {`// Save ${formatPrice(savings)} with membership`}
          </p>
        </div>

        <p className="mt-4 font-mono text-xs font-bold uppercase tracking-wider">
          <span className="text-neutral-500">Status:</span>{" "}
          {isOutOfStock ? (
            <span className="bg-[#E5484D] px-1.5 py-0.5 text-black">
              [ Out of stock ]
            </span>
          ) : isLowStock ? (
            <span className="bg-black px-1.5 py-0.5 text-white">
              [ Low stock — {product.stock} left ]
            </span>
          ) : (
            <span className="bg-black px-1.5 py-0.5 text-white">
              [ In stock — {product.stock} units ]
            </span>
          )}
        </p>

        <div className="mt-6">
          <AddToCartButton product={product} className="w-full py-3" />
        </div>
      </div>
    </div>
  );
}

function ProductDetailsSkeleton() {
  return (
    <div className="mt-4 grid animate-pulse gap-8 lg:grid-cols-2">
      <div className="aspect-square border-2 border-black bg-neutral-200" />
      <div className="space-y-4">
        <div className="h-3 w-32 border border-black bg-neutral-200" />
        <div className="h-9 w-2/3 border-2 border-black bg-neutral-200" />
        <div className="h-20 border-2 border-black bg-neutral-200" />
        <div className="h-32 border-2 border-black bg-neutral-200" />
        <div className="h-12 w-full border-2 border-black bg-neutral-200" />
      </div>
    </div>
  );
}
