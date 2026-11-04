"use client";

import { type ButtonHTMLAttributes, useCallback, useEffect, useRef, useState } from "react";
import { buttonClass, type ButtonStyle } from "./button-styles";
import { Icon, type IconName } from "./icons";

export type ButtonStatus = "idle" | "loading" | "success";

/** How long a success state ("Added ✓") shows before the button returns to normal. */
export const SUCCESS_MS = 2000;

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">, ButtonStyle {
  /** At most one icon, 10px from the label. Arrows point onward, so they follow it; others lead. */
  icon?: IconName;
  status?: ButtonStatus;
  /** Read out while loading, e.g. "Placing order". */
  loadingLabel?: string;
  /** Shown with a check on success, e.g. "Added". */
  successLabel?: string;
}

const LAYER = "col-start-1 row-start-1 inline-flex items-center justify-center gap-2.5";

/**
 * A button with loading and success states. All three faces share one grid cell, so the
 * button keeps its width as the label swaps. While busy it ignores taps but keeps focus.
 */
export function Button({
  variant,
  tone,
  size,
  fullWidth,
  className,
  icon,
  status = "idle",
  loadingLabel = "Working",
  successLabel = "Done",
  type = "button",
  onClick,
  children,
  ...rest
}: ButtonProps) {
  const isBusy = status !== "idle";
  return (
    <button
      type={type}
      {...rest}
      aria-disabled={isBusy || undefined}
      aria-busy={status === "loading" || undefined}
      data-status={status}
      onClick={(event) => {
        if (isBusy) {
          event.preventDefault(); // stops double-taps, including form submits
          return;
        }
        onClick?.(event);
      }}
      className={buttonClass({ variant, tone, size, fullWidth, className })}
    >
      <span className="grid">
        <span className={`${LAYER} ${isBusy ? "invisible" : ""}`}>
          {icon && icon !== "arrow" && <Icon name={icon} />}
          {children}
          {icon === "arrow" && <Icon name="arrow" />}
        </span>
        <span className={`${LAYER} ${status === "loading" ? "" : "invisible"}`}>
          <span className="btn-spinner" aria-hidden />
          <span className="sr-only">{loadingLabel}</span>
        </span>
        <span className={`${LAYER} ${status === "success" ? "" : "invisible"}`}>
          <Icon name="check" />
          {successLabel}
        </span>
      </span>
    </button>
  );
}

/** A success flag that switches itself off after SUCCESS_MS. */
export function useSuccessFlash(): [boolean, () => void] {
  const [isOn, setIsOn] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const flash = useCallback(() => {
    setIsOn(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setIsOn(false), SUCCESS_MS);
  }, []);
  return [isOn, flash];
}
