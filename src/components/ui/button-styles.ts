/**
 * The one button style. Works on <button>, <Link> and <label>, so links that look like
 * buttons get exactly the same classes. Visual rules live in `.btn` in globals.css.
 */
export type ButtonVariant = "primary" | "secondary" | "icon" | "chip" | "text";

export interface ButtonStyle {
  /** One primary per screen or section; secondary for the rest; text for tertiary. */
  variant?: ButtonVariant;
  /** "dark" when the button sits on an ink section or over the hero video. */
  tone?: "light" | "dark";
  /** md 48px (default), lg 56px for form submits, sm 36px visual (still a 44px hit area). */
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  className?: string;
}

export function buttonClass({
  variant = "primary",
  tone = "light",
  size = "md",
  fullWidth = false,
  className = "",
}: ButtonStyle = {}): string {
  return [
    "btn",
    `btn-${variant}`,
    tone === "dark" && "btn-on-dark",
    size !== "md" && `btn-${size}`,
    fullWidth && "w-full",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}
