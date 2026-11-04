import "server-only";
import { sealData, unsealData } from "iron-session";
import { cookies } from "next/headers";

export type SessionUser = { email: string; name: string };
type SessionData = { user?: SessionUser };

const COOKIE_NAME = "vernu_session";
const TTL_SECONDS = 60 * 60 * 24 * 7; // one week

function password(): string {
  const secret = process.env.SESSION_PASSWORD;
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_PASSWORD must be set to at least 32 characters (see .env.example)");
  }
  return secret;
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  const sealed = (await cookies()).get(COOKIE_NAME)?.value;
  if (!sealed) return null;
  try {
    const data = await unsealData<SessionData>(sealed, { password: password(), ttl: TTL_SECONDS });
    return data.user ?? null;
  } catch {
    // Tampered or expired cookie: treat as signed out.
    return null;
  }
}

/**
 * `remember: false` makes it a browser-session cookie: signed out when the browser closes.
 * The sealed data still expires after a week either way.
 */
export async function startSession(user: SessionUser, { remember = true }: { remember?: boolean } = {}): Promise<void> {
  const sealed = await sealData({ user } satisfies SessionData, { password: password(), ttl: TTL_SECONDS });
  (await cookies()).set(COOKIE_NAME, sealed, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    ...(remember ? { maxAge: TTL_SECONDS } : {}),
  });
}

export async function endSession(): Promise<void> {
  (await cookies()).delete(COOKIE_NAME);
}
