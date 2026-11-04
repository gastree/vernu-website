import { describe, expect, it } from "vitest";
import { hasErrors, safeNext, validateCheckout, validateSignIn, validateSignUp } from "./validation";

describe("validateSignIn", () => {
  it("accepts a valid email and an 8+ character password", () => {
    expect(validateSignIn({ email: "you@example.com", password: "12345678" })).toEqual({});
  });

  it("puts each problem on its own field", () => {
    const errors = validateSignIn({ email: "you@", password: "short" });
    expect(errors.email).toMatch(/email/);
    expect(errors.password).toMatch(/8 characters/);
  });
});

describe("validateSignUp", () => {
  it("requires a name", () => {
    expect(validateSignUp({ name: "  ", email: "a@b.co", password: "12345678" })).toHaveProperty("name");
  });
});

describe("validateCheckout", () => {
  const address = { fullName: "Ada Lovelace", line1: "1 Example St", city: "London", postcode: "sw1a 2aa" };

  it("asks guests for an email but not signed-in customers", () => {
    expect(validateCheckout(address, { isGuest: true })).toHaveProperty("email");
    expect(hasErrors(validateCheckout(address, { isGuest: false }))).toBe(false);
  });

  it("flags a bad postcode on the postcode field", () => {
    expect(validateCheckout({ ...address, postcode: "NOTVALID" }, { isGuest: false })).toEqual({
      postcode: expect.stringMatching(/postcode/),
    });
  });
});

describe("safeNext", () => {
  it("keeps same-site paths and rejects anything that could leave the site", () => {
    expect(safeNext("/checkout")).toBe("/checkout");
    for (const bad of ["//evil.com", "/\\evil.com", "https://evil.com", "", null, 42]) {
      expect(safeNext(bad)).toBe("/");
    }
  });
});
