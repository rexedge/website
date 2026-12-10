import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "accent" | "ghost-dark" | "ghost";

const base =
  "inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-control px-7 text-copy font-semibold transition-colors disabled:cursor-not-allowed";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-indigo text-white hover:bg-indigo-hover active:bg-indigo-pressed disabled:bg-line disabled:text-disabled",
  secondary:
    "border border-indigo bg-white px-6 text-indigo hover:bg-mist active:bg-line disabled:border-line disabled:text-disabled",
  accent: "bg-gold text-ink hover:bg-gold-hover active:bg-gold-pressed",
  "ghost-dark": "border border-white/60 px-6 text-white hover:bg-white/10",
  ghost: "min-h-11 px-0 text-indigo hover:text-royal",
};

/** Class names for a button or a link styled as one. */
export function buttonClass(variant: ButtonVariant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

/** The 1344 px content column with the page gutters. */
export const container = "mx-auto w-full max-w-site px-5 md:px-12";

export const eyebrow = "text-small font-semibold uppercase tracking-[0.08em] text-royal";
