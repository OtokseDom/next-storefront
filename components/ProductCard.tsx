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

  return (
    <article className="group flex flex-col border-2 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <Link
        href={`/products/${product.sku}`}
        className="relative block aspect-square overflow-hidden border-b-2 border-black bg-neutral-100"
      >
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={
            isOutOfStock
              ? "object-cover grayscale contrast-150"
              : "object-cover grayscale transition-all duration-300 group-hover:grayscale-0"
          }
        />

        <span className="absolute left-2 top-2 bg-black px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
          SKU:{product.sku}
        </span>
        <span className="absolute right-2 top-2 bg-black px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
          Stock:{product.stock}
        </span>

        {isOutOfStock && (
          <span className="absolute inset-x-2 top-1/2 -translate-y-1/2 -rotate-6 border-y-4 border-black bg-[#E5484D] py-2 text-center font-mono text-base font-black uppercase tracking-tight text-black">
            [ Out of stock ]
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-3">
        <h3 className="font-black text-sm uppercase leading-tight tracking-tight">
          <Link
            href={`/products/${product.sku}`}
            className="transition-colors hover:text-[#E5484D]"
          >
            {product.name}
          </Link>
        </h3>

        <div className="mt-2 border-t-2 border-black pt-2 font-mono text-xs">
          <div className="flex items-baseline justify-between gap-2">
            <span className="uppercase text-neutral-500">Regular</span>
            <span className="text-neutral-600">
              {formatPrice(product.regularPrice)}
            </span>
          </div>
          <div className="mt-1.5 flex items-center justify-between gap-2">
            <span className="border border-black bg-[#E5484D] px-1 py-0.5 text-[10px] font-bold uppercase leading-none text-black">
              Member price
            </span>
            <span className="text-sm font-bold text-[#E5484D]">
              {formatPrice(product.memberPrice)}
            </span>
          </div>
        </div>

        <div className="mt-auto pt-3">
          <AddToCartButton product={product} className="w-full" />
        </div>
      </div>
    </article>
  );
}
