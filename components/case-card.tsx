import Image from "next/image";
import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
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
  "slug" | "title" | "summary" | "categories" | "year" | "nda" | "collaboration" | "logo" | "screenshots"
>;

/** The name that lets a card's picture grow into the case study's own when it opens. */
export const caseMediaName = (slug: string) => `case-media-${slug}`;

/** The outer modules of the card diagram, and how far each moves towards the core on hover. */
const satellites = [
  { x: 8, y: 44, width: 32, height: 24, dx: 6, dy: 0 },
  { x: 136, y: 44, width: 32, height: 24, dx: -6, dy: 0 },
  { x: 72, y: 0, width: 32, height: 20, dx: 0, dy: 6 },
  { x: 72, y: 92, width: 32, height: 20, dx: 0, dy: -6 },
];

/**
 * A case study card. Projects with screenshots show the live site in a browser frame;
 * NDA projects, and any without screenshots, show the abstract diagram.
 */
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
  const screenshot = !study.nda && study.screenshots;

  return (
    <Link
      href={`/work/${study.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white shadow-card transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-raised",
        className,
      )}
    >
      <ViewTransition name={caseMediaName(study.slug)} share="morph" default="none">
        <div aria-hidden="true" className="relative h-[200px] shrink-0 overflow-hidden" style={{ background }}>
          {screenshot ? (
            <div className="absolute inset-x-6 top-6 overflow-hidden rounded-t-[10px] bg-white shadow-[0_16px_40px_rgb(15_21_48/0.32)] transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:-translate-y-2 group-hover:scale-[1.02]">
              <div className="flex h-5 items-center gap-1 bg-mist px-2.5">
                <span className="size-1.5 rounded-full bg-coral" />
                <span className="size-1.5 rounded-full bg-gold" />
                <span className="size-1.5 rounded-full bg-line-strong" />
              </div>
              <Image
                src={screenshot.desktop}
                alt=""
                width={1440}
                height={900}
                sizes="(min-width: 1024px) 380px, (min-width: 768px) 46vw, 92vw"
                className="block h-auto w-full"
              />
            </div>
          ) : (
            <div className="flex h-full items-center justify-center">
              <svg width="176" height="112" viewBox="0 0 176 112" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="2">
                <path d="M88 56H40M88 56h48M88 56V20M88 56v36" />
                <rect x="64" y="40" width="48" height="32" rx="8" fill="rgba(255,255,255,0.95)" stroke="none" />
                {satellites.map(({ dx, dy, ...box }) => (
                  <rect
                    key={`${box.x}-${box.y}`}
                    {...box}
                    rx="6"
                    fill="rgba(255,255,255,0.22)"
                    className="rx-sat"
                    style={{ "--dx": `${dx}px`, "--dy": `${dy}px` } as CSSProperties}
                  />
                ))}
                <circle cx="88" cy="56" r="6" fill={dot} stroke="none" />
              </svg>
            </div>
          )}
        </div>
      </ViewTransition>
      <div className="flex grow flex-col gap-3 p-6">
        {hasBadges && (
          <div className="flex flex-wrap gap-2">
            {study.nda && <NdaBadge size="sm" />}
            {study.collaboration && <CollaborationBadge name={study.collaboration} size="sm" />}
          </div>
        )}
        <div className="flex items-center gap-3">
          {!study.nda && study.logo && (
            <span className="flex h-9 shrink-0 items-center rounded-tag border border-line bg-white px-1.5">
              <Image
                src={study.logo.src}
                alt=""
                width={study.logo.width}
                height={study.logo.height}
                sizes="96px"
                className="h-6 w-auto max-w-20 object-contain"
              />
            </span>
          )}
          <p className="text-[13px] leading-5 font-semibold tracking-[0.04em] text-royal uppercase">
            {study.categories[0]} · {study.year}
          </p>
        </div>
        <Heading className="text-card font-bold tracking-[-0.01em] text-ink">{study.title}</Heading>
        <p className="grow text-copy leading-6 text-body">{study.summary}</p>
        <span className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-indigo">
          Read case study
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
