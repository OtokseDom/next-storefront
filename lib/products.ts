import products from "@/data/products.json";
import type { Product } from "@/types";

// Catalog access stays on the server; client components receive products as props.
const catalog: Product[] = products;

export function getProducts(): Product[] {
  return catalog;
}

export function getProductBySku(sku: string): Product | undefined {
  return catalog.find((product) => product.sku === sku);
}
