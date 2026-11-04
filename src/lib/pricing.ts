import { getProduct, type Product } from "./products";

export type CartLine = {
  productId: string;
  size: string;
  qty: number;
};

export type PricedLine = CartLine & { product: Product; lineTotal: number };

export type PricedCart = {
  lines: PricedLine[];
  subtotal: number;
  shipping: number;
  total: number;
};

export const MAX_QTY = 10;
export const SHIPPING_PENCE = 495;
export const FREE_SHIPPING_FROM = 7500;

/** Delivery charge for a bag subtotal (pence): free over the threshold, nothing for an empty bag. */
export const shippingFor = (subtotal: number) =>
  subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_PENCE;

export const formatPrice = (pence: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(pence / 100);

export class CartError extends Error {}

function validateLine(line: CartLine): PricedLine {
  const product = getProduct(line.productId);
  if (!product) throw new CartError(`Unknown product: ${line.productId}`);
  if (!product.sizes.includes(line.size)) throw new CartError(`Size ${line.size} isn't available for ${product.name}`);
  if (!Number.isInteger(line.qty) || line.qty < 1 || line.qty > MAX_QTY) {
    throw new CartError(`Quantity must be between 1 and ${MAX_QTY}`);
  }
  return { ...line, product, lineTotal: product.price * line.qty };
}

/** Prices a cart from the catalogue. Never trusts prices sent by the client. */
export function priceCart(cartLines: readonly CartLine[]): PricedCart {
  const lines = cartLines.map(validateLine);
  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
  const shipping = shippingFor(subtotal);
  return { lines, subtotal, shipping, total: subtotal + shipping };
}
