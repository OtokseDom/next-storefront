import type { CartLine, CartTotals, Product } from "@/types";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

// All prices are stored in cents, so formatting happens in exactly one place.
export function formatPrice(cents: number): string {
  return currency.format(cents / 100);
}

// The membership toggle decides which price applies to an item.
export function getUnitPrice(product: Product, isMember: boolean): number {
  return isMember ? product.memberPrice : product.regularPrice;
}

// Single source of truth for cart math, shared by the cart UI and the checkout API.
export function calcTotals(lines: CartLine[], products: Product[], isMember: boolean): CartTotals {
  let itemCount = 0;
  let subtotal = 0;
  let regularTotal = 0;

  for (const line of lines) {
    const product = products.find((item) => item.sku === line.sku);
    if (!product) continue;

    itemCount += line.quantity;
    subtotal += getUnitPrice(product, isMember) * line.quantity;
    regularTotal += product.regularPrice * line.quantity;
  }

  return { itemCount, subtotal, savings: regularTotal - subtotal };
}
