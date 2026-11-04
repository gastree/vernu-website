import Image from "next/image";
import type { Product, ProductImage } from "@/lib/products";

type ProductPhotoProps = {
  product: Product;
  image?: ProductImage;
  sizes: string;
  preload?: boolean;
  className?: string;
};

/**
 * Fills its (relatively positioned) parent with a product photo.
 * Shoe shots sit on white, so they're contained and multiplied into the card colour;
 * on-model apparel shots fill the frame.
 */
export function ProductPhoto({ product, image = product.images[0], sizes, preload, className = "" }: ProductPhotoProps) {
  const isShoe = product.kind === "shoe";
  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      preload={preload}
      className={`${isShoe ? "object-contain p-[8%] mix-blend-multiply" : "object-cover object-top"} ${className}`}
    />
  );
}
