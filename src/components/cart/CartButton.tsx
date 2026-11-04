"use client";

import { AnimatePresence, motion } from "motion/react";
import { bagCount, useCart, useHydrated } from "@/store/cart";

export function CartButton() {
  const hydrated = useHydrated();
  const count = useCart((s) => bagCount(s.lines));
  const setOpen = useCart((s) => s.setOpen);
  const shown = hydrated ? count : 0;

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-mist"
      aria-label={`Open bag, ${shown} ${shown === 1 ? "item" : "items"}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z" strokeLinejoin="round" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </svg>
      <AnimatePresence>
        {shown > 0 && (
          <motion.span
            key={shown}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 22 }}
            className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[11px] font-bold text-volt"
          >
            {shown}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
