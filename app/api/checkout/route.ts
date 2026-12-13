import { NextResponse } from "next/server";
import { getUnitPrice } from "@/lib/pricing";
import { getProducts } from "@/lib/products";
import { getStripe } from "@/lib/stripe";
import type { CartLine, CheckoutPayload, Product } from "@/types";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!isCheckoutPayload(body)) {
    return NextResponse.json(
      { error: "Cart payload is invalid or empty." },
      { status: 400 },
    );
  }

  const products = getProducts();
  const catalog = new Map(products.map((product) => [product.sku, product]));
  const requested = new Map<string, number>();

  // Merge duplicate SKUs so stock checks see the true requested quantity.
  for (const line of body.lines) {
    requested.set(line.sku, (requested.get(line.sku) ?? 0) + line.quantity);
  }

  const purchaseLines: { product: Product; quantity: number }[] = [];

  for (const [sku, quantity] of requested) {
    const product = catalog.get(sku);

    if (!product) {
      return NextResponse.json(
        { error: `Unknown product: ${sku}.` },
        { status: 400 },
      );
    }

    // Stock is re-validated against the catalog, never trusted from the client.
    if (quantity > product.stock) {
      return NextResponse.json(
        { error: `Only ${product.stock} left of ${product.name}.` },
        { status: 409 },
      );
    }

    purchaseLines.push({ product, quantity });
  }

  try {
    const stripe = getStripe();
    const origin = new URL(request.url).origin;

    // Create the hosted Stripe Checkout session in test mode.
    // Line item prices are recalculated from the catalog; client totals are ignored.
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: purchaseLines.map(({ product, quantity }) => ({
        quantity,
        price_data: {
          currency: "usd",
          unit_amount: getUnitPrice(product, body.isMember),
          product_data: { name: product.name, images: [product.imageUrl] },
        },
      })),
      success_url: `${origin}/checkout/success`,
      cancel_url: `${origin}/cart`,
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Stripe did not return a checkout URL." },
        { status: 502 },
      );
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout session failed:", error);
    return NextResponse.json(
      { error: "Could not start checkout. Please try again." },
      { status: 500 },
    );
  }
}

function isCheckoutPayload(value: unknown): value is CheckoutPayload {
  if (typeof value !== "object" || value === null) return false;

  const candidate = value as { lines?: unknown; isMember?: unknown };

  if (
    typeof candidate.isMember !== "boolean" ||
    !Array.isArray(candidate.lines) ||
    candidate.lines.length === 0
  ) {
    return false;
  }

  return candidate.lines.every((line: unknown) => {
    if (typeof line !== "object" || line === null) return false;

    const { sku, quantity } = line as Partial<CartLine>;

    return (
      typeof sku === "string" &&
      Number.isInteger(quantity) &&
      (quantity ?? 0) > 0
    );
  });
}
