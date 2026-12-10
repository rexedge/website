import Link from "next/link";
import type { ReactNode } from "react";
import { WhatsApp } from "@/components/icons";
import { Wing } from "@/components/wing";
import { home, site } from "@/content/site";
import { buttonClass, container, eyebrow as eyebrowClass } from "@/lib/styles";
import { cn } from "@/lib/utils";

/** The top of every inner page: eyebrow, the page's only H1, a lead line, and the wing rising from the corner. */
export function PageIntro({
  id,
  label,
  title,
  lead,
  children,
  bordered = true,
}: {
  id: string;
  label: string;
  title: string;
  lead: string;
  children?: ReactNode;
  bordered?: boolean;
}) {
  return (
    <section
      aria-labelledby={`${id}-title`}
      className={cn("relative overflow-hidden bg-white", bordered && "border-b border-line")}
    >
      <Wing className="absolute -right-5 -bottom-[92px] size-[400px] -scale-x-100 max-xl:hidden 2xl:right-[max(0px,calc(50vw-42rem))]" />
      <div className={cn(container, "relative pt-10 pb-8 md:pt-20 md:pb-16")}>
        <div className="max-w-[760px]">
          <p className={cn(eyebrowClass, "mb-3 max-md:text-[13px]")}>{label}</p>
          <h1 id={`${id}-title`} className="text-h1-sm font-extrabold md:text-h1">
            {title}
          </h1>
          <p className="mt-3 text-lead-sm text-body md:mt-5 md:text-lead">{lead}</p>
          {children}
        </div>
      </div>
    </section>
  );
}

/** Eyebrow, H2 and lead at the top of a section. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  className,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-[720px]", className)}>
      <p className={cn(eyebrowClass, "mb-2 max-md:text-[13px] md:mb-3")}>{eyebrow}</p>
      <h2 id={id} className="text-h2-sm font-extrabold md:text-h2">
        {title}
      </h2>
      {lead && <p className="mt-3 text-copy text-body md:mt-4 md:text-lead">{lead}</p>}
    </div>
  );
}

/** The dark band that closes most pages, with the single gold call to action. */
export function CtaBand() {
  const { headline, supporting, cta } = home.ctaBand;
  return (
    <section aria-labelledby="cta-title" className="on-dark relative overflow-hidden bg-indigo text-white">
      <Wing
        tone="dark"
        motion="scroll"
        className="absolute -right-[30px] -bottom-[70px] size-[500px] -scale-x-100 max-lg:hidden 2xl:right-[max(0px,calc(50vw-42rem))]"
      />
      <div className={cn(container, "relative py-14 md:py-24")}>
        <div className="max-w-[640px]">
          <h2 id="cta-title" className="text-h2-sm font-extrabold text-white md:text-h2">
            {headline}
          </h2>
          <p className="mt-3 text-lead-sm text-on-dark md:mt-4 md:text-lead">{supporting}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4 md:mt-10">
            <Link href={cta.href} className={buttonClass("accent")}>
              {cta.label}
            </Link>
            <a href={site.contact.whatsapp} className={buttonClass("ghost-dark")}>
              <WhatsApp size={18} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
