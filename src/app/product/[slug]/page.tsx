import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/Reveal";
import { AddToBag } from "@/components/product/AddToBag";
import { ProductCard } from "@/components/product/ProductCard";
import { formatPrice } from "@/lib/pricing";
import { CATEGORIES, getProduct, PRODUCTS } from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return {
    title: `${product.name} ${product.tagline}`,
    description: product.description,
    openGraph: { images: [product.images[0].src] },
  };
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const category = CATEGORIES.find((c) => c.id === product.category);
  const [main, ...gallery] = product.images;
  const isShoe = product.kind === "shoe";
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-sm text-smoke">
        <Link href="/shop" className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-ink">Shop</Link>
        {" / "}
        <Link href={`/shop?cat=${product.category}`} className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-ink">{category?.label}</Link>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-4">
          <div className={`overflow-hidden rounded-[2rem] ${isShoe ? "bg-white p-[6%]" : "bg-mist"}`}>
            <Image
              src={main.src}
              alt={main.alt}
              width={main.width}
              height={main.height}
              preload
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="w-full"
            />
          </div>
          {gallery.map((img) => (
            <Reveal key={img.src}>
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="w-full rounded-[2rem] bg-mist"
              />
            </Reveal>
          ))}
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          {product.badge && <p className="text-sm font-bold text-ember uppercase">{product.badge}</p>}
          <h1 className="mt-1 font-display text-6xl leading-[0.9] uppercase sm:text-7xl">{product.name}</h1>
          <p className="mt-2 text-lg text-smoke">
            {product.tagline} · {category?.label}
          </p>
          <p className="mt-5 text-2xl font-semibold tabular-nums">{formatPrice(product.price)}</p>

          <AddToBag product={product} />
          <ul className="mt-4 space-y-1 text-sm text-smoke">
            <li>✦ Free UK delivery on orders over £75</li>
            <li>✦ Free 30-day returns</li>
          </ul>

          <p className="mt-8 border-t border-ink/10 pt-6 leading-relaxed">{product.description}</p>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="pt-24">
          <Reveal>
            <h2 id="related-heading" className="font-display text-5xl uppercase">You might also like</h2>
          </Reveal>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
            {related.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
