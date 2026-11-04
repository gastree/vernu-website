"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect } from "react";
import { FREE_SHIPPING_FROM, formatPrice } from "@/lib/pricing";
import { bagSubtotal, useCart } from "@/store/cart";
import { buttonClass } from "@/components/ui/button-styles";
import { Icon } from "@/components/ui/icons";
import { BagLineItem } from "./BagLineItem";

export function CartDrawer() {
  const { lines, isOpen, setOpen } = useCart();
  const subtotal = bagSubtotal(lines);
  const toFree = Math.max(0, FREE_SHIPPING_FROM - subtotal);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, setOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your bag"
            className="absolute top-0 right-0 flex h-full w-full max-w-md flex-col bg-paper shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 36 }}
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
              <h2 className="font-display text-3xl uppercase">Your bag</h2>
              <button
                type="button"
                autoFocus
                onClick={() => setOpen(false)}
                className={buttonClass({ variant: "icon" })}
                aria-label="Close bag"
              >
                <Icon name="close" />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <p className="font-display text-4xl uppercase">It&apos;s empty in here</p>
                <p className="text-smoke">Find something that moves you.</p>
                <Link href="/shop" onClick={() => setOpen(false)} className={buttonClass({ className: "gap-2.5" })}>
                  Start shopping
                  <Icon name="arrow" />
                </Link>
              </div>
            ) : (
              <>
                <div className="px-6 pt-4">
                  <p className="text-sm">
                    {toFree > 0 ? (
                      <>Add <b>{formatPrice(toFree)}</b> for free delivery</>
                    ) : (
                      <b>You&apos;ve unlocked free delivery</b>
                    )}
                  </p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-mist">
                    <motion.div
                      className="h-full origin-left rounded-full bg-ink"
                      animate={{ scaleX: Math.min(1, subtotal / FREE_SHIPPING_FROM) }}
                    />
                  </div>
                </div>
                <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-6">
                  {lines.map((line) => (
                    <BagLineItem key={line.key} line={line} compact />
                  ))}
                </ul>
                <div className="space-y-4 border-t border-ink/10 px-6 py-5">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatPrice(subtotal)}</span>
                  </div>
                  <Link
                    href="/checkout"
                    onClick={() => setOpen(false)}
                    className={buttonClass({ fullWidth: true, className: "gap-2.5" })}
                  >
                    Continue to checkout
                    <Icon name="arrow" />
                  </Link>
                  <Link
                    href="/cart"
                    onClick={() => setOpen(false)}
                    className={buttonClass({ variant: "secondary", fullWidth: true })}
                  >
                    View bag
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
