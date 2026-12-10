import { cn } from "@/lib/utils";

/**
 * The large gradient shape in the bird's colours (hero direction B).
 * Decorative only. `id` must be unique on the page because it names the SVG gradients.
 */
export function BirdShape({
  id,
  className,
  withTail = true,
}: {
  id: string;
  className?: string;
  withTail?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 760 760"
      className={cn("pointer-events-none absolute select-none", className)}
    >
      <defs>
        <linearGradient id={`${id}-wing`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#2456A6" />
          <stop offset="1" stopColor="#6A4C9C" />
        </linearGradient>
        <linearGradient id={`${id}-neck`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#E86A7A" />
          <stop offset="1" stopColor="#F6C26B" />
        </linearGradient>
        <linearGradient id={`${id}-tail`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1E2A78" />
          <stop offset="1" stopColor="#2456A6" />
        </linearGradient>
      </defs>
      <path d="M 80 640 C 200 380 420 160 740 60 C 660 300 480 520 200 720 Z" fill={`url(#${id}-wing)`} />
      <path d="M 340 720 C 430 560 560 450 740 400 C 710 540 600 660 430 750 Z" fill={`url(#${id}-neck)`} />
      {withTail && (
        <path
          d="M 40 760 C 120 660 220 610 360 600 C 300 680 200 740 80 780 Z"
          fill={`url(#${id}-tail)`}
          opacity="0.9"
        />
      )}
    </svg>
  );
}
