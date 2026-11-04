import Link from "next/link";
import { CATEGORIES } from "@/lib/products";
import { Logo } from "./Header";

export function Footer() {
  return (
    <footer className="grain mt-24 bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo onDark />
          <p className="mt-4 max-w-sm text-sm text-paper/60">
            Trainers and sportswear for people who move loud. Designed in London, worn everywhere.
          </p>
        </div>
        <nav aria-label="Shop">
          <h2 className="font-display text-lg uppercase">Shop</h2>
          <ul className="mt-1 text-sm text-paper/70">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link href={`/shop?cat=${c.id}`} className="inline-flex min-h-11 items-center hover:text-volt">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Help">
          <h2 className="font-display text-lg uppercase">Vernu</h2>
          <ul className="mt-1 text-sm text-paper/70">
            <li><Link href="/signin" className="inline-flex min-h-11 items-center hover:text-volt">Your account</Link></li>
            <li><Link href="/cart" className="inline-flex min-h-11 items-center hover:text-volt">Your bag</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-paper/10">
        <p className="mx-auto max-w-7xl px-4 py-6 text-xs text-paper/40 sm:px-6">
          © Vernu. Free UK delivery over £75 · 30-day returns.
        </p>
      </div>
    </footer>
  );
}
