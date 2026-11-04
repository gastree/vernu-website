"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useState, useTransition } from "react";
import { BagLineItem } from "@/components/cart/BagLineItem";
import { OrderSummary } from "@/components/cart/BagView";
import { type OrderResult, placeOrder } from "@/lib/actions";
import { formatPrice } from "@/lib/pricing";
import type { SessionUser } from "@/lib/session";
import { bagSubtotal, useCart, useHydrated } from "@/store/cart";

const INPUT = "mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-4 py-3 outline-none focus:border-ink";

export function CheckoutForm({ user }: { user: SessionUser }) {
  const hydrated = useHydrated();
  const lines = useCart((s) => s.lines);
  const clear = useCart((s) => s.clear);
  const [result, setResult] = useState<OrderResult | null>(null);
  const [pending, startTransition] = useTransition();

  if (result?.ok) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grain mt-10 rounded-[2rem] bg-ink p-10 text-paper">
        <p className="text-sm font-semibold tracking-widest text-volt uppercase">Order confirmed</p>
        <p className="mt-2 font-display text-6xl uppercase">You&apos;re all set, {user.name.split(" ")[0]}.</p>
        <p className="mt-4 text-paper/70">
          Order <b className="text-paper">{result.orderId}</b> · {formatPrice(result.total)}. A confirmation would go to {user.email}.
        </p>
        <Link href="/shop" className="mt-8 inline-block rounded-full bg-volt px-7 py-4 font-bold text-ink">
          Keep shopping
        </Link>
      </motion.div>
    );
  }

  if (!hydrated) return <div className="mt-10 h-96 animate-pulse rounded-3xl bg-mist" />;

  if (lines.length === 0) {
    return (
      <div className="mt-10 rounded-3xl bg-mist p-12 text-center">
        <p className="font-display text-4xl uppercase">Your bag is empty</p>
        <Link href="/shop" className="mt-6 inline-block rounded-full bg-ink px-7 py-4 font-bold text-paper">
          Start shopping
        </Link>
      </div>
    );
  }

  const onSubmit = (form: FormData) => {
    const address = {
      fullName: String(form.get("fullName") ?? ""),
      line1: String(form.get("line1") ?? ""),
      city: String(form.get("city") ?? ""),
      postcode: String(form.get("postcode") ?? ""),
    };
    const cartLines = lines.map(({ productId, size, qty }) => ({ productId, size, qty }));
    startTransition(async () => {
      const res = await placeOrder(cartLines, address);
      setResult(res);
      if (res.ok) clear();
    });
  };

  return (
    <div className="mt-10 grid gap-10 md:grid-cols-[1.4fr_1fr]">
      <form action={onSubmit} className="space-y-4">
        <h2 className="font-display text-3xl uppercase">Delivery</h2>
        <p className="text-sm text-smoke">Signed in as {user.email}</p>
        <label className="block text-sm font-semibold">
          Full name
          <input name="fullName" required autoComplete="name" defaultValue={user.name} className={INPUT} />
        </label>
        <label className="block text-sm font-semibold">
          Address
          <input name="line1" required autoComplete="address-line1" className={INPUT} />
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className="block text-sm font-semibold">
            Town / city
            <input name="city" required autoComplete="address-level2" className={INPUT} />
          </label>
          <label className="block text-sm font-semibold">
            Postcode
            <input name="postcode" required autoComplete="postal-code" className={`${INPUT} uppercase`} />
          </label>
        </div>
        {result && !result.ok && (
          <p role="alert" className="text-sm font-semibold text-danger">
            {result.error}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-full bg-volt py-4 text-lg font-bold transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
        >
          {pending ? "Placing order…" : "Place order"}
        </button>
        <p className="text-center text-xs text-smoke">Demo checkout: no payment is taken.</p>
      </form>

      <aside className="h-fit rounded-3xl bg-mist p-6">
        <h2 className="font-display text-3xl uppercase">In your bag</h2>
        <ul className="divide-y divide-ink/10">
          {lines.map((line) => (
            <BagLineItem key={line.key} line={line} compact />
          ))}
        </ul>
        <div className="mt-4 border-t border-ink/10 pt-4">
          <OrderSummary subtotal={bagSubtotal(lines)} />
        </div>
      </aside>
    </div>
  );
}
