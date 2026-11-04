"use client";

import { AnimatePresence, motion } from "motion/react";
import { buttonClass } from "@/components/ui/button-styles";
import { Icon } from "@/components/ui/icons";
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
      className={buttonClass({ variant: "icon" })}
      aria-label={`Open bag, ${shown} ${shown === 1 ? "item" : "items"}`}
    >
      <Icon name="bag" />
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
