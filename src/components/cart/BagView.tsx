"use client";

import Link from "next/link";
import { formatPrice, shippingFor } from "@/lib/pricing";
import { bagSubtotal, useCart, useHydrated } from "@/store/cart";
import { CheckoutSteps } from "@/components/checkout/CheckoutSteps";
import { buttonClass } from "@/components/ui/button-styles";
import { Icon } from "@/components/ui/icons";
import { BagLineItem } from "./BagLineItem";

export function OrderSummary({ subtotal }: { subtotal: number }) {
  const shipping = shippingFor(subtotal);
  return (
    <dl className="space-y-3 text-sm">
      <div className="flex justify-between">
        <dt>Subtotal</dt>
        <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
      </div>
      <div className="flex justify-between">
        <dt>Delivery</dt>
        <dd className="tabular-nums">
          {shipping === 0 ? "Free" : formatPrice(shipping)}
        </dd>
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

  if (!hydrated)
    return (
      <div
        className="mt-10 h-64 animate-pulse rounded-3xl bg-mist"
        aria-label="Loading your bag"
      />
    );

  if (lines.length === 0) {
    return (
      <div className="mt-10 rounded-3xl bg-mist p-12 text-center">
        <p className="font-display text-4xl uppercase">Nothing here yet</p>
        <Link
          href="/shop"
          className={buttonClass({ className: "mt-6 gap-2.5" })}
        >
          Start shopping
          <Icon name="arrow" />
        </Link>
      </div>
    );
  }

  return (
    <>
      <CheckoutSteps current="Bag" />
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
            className={buttonClass({ fullWidth: true, className: "mt-6 gap-2.5" })}
          >
            Continue to checkout
            <Icon name="arrow" />
          </Link>
          <p className="mt-3 text-center text-xs text-smoke">
            Check out as a guest, or sign in for faster checkout.
          </p>
        </aside>
      </div>
    </>
  );
}
