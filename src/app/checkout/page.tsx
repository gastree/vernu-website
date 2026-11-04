import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

async function CheckoutGate() {
  const user = await getCurrentUser();
  if (!user) redirect("/signin?next=/checkout");
  return <CheckoutForm user={user} />;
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
