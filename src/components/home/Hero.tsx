"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import type { PointerEvent } from "react";
import type { Product } from "@/lib/products";

const WORDS = ["Move", "Louder."];

/** Dark hero with the lead trainer on a white stage that tilts toward the pointer. */
export function Hero({ product }: { product: Product }) {
  const reduceMotion = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 });
  const image = product.images[0];

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <section aria-labelledby="hero-heading" className="grain relative overflow-hidden bg-ink text-paper">
      <div
        aria-hidden
        className="absolute top-1/2 right-[-10%] h-[70vmin] w-[70vmin] -translate-y-1/2 rounded-full bg-volt/25 blur-[120px]"
      />
      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.05fr]">
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-paper/20 px-3 py-1 text-xs font-semibold tracking-widest uppercase"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-volt" /> {product.name} · {product.tagline}
          </motion.p>
          <h1 id="hero-heading" className="font-display text-[clamp(4.5rem,13vw,11rem)] leading-[0.85] uppercase">
            {WORDS.map((word, i) => (
              <span key={word} className="block overflow-hidden">
                <motion.span
                  className={`block ${i === 1 ? "text-volt" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 max-w-md text-lg text-paper/70"
          >
            Trainers and tees built for the street, the track and everything between.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Link
              href={`/product/${product.slug}`}
              className="rounded-full bg-volt px-7 py-4 font-bold text-ink transition-transform hover:scale-105 active:scale-95"
            >
              Shop the {product.name}
            </Link>
            <Link
              href="/shop"
              className="rounded-full border border-paper/30 px-7 py-4 font-bold transition-colors hover:border-volt hover:text-volt"
            >
              View all →
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          style={{ perspective: 1200 }}
        >
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative rounded-[2.5rem] bg-white p-[7%] shadow-[0_40px_120px_-30px_rgba(215,255,58,0.35)]"
          >
            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              style={{ translateZ: 60 }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                preload
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="w-full"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
