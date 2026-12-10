import { cn } from "@/lib/utils";
import { LinkIcon, Lock } from "@/components/icons";

type Size = "sm" | "md";

const sizes: Record<Size, string> = {
  sm: "px-2.5 py-1 text-xs leading-[18px]",
  md: "px-3.5 py-1.5 text-small",
};

export function NdaBadge({ size = "md" }: { size?: Size }) {
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full bg-ink font-semibold text-white", sizes[size])}>
      <Lock size={size === "sm" ? 12 : 14} />
      Delivered under NDA · details on request
    </span>
  );
}

export function CollaborationBadge({ name, size = "md" }: { name: string; size?: Size }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-line-strong bg-mist font-semibold text-indigo",
        sizes[size],
        size === "sm" ? "py-[3px]" : "py-[5px]",
      )}
    >
      {size === "md" && <LinkIcon size={14} />}
      {size === "sm" ? `With ${name}` : `In collaboration with ${name}`}
    </span>
  );
}

export function SoonBadge({ size = "md" }: { size?: Size }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-gold bg-soon-tint font-semibold text-soon",
        sizes[size],
        size === "sm" ? "py-[3px]" : "py-[5px]",
      )}
    >
      <span aria-hidden="true" className="size-2 rounded-full bg-gold-pressed" />
      Launching soon
    </span>
  );
}

/** A visible "[... to confirm]" placeholder, kept until the content file is filled in. */
export function isPlaceholder(text: string) {
  return /^\[.*\]$/.test(text.trim());
}

export function Placeholder({ children, className }: { children: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block rounded-tag border border-dashed border-line-strong bg-mist px-2 font-medium text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
