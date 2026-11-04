import type { ReactNode } from "react";
import { buttonClass } from "@/components/ui/button-styles";

/** Lime text link for the dark card: links are the only other place the accent appears. */
export const CARD_LINK = buttonClass({ variant: "text", size: "sm", className: "text-volt" });

interface AuthCardProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

/**
 * The dark account card on the paper page: hairline edge, surface lit from above, a soft
 * shadow falling downward. Spacing is on the 8pt grid (32px top padding, 32px to the form).
 */
export function AuthCard({ title, subtitle, children }: AuthCardProps) {
  return (
    <div className="mx-auto w-full max-w-[28rem] px-4 pt-8 sm:pt-16">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-card-top to-card-bottom px-6 pt-8 pb-8 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_24px_60px_rgb(11_11_12/0.28)] sm:px-8">
        <h1 className="text-[40px] leading-[1.1] font-extrabold tracking-tight">{title}</h1>
        <p className="mt-2 text-[22px] leading-snug text-card-muted">{subtitle}</p>
        <div className="mt-8">{children}</div>
      </div>
    </div>
  );
}

/** "or" between email sign-in and Google. */
export function OrDivider() {
  return (
    <div className="my-8 flex items-center gap-4 text-sm text-card-hint" role="separator" aria-label="or">
      <span aria-hidden className="h-px flex-1 bg-white/10" />
      <span aria-hidden>or</span>
      <span aria-hidden className="h-px flex-1 bg-white/10" />
    </div>
  );
}

/** Secondary button: Google sign-in. A plain <a>, because the route handler redirects to Google. */
export function GoogleButton({ next }: { next: string }) {
  return (
    <a
      href={`/auth/google?next=${encodeURIComponent(next)}`}
      className={buttonClass({ variant: "secondary", tone: "dark", size: "lg", fullWidth: true, className: "gap-2.5" })}
    >
      <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
        <path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-8z" />
        <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.8c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.9A11 11 0 0 0 12 23z" />
        <path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7H2.1a11 11 0 0 0 0 10z" />
        <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7l3.7 2.9C6.7 7.3 9.1 5.4 12 5.4z" />
      </svg>
      Continue with Google
    </a>
  );
}
