"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { type CartLine, MAX_QTY } from "@/lib/pricing";
import { getProduct } from "@/lib/products";

export type BagLine = CartLine & { key: string };

type CartState = {
  lines: BagLine[];
  isOpen: boolean;
  add: (line: CartLine) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  setOpen: (open: boolean) => void;
};

const lineKey = ({ productId, size }: CartLine) => `${productId}:${size}`;

const clampQty = (qty: number) => Math.min(MAX_QTY, Math.max(1, Math.round(qty)));

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      add: (line) =>
        set((state) => {
          const key = lineKey(line);
          const existing = state.lines.find((l) => l.key === key);
          const lines = existing
            ? state.lines.map((l) => (l.key === key ? { ...l, qty: clampQty(l.qty + line.qty) } : l))
            : [...state.lines, { ...line, qty: clampQty(line.qty), key }];
          return { lines, isOpen: true };
        }),
      setQty: (key, qty) =>
        set((state) => ({ lines: state.lines.map((l) => (l.key === key ? { ...l, qty: clampQty(qty) } : l)) })),
      remove: (key) => set((state) => ({ lines: state.lines.filter((l) => l.key !== key) })),
      clear: () => set({ lines: [] }),
      setOpen: (isOpen) => set({ isOpen }),
    }),
    {
      name: "vernu-bag",
      storage: createJSONStorage(() => localStorage),
      partialize: ({ lines }) => ({ lines }),
      // Drop saved lines whose product has since been removed from the catalogue.
      merge: (persisted, current) => ({
        ...current,
        lines: ((persisted as Partial<CartState> | undefined)?.lines ?? []).filter((l) => getProduct(l.productId)),
      }),
    },
  ),
);

const noopSubscribe = () => () => {};

/** False during SSR and hydration, true afterwards — avoids hydration mismatches for persisted state. */
export function useHydrated(): boolean {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

export const bagCount = (lines: readonly BagLine[]) => lines.reduce((n, l) => n + l.qty, 0);

/** Display subtotal. Skips stale lines (e.g. a product removed since it was saved); checkout re-prices on the server. */
export const bagSubtotal = (lines: readonly BagLine[]) =>
  lines.reduce((sum, l) => sum + (getProduct(l.productId)?.price ?? 0) * l.qty, 0);
