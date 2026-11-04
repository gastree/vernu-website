"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Checkbox, Field, PasswordField } from "@/components/ui/Field";
import { signIn } from "@/lib/actions";
import { safeNext, validateSignIn } from "@/lib/validation";
import { CARD_LINK, GoogleButton, OrDivider } from "./AuthCard";
import { useAuthForm } from "./useAuthForm";

/** Where "Continue as guest" goes: straight on to checkout, or back to browsing. */
function guestHref(next: string): string {
  if (next.startsWith("/checkout")) return "/checkout";
  return next === "/" ? "/shop" : next;
}

export function SignInForm({ googleEnabled }: { googleEnabled: boolean }) {
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const googleFailed = params.get("error") === "google";
  const { state, errors, status, onSubmit, formRef } = useAuthForm(signIn, validateSignIn);
  const withNext = (path: string) => (next === "/" ? path : `${path}?next=${encodeURIComponent(next)}`);

  return (
    <>
      {googleFailed && (
        <p role="alert" className="mb-8 rounded-xl border border-danger-soft/40 p-4 text-[15px] text-danger-soft">
          Google sign-in didn&apos;t work. Try again, or sign in with your email.
        </p>
      )}

      <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <input type="hidden" name="next" value={next} />
        <Field
          label="Email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="next"
          placeholder="you@example.com"
          defaultValue={state.email}
          error={errors.email}
          required
        />
        <PasswordField
          label="Password"
          name="password"
          autoComplete="current-password"
          enterKeyHint="go"
          placeholder="At least 8 characters"
          error={errors.password}
          required
        />
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <Checkbox name="remember" label="Remember me" defaultChecked />
          <Link href={withNext("/forgot-password")} className={CARD_LINK}>
            Forgot password?
          </Link>
        </div>
        <Button
          type="submit"
          tone="dark"
          size="lg"
          fullWidth
          icon="arrow"
          status={status}
          loadingLabel="Signing in"
          successLabel="Signed in"
          className="mt-4"
        >
          Sign in
        </Button>
      </form>

      {googleEnabled && (
        <>
          <OrDivider />
          <GoogleButton next={next} />
        </>
      )}

      <div className="mt-8 flex flex-col items-center gap-2 text-[15px] text-card-muted">
        <p>
          New here?{" "}
          <Link href={withNext("/signup")} className={CARD_LINK}>
            Create account
          </Link>
        </p>
        <p>
          No account needed:{" "}
          <Link href={guestHref(next)} className={CARD_LINK}>
            Continue as guest
          </Link>
        </p>
      </div>
    </>
  );
}
