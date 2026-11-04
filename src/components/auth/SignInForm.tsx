"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { signIn, type SignInState } from "@/lib/actions";

const INPUT =
  "mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-4 py-3 outline-none transition-colors focus:border-ink focus-visible:outline-none";

export function SignInForm() {
  const next = useSearchParams().get("next") ?? "/";
  const [state, action, pending] = useActionState<SignInState, FormData>(signIn, {});

  return (
    <form action={action} className="mt-8 space-y-4" noValidate>
      <input type="hidden" name="next" value={next} />
      <label className="block text-sm font-semibold">
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state.email}
          className={INPUT}
          aria-invalid={Boolean(state.error)}
          aria-describedby={state.error ? "signin-error" : undefined}
        />
      </label>
      <label className="block text-sm font-semibold">
        Password
        <input name="password" type="password" autoComplete="current-password" required minLength={8} className={INPUT} />
      </label>
      {state.error && (
        <p id="signin-error" role="alert" className="text-sm font-semibold text-danger">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-ink py-4 font-bold text-paper transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Continue"}
      </button>
      <p className="rounded-xl bg-mist p-3 text-xs text-smoke">
        Demo store: any email and a password of 8+ characters will sign you in. No account data is stored.
      </p>
      <p className="text-center text-sm">
        <Link href="/shop" className="font-semibold underline-offset-4 hover:underline">
          Keep browsing without signing in
        </Link>
      </p>
    </form>
  );
}
