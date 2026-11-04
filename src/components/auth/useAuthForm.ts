"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, startTransition, useActionState, useEffect, useRef, useState } from "react";
import type { ButtonStatus } from "@/components/ui/Button";
import type { AuthState } from "@/lib/actions";
import { type FieldErrors, hasErrors } from "@/lib/validation";

/** How long "Signed in ✓" shows before moving on. */
const REDIRECT_DELAY_MS = 900;

type AuthAction = (prev: AuthState, data: FormData) => Promise<AuthState>;
type Validate = (values: Record<string, string>) => FieldErrors;

/**
 * Shared behaviour for the account forms: validate instantly in the browser, then on the
 * server; show errors under their fields and focus the first one; never clear what was typed
 * (submitting via onSubmit, not `<form action>`, so React doesn't reset the form); then
 * spinner, success, redirect.
 */
export function useAuthForm(action: AuthAction, validate: Validate) {
  const [state, dispatch, isPending] = useActionState(action, { status: "idle" } satisfies AuthState);
  const [clientErrors, setClientErrors] = useState<FieldErrors | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();

  const errors: FieldErrors = clientErrors ?? state.errors ?? {};
  const status: ButtonStatus = isPending ? "loading" : state.status === "success" ? "success" : "idle";

  const focusFirstError = (found: FieldErrors) => {
    const first = Object.keys(found)[0];
    if (first) formRef.current?.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
  };

  // Server-side errors: move focus to the field that needs fixing.
  useEffect(() => {
    if (state.status === "error" && state.errors) focusFirstError(state.errors);
  }, [state]);

  useEffect(() => {
    const next = state.next;
    if (state.status !== "success" || !next) return;
    const timer = setTimeout(() => router.replace(next), REDIRECT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [state, router]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status !== "idle") return; // ignore double-taps and Enter while busy or done
    const data = new FormData(event.currentTarget);
    const found = validate(Object.fromEntries(data) as Record<string, string>);
    if (hasErrors(found)) {
      setClientErrors(found);
      focusFirstError(found);
      return;
    }
    setClientErrors(null);
    startTransition(() => dispatch(data));
  };

  return { state, errors, status, onSubmit, formRef };
}
