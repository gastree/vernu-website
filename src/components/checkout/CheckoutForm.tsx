"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { type FormEvent, useRef, useState, useTransition } from "react";
import { BagLineItem } from "@/components/cart/BagLineItem";
import { OrderSummary } from "@/components/cart/BagView";
import { CheckoutSteps } from "@/components/checkout/CheckoutSteps";
import { Button } from "@/components/ui/Button";
import { buttonClass } from "@/components/ui/button-styles";
import { Field } from "@/components/ui/Field";
import { Icon } from "@/components/ui/icons";
import { type OrderResult, placeOrder, type ShippingAddress } from "@/lib/actions";
import { formatPrice, shippingFor } from "@/lib/pricing";
import type { SessionUser } from "@/lib/session";
import { type FieldErrors, hasErrors, validateCheckout } from "@/lib/validation";
import { bagSubtotal, useCart, useHydrated } from "@/store/cart";

// The last delivery address is kept on this device, per account, so returning customers don't
// retype it. Guests' addresses aren't remembered (it could be a shared device).
const addressKey = (email: string) => `vernu-address:${email}`;

function readSavedAddress(email: string | undefined): Partial<ShippingAddress> {
  if (!email) return {};
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(addressKey(email)) ?? "null");
    return saved && typeof saved === "object" ? saved : {};
  } catch {
    return {}; // storage blocked or corrupt: just start with an empty form
  }
}

function saveAddress(email: string, address: ShippingAddress) {
  try {
    localStorage.setItem(addressKey(email), JSON.stringify(address));
  } catch {
    // storage blocked (e.g. private mode): the order still went through, nothing to remember
  }
}

const readAddress = (form: FormData): ShippingAddress => ({
  fullName: String(form.get("fullName") ?? ""),
  line1: String(form.get("line1") ?? ""),
  city: String(form.get("city") ?? ""),
  postcode: String(form.get("postcode") ?? ""),
});

interface CheckoutFormProps {
  /** null = checking out as a guest. */
  user: SessionUser | null;
}

