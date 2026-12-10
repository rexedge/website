import Link from "next/link";
import { CollaborationBadge, NdaBadge } from "@/components/badges";
import { ArrowRight } from "@/components/icons";
import type { CaseStudy, Category } from "@/content/types";
import { cn } from "@/lib/utils";

/** Card colours by sector: [background gradient, accent dot]. */
export const caseThemes: Record<Category, [string, string]> = {
  Government: ["linear-gradient(135deg, #1E2A78 0%, #2456A6 100%)", "#F6C26B"],
  Fintech: ["linear-gradient(135deg, #6A4C9C 0%, #2456A6 100%)", "#F6C26B"],
  Energy: ["linear-gradient(135deg, #E86A7A 0%, #F6C26B 100%)", "#1E2A78"],
  "SEO & Web": ["linear-gradient(135deg, #2456A6 0%, #6A4C9C 100%)", "#E86A7A"],
  Associations: ["linear-gradient(135deg, #6A4C9C 0%, #E86A7A 100%)", "#1E2A78"],
};

export type CaseCardData = Pick<
  CaseStudy,
  "slug" | "title" | "summary" | "categories" | "year" | "nda" | "collaboration"
>;

/** A case study card. Every card uses an abstract illustration, never a screenshot. */
export function CaseCard({
  study,
  headingLevel = "h3",
  className,
}: {
  study: CaseCardData;
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const [background, dot] = caseThemes[study.categories[0]];
  const Heading = headingLevel;
  const hasBadges = study.nda || study.collaboration;

  return (
    <Link
      href={`/work/${study.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white shadow-card transition-[border-color,box-shadow] hover:border-line-strong hover:shadow-raised",
        className,
      )}
    >
      <div aria-hidden="true" className="flex h-[200px] shrink-0 items-center justify-center" style={{ background }}>
        <svg width="176" height="112" viewBox="0 0 176 112" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="2">
          <path d="M88 56H40M88 56h48M88 56V20M88 56v36" />
          <rect x="64" y="40" width="48" height="32" rx="8" fill="rgba(255,255,255,0.95)" stroke="none" />
          <rect x="8" y="44" width="32" height="24" rx="6" fill="rgba(255,255,255,0.22)" />
          <rect x="136" y="44" width="32" height="24" rx="6" fill="rgba(255,255,255,0.22)" />
          <rect x="72" y="0" width="32" height="20" rx="6" fill="rgba(255,255,255,0.22)" />
          <rect x="72" y="92" width="32" height="20" rx="6" fill="rgba(255,255,255,0.22)" />
          <circle cx="88" cy="56" r="6" fill={dot} stroke="none" />
        </svg>
      </div>
      <div className="flex grow flex-col gap-3 p-6">
        {hasBadges && (
          <div className="flex flex-wrap gap-2">
            {study.nda && <NdaBadge size="sm" />}
            {study.collaboration && <CollaborationBadge name={study.collaboration} size="sm" />}
          </div>
        )}
        <p className="text-[13px] leading-5 font-semibold tracking-[0.04em] text-royal uppercase">
          {study.categories[0]} · {study.year}
        </p>
        <Heading className="text-card font-bold tracking-[-0.01em] text-ink">{study.title}</Heading>
        <p className="grow text-copy leading-6 text-body">{study.summary}</p>
        <span className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-indigo">
          Read case study
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
