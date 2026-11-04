"use server";

import { redirect } from "next/navigation";
import { CartError, type CartLine, priceCart } from "./pricing";
import { endSession, getCurrentUser, startSession } from "./session";

export type SignInState = { error?: string; email?: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Only allow same-site relative redirects, never `//evil.com`. */
function safeNext(value: FormDataEntryValue | null): string {
  const next = typeof value === "string" ? value : "";
  return next.startsWith("/") && !next.startsWith("//") ? next : "/";
}

function nameFromEmail(email: string): string {
  const local = email.split("@")[0].replace(/[._-]+/g, " ").trim();
  return local ? local.replace(/\b\w/g, (c) => c.toUpperCase()) : "Athlete";
}

// ponytail: demo auth — any valid email + 8-char password signs in, nothing is stored.
// Swap for a real provider (Clerk, Auth.js, Supabase) + user DB before launch.
export async function signIn(_prev: SignInState, formData: FormData): Promise<SignInState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const passwordValue = String(formData.get("password") ?? "");

  if (!EMAIL.test(email)) return { error: "Enter a valid email address.", email };
  if (passwordValue.length < 8) return { error: "Password must be at least 8 characters.", email };

  await startSession({ email, name: nameFromEmail(email) });
  redirect(safeNext(formData.get("next")));
}

export async function signOut(): Promise<void> {
  await endSession();
  redirect("/");
}

export type ShippingAddress = { fullName: string; line1: string; city: string; postcode: string };

export type OrderResult =
  | { ok: true; orderId: string; total: number }
  | { ok: false; error: string };

const UK_POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

export async function placeOrder(lines: CartLine[], address: ShippingAddress): Promise<OrderResult> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: "Please sign in to place your order." };

  const fullName = address.fullName?.trim() ?? "";
  const line1 = address.line1?.trim() ?? "";
  const city = address.city?.trim() ?? "";
  const postcode = address.postcode?.trim() ?? "";
  if (!fullName || !line1 || !city) return { ok: false, error: "Please complete your delivery address." };
  if (!UK_POSTCODE.test(postcode)) return { ok: false, error: "Enter a valid UK postcode." };
  if (!Array.isArray(lines) || lines.length === 0) return { ok: false, error: "Your bag is empty." };

  try {
    // Re-price on the server from the catalogue; client prices are never trusted.
    const { total } = priceCart(lines);
    // ponytail: no payment or order storage yet — plug in Stripe Checkout + a DB here.
    const orderId = `VRN-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    return { ok: true, orderId, total };
  } catch (error: unknown) {
    if (error instanceof CartError) return { ok: false, error: error.message };
    throw error;
  }
}
