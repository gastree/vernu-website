"use client";

import Link from "next/link";
import { ProductPhoto } from "@/components/product/ProductPhoto";
import { buttonClass } from "@/components/ui/button-styles";
import { Icon } from "@/components/ui/icons";
import { formatPrice, MAX_QTY } from "@/lib/pricing";
import { getProduct } from "@/lib/products";
import { type BagLine, useCart } from "@/store/cart";

export function BagLineItem({ line, compact = false }: { line: BagLine; compact?: boolean }) {
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const product = getProduct(line.productId);
  if (!product) return null;

  const isAtMax = line.qty >= MAX_QTY;
  const stepper = buttonClass({ variant: "icon", size: "sm", className: "w-9" });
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
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <div className="flex items-center gap-1.5" role="group" aria-label={`Quantity for ${product.name}`}>
            <button
              type="button"
              onClick={() => (line.qty === 1 ? remove(line.key) : setQty(line.key, line.qty - 1))}
              className={stepper}
              aria-label={line.qty === 1 ? `Remove ${product.name}` : "Decrease quantity"}
            >
              <Icon name="minus" className="h-4 w-4" />
            </button>
            <span className="w-6 text-center text-sm font-semibold tabular-nums" aria-live="polite">
              {line.qty}
            </span>
            <button
              type="button"
              onClick={() => setQty(line.key, line.qty + 1)}
              disabled={isAtMax}
              aria-describedby={isAtMax ? `${line.key}-max` : undefined}
              className={stepper}
              aria-label="Increase quantity"
            >
              <Icon name="plus" className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => remove(line.key)}
            aria-label={`Remove ${product.name}`}
            className={buttonClass({ variant: "text", size: "sm", className: "text-ink/80 hover:text-ink" })}
          >
            Remove
          </button>
        </div>
        {isAtMax && (
          <p id={`${line.key}-max`} className="pt-1 text-xs text-smoke">
            Max {MAX_QTY} of each item per order
          </p>
        )}
      </div>
    </li>
  );
}
