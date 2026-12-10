"use client";

import Link from "next/link";
import { useState } from "react";
import { CaseCard, type CaseCardData } from "@/components/case-card";
import { Check, Filter } from "@/components/icons";
import type { Category } from "@/content/types";
import { buttonClass } from "@/lib/styles";
import { cn } from "@/lib/utils";

const filters: ("All" | Category)[] = ["All", "Government", "Fintech", "Energy", "SEO & Web", "Associations"];

/** Filter chips and the case study grid on /work. Filtering happens in the browser. */
export function WorkBrowser({ studies }: { studies: CaseCardData[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = filter === "All" ? studies : studies.filter((study) => study.categories.includes(filter));

  const count =
    filter === "All"
      ? `Showing all ${visible.length} case studies`
      : `Showing ${visible.length} of ${studies.length} case studies · ${filter}`;

  return (
    <div>
      <div
        role="group"
        aria-label="Filter by sector"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
      >
        {filters.map((label) => {
          const selected = label === filter;
          return (
            <button
              key={label}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(label)}
              className={cn(
                "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-[15px] font-semibold whitespace-nowrap transition-colors md:px-[18px]",
                selected
                  ? "border-indigo bg-indigo text-white"
                  : "border-line-strong bg-white text-indigo hover:border-indigo hover:bg-mist",
              )}
            >
              {selected && <Check size={16} />}
              {label}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-3 text-small font-medium text-muted md:mt-4">
        {count}
      </p>

      {visible.length > 0 ? (
        <ul className="mt-5 grid gap-4 md:mt-8 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {visible.map((study) => (
            <li key={study.slug}>
              <CaseCard study={study} headingLevel="h2" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-5 flex flex-col items-center gap-4 rounded-panel border border-dashed border-line-strong bg-mist px-5 py-12 text-center md:mt-8 md:px-6 md:py-20">
          <span
            aria-hidden="true"
            className="flex size-14 items-center justify-center rounded-full border border-line bg-white text-royal md:size-16"
          >
            <Filter size={28} />
          </span>
          <h2 className="text-h4 font-bold md:text-h3">No case studies in {filter} yet</h2>
          <p className="max-w-[480px] text-copy text-body">
            We have not published work in this sector yet. Show all work to see everything else, or tell us about
            your project.
          </p>
          <div className="mt-2 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <button type="button" onClick={() => setFilter("All")} className={buttonClass("primary")}>
              Show all work
            </button>
            <Link href="/contact" className={buttonClass("secondary")}>
              Start a project
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
