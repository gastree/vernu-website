import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { CartButton } from "@/components/cart/CartButton";
import { UserMenu } from "./UserMenu";

const NAV = [
  { href: "/shop", label: "New & Featured" },
  { href: "/shop?cat=trainers", label: "Trainers" },
  { href: "/shop?cat=tshirts", label: "T-Shirts" },
];

/** The Vernu logo: V mark + wordmark. `onDark` uses the light-ink version for dark backgrounds. */
export function Logo({ onDark = false }: { onDark?: boolean }) {
  const v = onDark ? "-light" : "";
  return (
    <Link href="/" className="group flex items-center gap-2" aria-label="Vernu home">
      <Image
        src={`/brand/mark${v}.png`}
        alt=""
        width={704}
        height={548}
        className="h-7 w-auto transition-transform duration-500 group-hover:-rotate-12"
      />
      <Image src={`/brand/wordmark${v}.png`} alt="Vernu" width={1114} height={262} className="h-5 w-auto" />
    </Link>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Suspense fallback={<div className="h-9 w-20" aria-hidden />}>
            <UserMenu />
          </Suspense>
          <CartButton />
        </div>
      </div>
      <nav aria-label="Main (mobile)" className="no-scrollbar overflow-x-auto border-t border-ink/10 md:hidden">
        <ul className="flex w-max gap-1 px-3 py-2">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="block rounded-full bg-mist px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
