"use client";

import { type InputHTMLAttributes, type ReactNode, useId, useState } from "react";
import { buttonClass } from "./button-styles";

type Tone = "dark" | "light";

/**
 * Per tone: dark for the sign-in card, light for forms on paper (checkout). The focus ring is
 * lime on dark (14.9:1) and ink on paper (lime on paper is only 1.2:1). It shows on keyboard AND
 * tap focus (`:focus`, not `:focus-visible`), and fades in over 150ms. The transparent outline
 * stays so Windows high-contrast mode still draws a focus indicator.
 */
const TONES = {
  dark: {
    label: "text-card-label",
    input:
      "border-field-rim bg-field text-white placeholder:text-card-hint focus:border-volt focus:ring-volt aria-invalid:border-danger-soft",
    helper: "text-card-hint",
    error: "text-danger-soft",
  },
  light: {
    label: "text-ink",
    input:
      "border-ink/60 bg-white text-ink placeholder:text-smoke focus:border-ink focus:ring-ink aria-invalid:border-danger",
    helper: "text-smoke",
    error: "text-danger",
  },
} as const;

const INPUT_BASE =
  "h-14 w-full rounded-xl border px-4 text-[17px] outline-2 outline-transparent transition-[box-shadow,border-color] duration-150 ease-out focus:ring-2 motion-reduce:transition-none";

interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "className"> {
  label: string;
  name: string;
  tone?: Tone;
  /** Plain-words error, shown under the field. */
  error?: string;
  /** Always-visible help under the field (hidden while an error shows). */
  helper?: string;
  /** Content inside the field's right edge, e.g. a Show button. */
  trailing?: ReactNode;
  inputClassName?: string;
}

/** A labelled input: the label stays above while typing; the placeholder is only a hint. */
export function Field({ label, name, tone = "dark", error, helper, trailing, inputClassName = "", id, ...input }: FieldProps) {
  const autoId = useId();
  const inputId = id ?? `${name}-${autoId}`;
  const messageId = `${inputId}-message`;
  const t = TONES[tone];
  const message = error ?? helper;

  return (
    <div>
      <label htmlFor={inputId} className={`block text-[15px] font-semibold ${t.label}`}>
        {label}
      </label>
      <div className="relative mt-2">
        <input
          id={inputId}
          name={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className={`${INPUT_BASE} ${t.input} ${trailing ? "pr-20" : ""} ${inputClassName}`}
          {...input}
        />
        {trailing}
      </div>
      {message && (
        <p id={messageId} className={`mt-2 text-sm ${error ? `font-semibold ${t.error}` : t.helper}`}>
          {message}
        </p>
      )}
    </div>
  );
}

type PasswordFieldProps = Omit<FieldProps, "type" | "trailing">;

/** Password field with an accessible Show/Hide toggle inside it. */
export function PasswordField({ tone = "dark", ...props }: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <Field
      {...props}
      tone={tone}
      type={isVisible ? "text" : "password"}
      // Stop phones auto-capitalising or "correcting" a password while it's shown.
      autoCapitalize="none"
      autoCorrect="off"
      spellCheck={false}
      trailing={
        <button
          type="button"
          onClick={() => setIsVisible((v) => !v)}
          aria-label={isVisible ? "Hide password" : "Show password"}
          aria-pressed={isVisible}
          className={buttonClass({
            variant: "text",
            size: "sm",
            className: `absolute top-1/2 right-2 -translate-y-1/2 px-3 ${tone === "dark" ? "text-volt" : "text-ink"}`,
          })}
        >
          {isVisible ? "Hide" : "Show"}
        </button>
      }
    />
  );
}

/** Checkbox with a 44px tap target (the whole label is clickable). */
export function Checkbox({ label, tone = "dark", ...input }: { label: string; tone?: Tone } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`inline-flex min-h-11 cursor-pointer items-center gap-3 text-[15px] ${TONES[tone].label}`}>
      <input
        type="checkbox"
        className={`h-5 w-5 shrink-0 cursor-pointer rounded ${tone === "dark" ? "accent-volt focus:outline-volt" : "accent-ink focus:outline-ink"} focus:outline-2 focus:outline-offset-2`}
        {...input}
      />
      {label}
    </label>
  );
}
