import type { Metadata } from "next";
import { Anton, Manrope } from "next/font/google";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { buttonClass } from "@/components/ui/button-styles";
import "./globals.css";

const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Vernu — Trainers & sportswear", template: "%s · Vernu" },
  description:
    "Vernu trainers and T-shirts for people who move loud. Free UK delivery over £75.",
  // Pre-launch: anyone with the link can view the site, but search engines won't list it.
  // Remove this line at launch.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${anton.variable} ${manrope.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <MotionProvider>
          <a
            href="#main"
            className={buttonClass({ className: "sr-only z-[60] focus:not-sr-only focus:fixed focus:top-3 focus:left-3" })}
          >
            Skip to content
          </a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <CartDrawer />
        </MotionProvider>
      </body>
    </html>
  );
}
