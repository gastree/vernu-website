"use client";

import Link from "next/link";
import { FREE_SHIPPING_FROM, formatPrice, SHIPPING_PENCE } from "@/lib/pricing";
import { bagSubtotal, useCart, useHydrated } from "@/store/cart";
import { BagLineItem } from "./BagLineItem";

export function OrderSummary({ subtotal }: { subtotal: number }) {
  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_PENCE;
  return (
    <dl className="space-y-3 text-sm">
      <div className="flex justify-between">
        <dt>Subtotal</dt>
        <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
      </div>
      <div className="flex justify-between">
        <dt>Delivery</dt>
        <dd className="tabular-nums">{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
      </div>
      <div className="flex justify-between border-t border-ink/10 pt-3 text-lg font-semibold">
        <dt>Total</dt>
        <dd className="tabular-nums">{formatPrice(subtotal + shipping)}</dd>
      </div>
    </dl>
  );
}

export function BagView() {
  const hydrated = useHydrated();
  const lines = useCart((s) => s.lines);

  if (!hydrated) return <div className="mt-10 h-64 animate-pulse rounded-3xl bg-mist" aria-label="Loading your bag" />;

  if (lines.length === 0) {
    return (
      <div className="mt-10 rounded-3xl bg-mist p-12 text-center">
        <p className="font-display text-4xl uppercase">Nothing here yet</p>
        <Link href="/shop" className="mt-6 inline-block rounded-full bg-ink px-7 py-4 font-bold text-paper">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-10 md:grid-cols-[1.6fr_1fr]">
      <ul className="divide-y divide-ink/10 border-y border-ink/10">
        {lines.map((line) => (
          <BagLineItem key={line.key} line={line} />
        ))}
      </ul>
      <aside className="h-fit rounded-3xl bg-mist p-6 md:sticky md:top-24">
        <h2 className="font-display text-3xl uppercase">Summary</h2>
        <div className="mt-5">
          <OrderSummary subtotal={bagSubtotal(lines)} />
        </div>
        <Link
          href="/checkout"
          className="mt-6 block rounded-full bg-volt py-4 text-center font-bold transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Checkout
        </Link>
        <p className="mt-3 text-center text-xs text-smoke">You&apos;ll sign in before paying.</p>
      </aside>
    </div>
  );
}
