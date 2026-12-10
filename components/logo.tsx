import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** The bird mark (used as supplied, never redrawn) with the two-line wordmark. */
export function Logo({
  size = 48,
  tile = false,
  eager = false,
  className,
}: {
  size?: number;
  /** Puts the mark on a white tile, for coloured backgrounds. */
  tile?: boolean;
  eager?: boolean;
  className?: string;
}) {
  const mark = (
    <Image
      src="/brand/rexedge-mark.jpg"
      alt=""
      width={tile ? size - 8 : size}
      height={tile ? size - 8 : size}
      loading={eager ? "eager" : "lazy"}
      className="object-contain"
    />
  );

  return (
    <Link
      href="/"
      aria-label="Rexedge Christus Technologies, home"
      className={cn("inline-flex items-center gap-3 rounded-tag", className)}
    >
      {tile ? (
        <span
          className="flex items-center justify-center rounded-control bg-white"
          style={{ width: size, height: size }}
        >
          {mark}
        </span>
      ) : (
        mark
      )}
      <span className="flex flex-col">
        <span className="font-display text-[22px] leading-6 font-extrabold text-indigo max-md:text-[19px] max-md:leading-[22px]">
          Rexedge
        </span>
        <span className="text-[11px] leading-4 tracking-[0.08em] text-muted uppercase max-md:text-[10px] max-md:leading-[14px]">
          Christus Technologies
        </span>
      </span>
    </Link>
  );
}
