"use client";

import Link from "next/link";
import { ProductPhoto } from "@/components/product/ProductPhoto";
import { formatPrice, MAX_QTY } from "@/lib/pricing";
import { getProduct } from "@/lib/products";
import { type BagLine, useCart } from "@/store/cart";

export function BagLineItem({ line, compact = false }: { line: BagLine; compact?: boolean }) {
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const product = getProduct(line.productId);
  if (!product) return null;

  const sizeLabel = product.kind === "shoe" ? `UK ${line.size}` : line.size;

  return (
    <li className="flex gap-4 py-4">
      <Link
        href={`/product/${product.slug}`}
        className={`relative shrink-0 overflow-hidden rounded-2xl bg-mist ${compact ? "h-20 w-20" : "h-28 w-28"}`}
      >
        <ProductPhoto product={product} sizes="112px" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-semibold">{product.name}</p>
            <p className="text-sm text-smoke">
              {product.tagline} · {sizeLabel}
            </p>
          </div>
          <p className="font-semibold tabular-nums">{formatPrice(product.price * line.qty)}</p>
        </div>
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-center rounded-full border border-ink/15" role="group" aria-label={`Quantity for ${product.name}`}>
            <button
              type="button"
              onClick={() => (line.qty === 1 ? remove(line.key) : setQty(line.key, line.qty - 1))}
              className="h-8 w-8 rounded-full text-lg leading-none hover:bg-mist"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-6 text-center text-sm font-semibold tabular-nums" aria-live="polite">
              {line.qty}
            </span>
            <button
              type="button"
              onClick={() => setQty(line.key, line.qty + 1)}
              disabled={line.qty >= MAX_QTY}
              className="h-8 w-8 rounded-full text-lg leading-none hover:bg-mist disabled:opacity-30"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <button type="button" onClick={() => remove(line.key)} className="text-sm text-smoke underline-offset-4 hover:text-ink hover:underline">
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
