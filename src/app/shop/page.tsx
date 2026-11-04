import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductGrid } from "@/components/product/ProductCard";
import { ShopBrowser } from "@/components/shop/ShopBrowser";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop",
  description: "Shop Vernu trainers and T-shirts.",
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
      {/* Filters live in the URL (?cat=&sort=) so they're shareable; the full grid is the static fallback. */}
      <Suspense
        fallback={
          <>
            <h1 className="font-display text-6xl uppercase sm:text-8xl">All gear</h1>
            <div className="mt-24">
              <ProductGrid products={PRODUCTS} />
            </div>
          </>
        }
      >
        <ShopBrowser products={PRODUCTS} />
      </Suspense>
    </div>
  );
}
