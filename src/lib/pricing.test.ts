import { describe, expect, it } from "vitest";
import { CartError, FREE_SHIPPING_FROM, priceCart, SHIPPING_PENCE } from "./pricing";
import { filterProducts, PRODUCTS } from "./products";

describe("priceCart", () => {
  it("charges shipping under the free threshold and none above it", () => {
    const small = priceCart([{ productId: "core-tee-black", size: "M", qty: 1 }]);
    expect(small.subtotal).toBe(3500);
    expect(small.shipping).toBe(SHIPPING_PENCE);
    expect(small.total).toBe(3500 + SHIPPING_PENCE);

    const big = priceCart([{ productId: "pulse-1-core-black", size: "9", qty: 1 }]);
    expect(big.subtotal).toBeGreaterThanOrEqual(FREE_SHIPPING_FROM);
    expect(big.shipping).toBe(0);
  });

  it("empty cart costs nothing", () => {
    expect(priceCart([]).total).toBe(0);
  });

  it("rejects unknown products, bad sizes and bad quantities", () => {
    expect(() => priceCart([{ productId: "nope", size: "9", qty: 1 }])).toThrow(CartError);
    expect(() => priceCart([{ productId: "core-tee-black", size: "9", qty: 1 }])).toThrow(CartError);
    expect(() => priceCart([{ productId: "core-tee-black", size: "M", qty: 0 }])).toThrow(CartError);
    expect(() => priceCart([{ productId: "core-tee-black", size: "M", qty: 1.5 }])).toThrow(CartError);
    expect(() => priceCart([{ productId: "core-tee-black", size: "M", qty: 11 }])).toThrow(CartError);
  });

});

describe("filterProducts", () => {
  it("filters by category and sorts by price", () => {
    const tees = filterProducts(PRODUCTS, { category: "tshirts", sort: "price-asc" });
    expect(tees.length).toBeGreaterThan(0);
    expect(tees.every((p) => p.category === "tshirts")).toBe(true);
    expect(tees.map((p) => p.price)).toEqual([...tees.map((p) => p.price)].sort((a, b) => a - b));
  });

});
