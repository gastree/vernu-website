import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import type { ButtonStyle } from "@/components/ui/button-styles";
import { HERO_MEDIA } from "@/lib/hero-video";

export const metadata: Metadata = { title: "Buttons", robots: { index: false } };

/** Every state, forced with `.is-*` classes (hover, pressed, focus) or real props. */
const STATES = [
  { label: "Default", props: {} },
  { label: "Hover", props: { className: "is-hover" } },
  { label: "Pressed", props: { className: "is-active" } },
  { label: "Focus", props: { className: "is-focus" } },
  { label: "Loading", props: { status: "loading" } },
  { label: "Success", props: { status: "success", successLabel: "Added" } },
  { label: "Disabled", props: { disabled: true } },
] as const;

const VARIANTS: { name: string; style: ButtonStyle; icon?: "bag" | "arrow" | "close"; label: string }[] = [
  { name: "Primary", style: { variant: "primary" }, icon: "bag", label: "Add to bag" },
  { name: "Secondary", style: { variant: "secondary" }, label: "View bag" },
  { name: "Icon", style: { variant: "icon" }, icon: "close", label: "" },
  { name: "Chip", style: { variant: "chip" }, label: "UK 9" },
  { name: "Text", style: { variant: "text" }, label: "View all products" },
];

const SURFACES = [
  { name: "On paper", tone: "light", className: "bg-paper text-ink" },
  { name: "On a dark section", tone: "dark", className: "bg-ink text-paper" },
  { name: "Over the hero video", tone: "dark", className: "bg-cover bg-center text-paper" },
] as const;

/** Development-only reference: every button type in every state, on every background. */
export default function ButtonsPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
      <h1 className="font-display text-6xl uppercase sm:text-8xl">Buttons</h1>
      <p className="mt-2 max-w-xl text-smoke">
        One shared style (<code>buttonClass</code> / <code>&lt;Button&gt;</code>). Hover, pressed and focus are forced
        here; use the real buttons to feel the motion.
      </p>

      {SURFACES.map((surface) => (
        <section
          key={surface.name}
          aria-label={surface.name}
          className={`mt-10 rounded-[2rem] p-6 sm:p-10 ${surface.className}`}
          style={
            surface.name === "Over the hero video"
              ? {
                  backgroundImage: `linear-gradient(to top, rgb(11 11 12 / 0.8), rgb(11 11 12 / 0.35) 60%, transparent), url(${HERO_MEDIA.desktop.poster})`,
                }
              : undefined
          }
        >
          <h2 className="font-display text-3xl uppercase">{surface.name}</h2>
          {VARIANTS.map((v) => (
            <div key={v.name} className="mt-8">
              <h3 className="text-sm font-bold tracking-widest uppercase opacity-70">{v.name}</h3>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-6">
                {STATES.map((state) => (
                  <li key={state.label} className="flex flex-col items-start gap-2">
                    <Button
                      {...v.style}
                      tone={surface.tone}
                      icon={v.icon}
                      aria-label={v.label ? undefined : "Close bag"}
                      {...state.props}
                      // Icon-only buttons show just the check on success.
                      {...(v.label ? {} : { successLabel: "" })}
                    >
                      {v.label}
                    </Button>
                    <span className="text-xs opacity-70">{state.label}</span>
                  </li>
                ))}
                {v.name === "Chip" && (
                  <li className="flex flex-col items-start gap-2">
                    <Button {...v.style} tone={surface.tone} aria-pressed>
                      {v.label}
                    </Button>
                    <span className="text-xs opacity-70">Selected</span>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
