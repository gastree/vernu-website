import "server-only";

/**
 * "Continue with Google": OAuth 2.0 authorisation-code flow with PKCE and a `state` check.
 * Off unless GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET are set (see .env.example).
 */
const AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const USERINFO_URL = "https://openidconnect.googleapis.com/v1/userinfo";

export const OAUTH_COOKIE = "vernu_google_oauth";
export const OAUTH_COOKIE_MAX_AGE = 60 * 10; // ten minutes to finish signing in at Google
export const CALLBACK_PATH = "/auth/google/callback";

export function isGoogleEnabled(): boolean {
  return Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
}

const base64url = (bytes: ArrayBuffer | Uint8Array) =>
  Buffer.from(bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes)).toString("base64url");

const randomToken = () => base64url(crypto.getRandomValues(new Uint8Array(32)));

export interface OAuthStart {
  url: string;
  state: string;
  verifier: string;
}

export async function startGoogleAuth(redirectUri: string): Promise<OAuthStart> {
  const state = randomToken();
  const verifier = randomToken();
  const challenge = base64url(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)));
  const params = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID ?? "",
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "openid email profile",
    state,
    code_challenge: challenge,
    code_challenge_method: "S256",
    prompt: "select_account",
  });
  return { url: `${AUTH_URL}?${params}`, state, verifier };
}

export interface GoogleProfile {
  email: string;
  name: string;
}

/** Swaps the one-time code for the person's verified email and name. Throws on any failure. */
export async function finishGoogleAuth(code: string, verifier: string, redirectUri: string): Promise<GoogleProfile> {
  const tokenRes = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      code_verifier: verifier,
      client_id: process.env.GOOGLE_CLIENT_ID ?? "",
      client_secret: process.env.GOOGLE_CLIENT_SECRET ?? "",
      redirect_uri: redirectUri,
      grant_type: "authorization_code",
    }),
  });
  if (!tokenRes.ok) throw new Error(`Google token exchange failed (${tokenRes.status})`);
  const { access_token: accessToken } = (await tokenRes.json()) as { access_token?: unknown };
  if (typeof accessToken !== "string") throw new Error("Google returned no access token");

  const infoRes = await fetch(USERINFO_URL, { headers: { Authorization: `Bearer ${accessToken}` } });
  if (!infoRes.ok) throw new Error(`Google userinfo failed (${infoRes.status})`);
  const info = (await infoRes.json()) as { email?: unknown; email_verified?: unknown; name?: unknown };
  if (typeof info.email !== "string" || info.email_verified !== true) {
    throw new Error("Google account has no verified email");
  }
  return {
    email: info.email.toLowerCase(),
    name: typeof info.name === "string" && info.name.trim() ? info.name.trim() : info.email.split("@")[0],
  };
}
