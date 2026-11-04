import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { Reveal } from "@/components/motion/Reveal";
import { buttonClass } from "@/components/ui/button-styles";
import { Icon } from "@/components/ui/icons";
import { ProductCard } from "@/components/product/ProductCard";
import { Explore3D } from "@/components/three-d/Explore3D";
import { getProduct, type Product, PRODUCTS } from "@/lib/products";

// Promotions only; service info (returns, delivery) sits next to Add to bag and in the bag itself.
const MARQUEE = ["Free UK delivery over £75", "New drops every Friday", "Made to move"];

/** Feature at most this many products in the rail; "View all" covers the rest. */
const RAIL_LIMIT = 6;

const trainer = getProduct("pulse-1-core-black") as Product;
const blackTee = getProduct("core-tee-black") as Product;
const oliveTee = getProduct("essential-tee-olive") as Product;
const details = blackTee.images[1] ?? blackTee.images[0];

export default function HomePage() {
  return (
    <>
      <Hero product={trainer} />

      <div className="overflow-hidden border-y border-ink bg-volt py-3" aria-hidden>
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0">
              {[...MARQUEE, ...MARQUEE].map((item, i) => (
                <li key={i} className="flex items-center font-display text-xl tracking-wide uppercase">
                  <span className="px-6">{item}</span>
                  <span>✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <Explore3D />

      {/* Bento: shop by category */}
      <section aria-labelledby="cats-heading" className="mx-auto max-w-7xl px-4 pt-24 sm:px-6">
        <Reveal>
          <h2 id="cats-heading" className="font-display text-5xl uppercase sm:text-7xl">
            Pick your lane
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-5">
          <Reveal className="md:col-span-3">
            <Link
              href="/shop?cat=trainers"
              className="group relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden rounded-[2rem] bg-white p-8"
            >
              <span className="relative z-10 font-display text-6xl uppercase">Trainers</span>
              <Image
                src={trainer.images[0].src}
                alt=""
                width={trainer.images[0].width}
                height={trainer.images[0].height}
                sizes="(min-width: 768px) 55vw, 100vw"
                className="mx-auto w-[88%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-3 group-hover:-rotate-3"
              />
              <span className={buttonClass({ variant: "secondary", className: "self-start group-hover:border-ink" })}>
                Shop trainers
              </span>
            </Link>
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-2">
            <Link
              href="/shop?cat=tshirts"
              className="group relative flex h-full min-h-[420px] items-end overflow-hidden rounded-[2rem] bg-mist p-8"
            >
              <Image
                src={oliveTee.images[0].src}
                alt=""
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/70 to-transparent" />
              <span className="relative font-display text-6xl text-paper uppercase">T-Shirts</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Product rail */}
      <section aria-labelledby="new-heading" className="pt-24">
        <div className="mx-auto flex max-w-7xl items-end justify-between px-4 sm:px-6">
          <Reveal>
            <h2 id="new-heading" className="font-display text-5xl uppercase sm:text-7xl">
              Just dropped
            </h2>
          </Reveal>
          <Link href="/shop" className={buttonClass({ variant: "text", className: "mb-1 shrink-0" })}>
            View all products
          </Link>
        </div>
        <ul className="peek-rail no-scrollbar mt-10 flex snap-x snap-mandatory overflow-x-auto pb-4">
          {PRODUCTS.slice(0, RAIL_LIMIT).map((p) => (
            <li key={p.id} className="snap-start">
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>

      {/* Editorial: Core Tee details */}
      <section aria-labelledby="details-heading" className="mx-auto max-w-7xl px-4 pt-24 sm:px-6">
        <Reveal>
          <div className="grain grid items-center gap-8 overflow-hidden rounded-[2.5rem] bg-ink text-paper md:grid-cols-2">
            <div className="p-8 sm:p-14">
              <p className="text-sm font-bold tracking-widest text-volt uppercase">{blackTee.name}</p>
              <h2 id="details-heading" className="mt-3 font-display text-6xl leading-[0.9] uppercase sm:text-8xl">
                Details
                <br />
                that speak.
              </h2>
              <p className="mt-5 max-w-sm text-paper/70">{blackTee.description}</p>
              <Link
                href={`/product/${blackTee.slug}`}
                className={buttonClass({ tone: "dark", className: "mt-8 gap-2.5" })}
              >
                Shop the {blackTee.name}
                <Icon name="arrow" />
              </Link>
            </div>
            <div className="relative aspect-[2/3] md:aspect-auto md:h-full md:min-h-[560px]">
              <Image src={details.src} alt={details.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
