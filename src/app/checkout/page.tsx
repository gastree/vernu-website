import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

/** Signed-in customers check out as themselves; everyone else checks out as a guest. */
async function CheckoutGate() {
  return <CheckoutForm user={await getCurrentUser()} />;
}

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6">
      <h1 className="font-display text-6xl uppercase sm:text-8xl">Checkout</h1>
      <Suspense fallback={<div className="mt-10 h-96 animate-pulse rounded-3xl bg-mist" aria-label="Loading checkout" />}>
        <CheckoutGate />
      </Suspense>
    </div>
  );
}
