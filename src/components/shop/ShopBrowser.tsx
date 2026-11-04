"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/product/ProductCard";
import { CATEGORIES, filterProducts, type Product, type SortKey } from "@/lib/products";

const SORTS: { id: SortKey; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
];

export function ShopBrowser({ products }: { products: readonly Product[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const cat = params.get("cat");
  const sort = params.get("sort") ?? "featured";
  const active = CATEGORIES.find((c) => c.id === cat);
  const shown = filterProducts(products, { category: active?.id, sort });

  const hrefWith = (next: Record<string, string | null>) => {
    const q = new URLSearchParams(params);
    Object.entries(next).forEach(([k, v]) => (v ? q.set(k, v) : q.delete(k)));
    const s = q.toString();
    return s ? `${pathname}?${s}` : pathname;
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-sm font-semibold text-smoke">{active?.group ?? "Everything"}</p>
          <h1 className="font-display text-6xl uppercase sm:text-8xl">{active?.label ?? "All gear"}</h1>
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold">
          Sort
          <select
            value={sort}
            onChange={(e) => router.replace(hrefWith({ sort: e.target.value === "featured" ? null : e.target.value }), { scroll: false })}
            className="rounded-full border border-ink/20 bg-paper px-4 py-2 font-semibold"
          >
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <nav aria-label="Categories" className="no-scrollbar -mx-4 mt-8 overflow-x-auto px-4">
        <ul className="flex w-max gap-2">
          {[{ id: null, label: "All" }, ...CATEGORIES].map((c) => {
            const isActive = (c.id ?? null) === (active?.id ?? null);
            return (
              <li key={c.label}>
                <Link
                  href={hrefWith({ cat: c.id })}
                  scroll={false}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative block rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                    isActive ? "text-paper" : "bg-mist hover:bg-[#d9d7cf]"
                  }`}
                >
                  {isActive && (
                    <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                  )}
                  <span className="relative">{c.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <p className="mt-6 text-sm text-smoke" aria-live="polite">
        {shown.length} {shown.length === 1 ? "product" : "products"}
      </p>

      <motion.ul layout className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProductCard product={p} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