export function CheckoutForm({ user }: CheckoutFormProps) {
  const hydrated = useHydrated();
  const lines = useCart((s) => s.lines);
  const clear = useCart((s) => s.clear);
  const [result, setResult] = useState<OrderResult | null>(null);
  const [clientErrors, setClientErrors] = useState<FieldErrors | null>(null);
  const [pending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);
  const isGuest = !user;

  if (result?.ok) return <OrderConfirmed result={result} />;

  if (!hydrated) return <div className="mt-10 h-96 animate-pulse rounded-3xl bg-mist" />;

  if (lines.length === 0) {
    return (
      <div className="mt-10 rounded-3xl bg-mist p-12 text-center">
        <p className="font-display text-4xl uppercase">Your bag is empty</p>
        <Link href="/shop" className={buttonClass({ className: "mt-6 gap-2.5" })}>
          Start shopping
          <Icon name="arrow" />
        </Link>
      </div>
    );
  }

  const saved = readSavedAddress(user?.email);
  const subtotal = bagSubtotal(lines);
  const total = subtotal + shippingFor(subtotal);
  const errors: FieldErrors = clientErrors ?? (result && !result.ok ? (result.errors ?? {}) : {});
  const formError = result && !result.ok ? result.error : undefined;

  const focusFirst = (found: FieldErrors) => {
    const first = Object.keys(found)[0];
    if (first) formRef.current?.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
  };

  // onSubmit (not `<form action>`) so React never resets the form: an error keeps every field.
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    const form = new FormData(event.currentTarget);
    const address = readAddress(form);
    const email = String(form.get("email") ?? "");
    const found = validateCheckout({ ...address, email }, { isGuest });
    if (hasErrors(found)) {
      setClientErrors(found);
      focusFirst(found);
      return;
    }
    setClientErrors(null);
    const cartLines = lines.map(({ productId, size, qty }) => ({ productId, size, qty }));
    startTransition(async () => {
      const res = await placeOrder(cartLines, address, isGuest ? email : undefined);
      setResult(res);
      if (res.ok) {
        if (user) saveAddress(user.email, address);
        clear();
      } else if (res.errors) {
        focusFirst(res.errors);
      }
    });
  };

  return (
    <>
      <CheckoutSteps current="Delivery" />
      <div className="mt-10 grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
          <h2 className="font-display text-3xl uppercase">Delivery</h2>
          {isGuest ? (
            <p className="text-[15px] text-smoke">
              Checking out as a guest. We deliver within the UK.{" "}
              <Link href="/signin?next=/checkout" className={buttonClass({ variant: "text", size: "sm", className: "text-ink" })}>
                Have an account? Sign in
              </Link>
            </p>
          ) : (
            <p className="text-[15px] text-smoke">
              Signed in as {user.email}. We deliver within the UK.
              {saved.line1 && " We've filled in your last delivery address."}
            </p>
          )}

          {isGuest && (
            <Field
              tone="light"
              label="Email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              placeholder="you@example.com"
              helper="For your order confirmation."
              error={errors.email}
              required
            />
          )}
          <Field
            tone="light"
            label="Full name"
            name="fullName"
            autoComplete="shipping name"
            autoCapitalize="words"
            enterKeyHint="next"
            defaultValue={saved.fullName ?? user?.name}
            error={errors.fullName}
            required
          />
          <Field
            tone="light"
            label="Address"
            name="line1"
            autoComplete="shipping address-line1"
            autoCapitalize="words"
            enterKeyHint="next"
            placeholder="House number and street"
            defaultValue={saved.line1}
            error={errors.line1}
            required
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              tone="light"
              label="Town / city"
              name="city"
              autoComplete="shipping address-level2"
              autoCapitalize="words"
              enterKeyHint="next"
              defaultValue={saved.city}
              error={errors.city}
              required
            />
            <Field
              tone="light"
              label="Postcode"
              name="postcode"
              autoComplete="shipping postal-code"
              autoCapitalize="characters"
              spellCheck={false}
              enterKeyHint="done"
              placeholder="SW1A 1AA"
              defaultValue={saved.postcode}
              error={errors.postcode}
              inputClassName="uppercase placeholder:normal-case"
              required
            />
          </div>
          {formError && (
            <p role="alert" className="text-sm font-semibold text-danger">
              {formError}
            </p>
          )}
          <Button
            type="submit"
            size="lg"
            fullWidth
            icon="arrow"
            status={pending ? "loading" : "idle"}
            loadingLabel="Placing order"
            className="mt-4"
          >
            Place order · {formatPrice(total)}
          </Button>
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
            <OrderSummary subtotal={subtotal} />
          </div>
        </aside>
      </div>
    </>
  );
}

/** After ordering. Guests are offered an account with their email already filled in. */
function OrderConfirmed({ result }: { result: Extract<OrderResult, { ok: true }> }) {
  const firstName = result.name.split(" ")[0] || "there";
  const signUpHref = `/signup?email=${encodeURIComponent(result.email)}`;
  return (
    <>
      <CheckoutSteps current="Done" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grain mt-10 rounded-[2rem] bg-ink p-10 text-paper"
      >
        <p className="text-sm font-semibold tracking-widest text-volt uppercase">Order confirmed</p>
        <p className="mt-2 font-display text-6xl uppercase">You&apos;re all set, {firstName}.</p>
        <p className="mt-4 text-paper/70">
          Order <b className="text-paper">{result.orderId}</b> · {formatPrice(result.total)}. A confirmation would go to{" "}
          {result.email}.
        </p>
        {result.isGuest ? (
          <>
            <p className="mt-8 max-w-md text-paper/70">
              Save your details for next time and track this order: create an account in one step.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href={signUpHref} className={buttonClass({ tone: "dark", className: "gap-2.5" })}>
                Create account
                <Icon name="arrow" />
              </Link>
              <Link href="/shop" className={buttonClass({ variant: "text", tone: "dark" })}>
                Keep shopping
              </Link>
            </div>
          </>
        ) : (
          <Link href="/shop" className={buttonClass({ tone: "dark", className: "mt-8 gap-2.5" })}>
            Keep shopping
            <Icon name="arrow" />
          </Link>
        )}
      </motion.div>
    </>
  );
}
