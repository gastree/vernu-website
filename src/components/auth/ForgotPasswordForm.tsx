"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { requestPasswordReset } from "@/lib/actions";
import { safeNext, validateEmail } from "@/lib/validation";
import { CARD_LINK } from "./AuthCard";
import { useAuthForm } from "./useAuthForm";

const validate = ({ email }: Record<string, string>) => {
  const error = validateEmail(email);
  return error ? { email: error } : {};
};

export function ForgotPasswordForm() {
  const next = safeNext(useSearchParams().get("next"));
  const { state, errors, status, onSubmit, formRef } = useAuthForm(requestPasswordReset, validate);
  const isSent = state.status === "success";

  return (
    <>
      <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <Field
          label="Email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="send"
          placeholder="you@example.com"
          defaultValue={state.email}
          error={errors.email}
          helper="We'll send a link to choose a new password."
          readOnly={isSent}
          required
        />
        <Button
          type="submit"
          tone="dark"
          size="lg"
          fullWidth
          icon="arrow"
          status={status}
          loadingLabel="Sending"
          successLabel="Link sent"
          className="mt-4"
        >
          Send reset link
        </Button>
      </form>

      <p role="status" className="mt-8 text-[15px] text-card-muted empty:hidden">
        {isSent && (
          <>
            If there&apos;s a Vernu account for <b className="text-card-label">{state.email}</b>, a reset link is on its
            way. Demo store: no email is actually sent.
          </>
        )}
      </p>

      <p className="mt-8 text-center text-[15px] text-card-muted">
        Remembered it?{" "}
        <Link href={next === "/" ? "/signin" : `/signin?next=${encodeURIComponent(next)}`} className={CARD_LINK}>
          Back to sign in
        </Link>
      </p>
    </>
  );
}
