import Link from "next/link";
import { formatPrice } from "@/lib/pricing";
import { CATEGORIES, type Product } from "@/lib/products";
import { ProductPhoto } from "./ProductPhoto";

export const BADGE_STYLE: Record<NonNullable<Product["badge"]>, string> = {
  New: "bg-volt text-ink",
  Bestseller: "bg-ink text-paper",
  Limited: "bg-ember text-ink",
};

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const category = CATEGORIES.find((c) => c.id === product.category)?.label;
  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-mist transition-colors duration-500 group-hover:bg-[#dcdad3]">
        {product.badge && (
          <span className={`absolute top-4 left-4 z-10 rounded-full px-3 py-1 text-xs font-bold uppercase ${BADGE_STYLE[product.badge]}`}>
            {product.badge}
          </span>
        )}
        <ProductPhoto
          product={product}
          preload={priority}
          sizes="(min-width: 1280px) 22rem, (min-width: 1024px) 33vw, 50vw"
          className={`transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            product.kind === "shoe" ? "group-hover:-translate-y-2 group-hover:-rotate-6 group-hover:scale-105" : "group-hover:scale-105"
          }`}
        />
      </div>
      <div className="mt-3 flex items-start justify-between gap-3 px-1">
        <div>
          <h3 className="font-semibold">{product.name}</h3>
          <p className="text-sm text-smoke">
            {product.tagline} · {category}
          </p>
        </div>
        <p className="font-semibold tabular-nums">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}

export function ProductGrid({ products }: { products: readonly Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((p) => (
        <li key={p.id}>
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
