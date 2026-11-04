"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Field, PasswordField } from "@/components/ui/Field";
import { signUp } from "@/lib/actions";
import { safeNext, validateSignUp } from "@/lib/validation";
import { CARD_LINK, GoogleButton, OrDivider } from "./AuthCard";
import { useAuthForm } from "./useAuthForm";

/** Create account. Guests land here after ordering with their email already filled in. */
export function SignUpForm({ googleEnabled }: { googleEnabled: boolean }) {
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const { state, errors, status, onSubmit, formRef } = useAuthForm(signUp, validateSignUp);

  return (
    <>
      <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <input type="hidden" name="next" value={next} />
        <Field
          label="Name"
          name="name"
          autoComplete="name"
          autoCapitalize="words"
          enterKeyHint="next"
          placeholder="Alex Morgan"
          error={errors.name}
          required
        />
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
          defaultValue={state.email ?? params.get("email") ?? undefined}
          error={errors.email}
          required
        />
        <PasswordField
          label="Password"
          name="password"
          autoComplete="new-password"
          enterKeyHint="go"
          placeholder="At least 8 characters"
          error={errors.password}
          required
        />
        <Button
          type="submit"
          tone="dark"
          size="lg"
          fullWidth
          icon="arrow"
          status={status}
          loadingLabel="Creating your account"
          successLabel="Account created"
          className="mt-4"
        >
          Create account
        </Button>
      </form>

      {googleEnabled && (
        <>
          <OrDivider />
          <GoogleButton next={next} />
        </>
      )}

      <p className="mt-8 text-center text-[15px] text-card-muted">
        Already have an account?{" "}
        <Link href={next === "/" ? "/signin" : `/signin?next=${encodeURIComponent(next)}`} className={CARD_LINK}>
          Sign in
        </Link>
      </p>
    </>
  );
}
