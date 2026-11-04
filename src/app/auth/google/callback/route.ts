import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { CALLBACK_PATH, finishGoogleAuth, OAUTH_COOKIE } from "@/lib/google-oauth";
import { startSession } from "@/lib/session";
import { safeNext } from "@/lib/validation";

type Pending = { state: string; verifier: string; next: string };

function readPending(raw: string | undefined): Pending | null {
  try {
    const value: unknown = JSON.parse(raw ?? "");
    if (!value || typeof value !== "object") return null;
    const { state, verifier, next } = value as Record<string, unknown>;
    return typeof state === "string" && typeof verifier === "string" ? { state, verifier, next: safeNext(next) } : null;
  } catch {
    return null;
  }
}

/** Google sends the visitor back here. Verify `state`, exchange the code, start a session. */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const jar = await cookies();
  const pending = readPending(jar.get(OAUTH_COOKIE)?.value);
  jar.delete({ name: OAUTH_COOKIE, path: "/auth/google" }); // single use, whatever happens next

  const failed = (next = "/") => NextResponse.redirect(new URL(`/signin?error=google&next=${encodeURIComponent(next)}`, url));
  const code = url.searchParams.get("code");
  if (!pending || !code || url.searchParams.get("state") !== pending.state) return failed(pending?.next);

  try {
    const profile = await finishGoogleAuth(code, pending.verifier, new URL(CALLBACK_PATH, url).toString());
    await startSession(profile);
    return NextResponse.redirect(new URL(pending.next, url));
  } catch (error: unknown) {
    console.error("[google-oauth] sign-in failed", error);
    return failed(pending.next);
  }
}
