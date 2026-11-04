/**
 * Form rules shared by the browser (instant inline errors) and the server (the real check).
 * Messages are plain words, shown under the field they're about.
 */
export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const UK_POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
export const MIN_PASSWORD = 8;

export type FieldErrors<K extends string = string> = Partial<Record<K, string>>;

const MESSAGES = {
  email: "Enter your email, like you@example.com",
  password: `Your password needs at least ${MIN_PASSWORD} characters`,
  name: "Enter your name",
  fullName: "Enter the name for the delivery",
  line1: "Enter the first line of your address",
  city: "Enter your town or city",
  postcode: "Enter a UK postcode, like SW1A 1AA",
} as const;

const isBlank = (value: string | undefined) => !value?.trim();

export function validateEmail(email: string | undefined): string | undefined {
  return EMAIL.test(email?.trim() ?? "") ? undefined : MESSAGES.email;
}

export function validatePassword(password: string | undefined): string | undefined {
  return (password ?? "").length >= MIN_PASSWORD ? undefined : MESSAGES.password;
}

/** Drops empty entries, so `{}` means valid. */
function compact<K extends string>(errors: Record<K, string | undefined>): FieldErrors<K> {
  return Object.fromEntries(Object.entries(errors).filter(([, v]) => v)) as FieldErrors<K>;
}

export function validateSignIn(v: { email?: string; password?: string }) {
  return compact({ email: validateEmail(v.email), password: validatePassword(v.password) });
}

export function validateSignUp(v: { name?: string; email?: string; password?: string }) {
  return compact({
    name: isBlank(v.name) ? MESSAGES.name : undefined,
    email: validateEmail(v.email),
    password: validatePassword(v.password),
  });
}

export interface AddressInput {
  fullName?: string;
  line1?: string;
  city?: string;
  postcode?: string;
}

/** `email` is only checked for guests (signed-in customers already have one). */
export function validateCheckout(v: AddressInput & { email?: string }, { isGuest }: { isGuest: boolean }) {
  return compact({
    email: isGuest ? validateEmail(v.email) : undefined,
    fullName: isBlank(v.fullName) ? MESSAGES.fullName : undefined,
    line1: isBlank(v.line1) ? MESSAGES.line1 : undefined,
    city: isBlank(v.city) ? MESSAGES.city : undefined,
    postcode: UK_POSTCODE.test(v.postcode?.trim() ?? "") ? undefined : MESSAGES.postcode,
  });
}

export const hasErrors = (errors: FieldErrors) => Object.keys(errors).length > 0;

/** Only allow same-site relative redirects, never `//evil.com` or `/\evil.com`. */
export function safeNext(value: unknown): string {
  const next = typeof value === "string" ? value : "";
  return next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\") ? next : "/";
}
