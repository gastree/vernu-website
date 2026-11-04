import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { CALLBACK_PATH, isGoogleEnabled, OAUTH_COOKIE, OAUTH_COOKIE_MAX_AGE, startGoogleAuth } from "@/lib/google-oauth";
import { safeNext } from "@/lib/validation";

/** Sends the visitor to Google, remembering (in a short-lived cookie) how to verify the reply. */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const next = safeNext(url.searchParams.get("next"));
  if (!isGoogleEnabled()) return NextResponse.redirect(new URL(`/signin?error=google&next=${encodeURIComponent(next)}`, url));

  const { url: googleUrl, state, verifier } = await startGoogleAuth(new URL(CALLBACK_PATH, url).toString());
  (await cookies()).set(OAUTH_COOKIE, JSON.stringify({ state, verifier, next }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax", // must survive the top-level redirect back from Google
    path: "/auth/google",
    maxAge: OAUTH_COOKIE_MAX_AGE,
  });
  return NextResponse.redirect(googleUrl);
}
