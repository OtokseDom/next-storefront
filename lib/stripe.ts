import Stripe from "stripe";

let stripeClient: Stripe | null = null;

// Lazily create the client so builds and non-checkout pages never need a key.
export function getStripe(): Stripe {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    throw new Error("Missing STRIPE_SECRET_KEY environment variable.");
  }

  stripeClient ??= new Stripe(secretKey);
  return stripeClient;
}
