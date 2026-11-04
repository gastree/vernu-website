export type ProductImage = { src: string; alt: string; width: number; height: number };

export type Category = "trainers" | "tshirts";

export type Product = {
  id: string;
  slug: string;
  kind: "shoe" | "apparel";
  category: Category;
  name: string;
  tagline: string;
  description: string;
  /** Price in pence (GBP). */
  price: number;
  sizes: readonly string[];
  badge?: "New" | "Bestseller" | "Limited";
  /** Photos in /public. The first is the card and hero image; the rest form the gallery. */
  images: readonly [ProductImage, ...ProductImage[]];
};

export const SHOE_SIZES = ["5", "6", "7", "8", "9", "10", "11", "12"] as const;
export const APPAREL_SIZES = ["XS", "S", "M", "L", "XL", "XXL"] as const;

export const CATEGORIES: readonly { id: Category; label: string; group: "Footwear" | "Clothing" }[] = [
  { id: "trainers", label: "Trainers", group: "Footwear" },
  { id: "tshirts", label: "T-Shirts", group: "Clothing" },
];

export const PRODUCTS: readonly Product[] = [
  {
    id: "pulse-1-core-black",
    slug: "pulse-1-core-black",
    kind: "shoe",
    category: "trainers",
    name: "Pulse 1",
    tagline: "Core Black",
    description:
      "The original Vernu trainer. A sculpted wave midsole, a breathable textile upper and a tonal raised V on the side. Black on black, made for everything.",
    price: 11000,
    sizes: SHOE_SIZES,
    badge: "Bestseller",
    images: [{ src: "/products/pulse-1-core-black.webp", alt: "Vernu Pulse 1 in Core Black, side view", width: 840, height: 450 }],
  },
  {
    id: "core-tee-black",
    slug: "core-tee-black",
    kind: "apparel",
    category: "tshirts",
    name: "Core Tee",
    tagline: "Black",
    description:
      "Heavyweight cotton with a tonal raised V badge and a speed-line print running down the back. Black on black, subtle up close.",
    price: 3500,
    sizes: APPAREL_SIZES,
    badge: "Bestseller",
    images: [
      { src: "/products/core-tee-black-back.webp", alt: "Model wearing the Vernu Core Tee in black, back view", width: 645, height: 860 },
      { src: "/products/core-tee-black-details.webp", alt: "Close-ups of the raised V badge and back print", width: 1024, height: 1536 },
    ],
  },
  {
    id: "essential-tee-olive",
    slug: "essential-tee-olive",
    kind: "apparel",
    category: "tshirts",
    name: "Essential Tee",
    tagline: "Olive",
    description:
      "Soft, mid-weight cotton in a clean regular fit with a small Vernu wordmark on the chest. The everyday tee, done properly.",
    price: 3000,
    sizes: APPAREL_SIZES,
    badge: "New",
    images: [{ src: "/products/essential-tee-olive.webp", alt: "Model wearing the Vernu Essential Tee in olive", width: 1024, height: 1536 }],
  },
  {
    id: "essential-vneck-olive",
    slug: "essential-vneck-olive",
    kind: "apparel",
    category: "tshirts",
    name: "Essential V-Neck",
    tagline: "Olive",
    description: "The Essential Tee with a ribbed V-neck. Same soft cotton, same small Vernu wordmark, a sharper neckline.",
    price: 3000,
    sizes: APPAREL_SIZES,
    badge: "New",
    images: [{ src: "/products/essential-vneck-olive.webp", alt: "Model wearing the Vernu Essential V-Neck in olive", width: 1024, height: 1536 }],
  },
];

export function getProduct(slugOrId: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slugOrId || p.id === slugOrId);
}

export type SortKey = "featured" | "price-asc" | "price-desc";

export function filterProducts(
  products: readonly Product[],
  { category, sort = "featured" }: { category?: string | null; sort?: string | null },
): Product[] {
  const inCategory = category ? products.filter((p) => p.category === category) : [...products];
  if (sort === "price-asc") return inCategory.toSorted((a, b) => a.price - b.price);
  if (sort === "price-desc") return inCategory.toSorted((a, b) => b.price - a.price);
  return inCategory;
}
