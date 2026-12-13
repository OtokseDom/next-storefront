import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import { formatPrice } from "@/lib/pricing";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  // Stock rule: an item with zero stock can never be added to the cart.
  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 3;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-neutral-200 transition-shadow hover:shadow-md">
      <Link
        href={`/products/${product.sku}`}
        className="relative block aspect-square overflow-hidden bg-neutral-100"
      >
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {isOutOfStock && (
          <span className="absolute left-3 top-3 rounded-full bg-neutral-900/85 px-2.5 py-1 text-xs font-medium text-white">
            Out of stock
          </span>
        )}
        {isLowStock && (
          <span className="absolute left-3 top-3 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-800">
            Only {product.stock} left
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="text-sm font-medium leading-snug">
          <Link href={`/products/${product.sku}`} className="hover:underline">
            {product.name}
          </Link>
        </h3>

        <div className="space-y-0.5 text-sm">
          <p className="flex items-baseline justify-between gap-2">
            <span className="text-neutral-500">Regular</span>
            <span className="text-neutral-700">
              {formatPrice(product.regularPrice)}
            </span>
          </p>
          <p className="flex items-baseline justify-between gap-2">
            <span className="font-medium text-emerald-700">Member</span>
            <span className="font-semibold text-emerald-700">
              {formatPrice(product.memberPrice)}
            </span>
          </p>
        </div>

        <div className="mt-auto">
          <AddToCartButton product={product} className="w-full" />
        </div>
      </div>
    </article>
  );
}
