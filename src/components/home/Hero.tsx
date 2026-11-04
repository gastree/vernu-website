"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { HeroVideo } from "@/components/home/HeroVideo";
import { buttonClass } from "@/components/ui/button-styles";
import { Icon } from "@/components/ui/icons";
import type { Product } from "@/lib/products";

interface HeroProps {
  product: Product;
}

/**
 * Full-screen hero: the brand film fills the frame edge to edge. The film carries its own
 * tagline and logo, so the heading is visually hidden and only the CTAs sit on top,
 * over a bottom gradient dark enough that their rims keep 3:1 against any frame.
 */
export function Hero({ product }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate h-[calc(100svh-var(--header-h))] min-h-[28rem] overflow-hidden bg-ink text-paper"
    >
      <HeroVideo />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/2 bg-gradient-to-t from-ink/90 via-ink/65 via-45% to-transparent"
      />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-20 sm:px-6 sm:pb-12">
        <h1 id="hero-heading" className="sr-only">
          Vernu. Move louder: trainers and tees built for the street, the track and everything between.
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap gap-3"
        >
          <Link
            href={`/product/${product.slug}`}
            className={buttonClass({ tone: "dark", className: "gap-2.5" })}
          >
            Shop the {product.name}
            <Icon name="arrow" />
          </Link>
          <Link
            href="/shop"
            className={buttonClass({ variant: "secondary", tone: "dark" })}
          >
            View all products
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
