"use server";

import { redirect } from "next/navigation";
import { CartError, type CartLine, priceCart } from "./pricing";
import { endSession, getCurrentUser, startSession } from "./session";
import {
  type AddressInput,
  type FieldErrors,
  hasErrors,
  safeNext,
  validateCheckout,
  validateEmail,
  validateSignIn,
  validateSignUp,
} from "./validation";

/** Shared result for the sign-in, sign-up and forgot-password forms. */
export type AuthState = {
  status: "idle" | "error" | "success";
  errors?: FieldErrors;
  /** Where to go after the success state has shown. */
  next?: string;
  /** Echoed back so the form keeps what was typed. */
  email?: string;
};

const field = (formData: FormData, name: string) => String(formData.get(name) ?? "").trim();

function nameFromEmail(email: string): string {
  const local = email.split("@")[0].replace(/[._-]+/g, " ").trim();
  return local ? local.replace(/\b\w/g, (c) => c.toUpperCase()) : "Athlete";
}

// ponytail: demo auth: any valid email + 8-character password signs in and nothing is stored.
// Swap for a real provider (Clerk, Auth.js, Supabase) + user DB before launch.
export async function signIn(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = field(formData, "email").toLowerCase();
  const errors = validateSignIn({ email, password: String(formData.get("password") ?? "") });
  if (hasErrors(errors)) return { status: "error", errors, email };

  await startSession({ email, name: nameFromEmail(email) }, { remember: formData.get("remember") === "on" });
  return { status: "success", next: safeNext(formData.get("next")) };
}

export async function signUp(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const name = field(formData, "name");
  const email = field(formData, "email").toLowerCase();
  const errors = validateSignUp({ name, email, password: String(formData.get("password") ?? "") });
  if (hasErrors(errors)) return { status: "error", errors, email };

  await startSession({ email, name });
  return { status: "success", next: safeNext(formData.get("next")) };
}

// ponytail: demo store has no email service, so nothing is sent. Wire to Resend/Postmark with
// a signed, single-use, short-lived token when real accounts exist.
export async function requestPasswordReset(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = field(formData, "email").toLowerCase();
  const error = validateEmail(email);
  if (error) return { status: "error", errors: { email: error }, email };
  return { status: "success", email };
}

export async function signOut(): Promise<void> {
  await endSession();
  redirect("/");
}

export type ShippingAddress = { fullName: string; line1: string; city: string; postcode: string };

export type OrderResult =
  | { ok: true; orderId: string; total: number; email: string; name: string; isGuest: boolean }
  | { ok: false; errors?: FieldErrors; error?: string };

/** Signed-in customers order as themselves; guests give an email for the confirmation. */
export async function placeOrder(lines: CartLine[], address: AddressInput, guestEmail?: string): Promise<OrderResult> {
  const user = await getCurrentUser();
  const isGuest = !user;
  const email = (user?.email ?? guestEmail ?? "").trim().toLowerCase();

  const errors = validateCheckout({ ...address, email }, { isGuest });
  if (hasErrors(errors)) return { ok: false, errors };
  if (!Array.isArray(lines) || lines.length === 0) return { ok: false, error: "Your bag is empty." };

  try {
    // Re-price on the server from the catalogue; client prices are never trusted.
    const { total } = priceCart(lines);
    // ponytail: no payment or order storage yet. Plug in Stripe Checkout + a DB here.
    const orderId = `VRN-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    const name = user?.name ?? address.fullName?.trim() ?? "";
    return { ok: true, orderId, total, email, name, isGuest };
  } catch (error: unknown) {
    if (error instanceof CartError) return { ok: false, error: error.message };
    throw error;
  }
}
