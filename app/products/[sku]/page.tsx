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
        className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
      >
        &larr; Back to products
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
    <div className="mt-6 grid gap-8 lg:grid-cols-2">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-neutral-200">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col">
        <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
          SKU {product.sku}
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          {product.name}
        </h1>

        <div className="mt-6 rounded-xl bg-white p-4 ring-1 ring-neutral-200">
          <div className="flex items-baseline justify-between gap-4 text-sm">
            <span className="text-neutral-500">Regular price</span>
            <span className="text-neutral-900">
              {formatPrice(product.regularPrice)}
            </span>
          </div>
          <div className="mt-2 flex items-baseline justify-between gap-4 text-sm">
            <span className="font-medium text-emerald-700">Member price</span>
            <span className="font-semibold text-emerald-700">
              {formatPrice(product.memberPrice)}
            </span>
          </div>
          <p className="mt-3 border-t border-neutral-100 pt-3 text-xs text-neutral-500">
            Join the membership in your cart to save {formatPrice(savings)} on
            this item.
          </p>
        </div>

        <p className="mt-4 text-sm">
          {isOutOfStock ? (
            <span className="font-medium text-red-600">Out of stock</span>
          ) : isLowStock ? (
            <span className="font-medium text-amber-600">
              Low stock — only {product.stock} left
            </span>
          ) : (
            <span className="font-medium text-emerald-700">In stock</span>
          )}
        </p>

        <div className="mt-6">
          <AddToCartButton
            product={product}
            className="w-full py-3 text-base"
          />
        </div>
      </div>
    </div>
  );
}

function ProductDetailsSkeleton() {
  return (
    <div className="mt-6 grid animate-pulse gap-8 lg:grid-cols-2">
      <div className="aspect-square rounded-2xl bg-neutral-200" />
      <div className="space-y-4">
        <div className="h-3 w-24 rounded bg-neutral-200" />
        <div className="h-8 w-2/3 rounded bg-neutral-200" />
        <div className="h-32 rounded-xl bg-neutral-200" />
        <div className="h-6 w-32 rounded bg-neutral-200" />
        <div className="h-12 w-full rounded-lg bg-neutral-200" />
      </div>
    </div>
  );
}
