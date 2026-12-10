import type { Metadata } from "next";
import Link from "next/link";
import { CaseCard } from "@/components/case-card";
import { ArrowRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { CtaBand, SectionHeading } from "@/components/sections";
import { SystemsMap } from "@/components/systems-map";
import { SectorIcon, ServiceIcon } from "@/components/topic-icons";
import { Wing } from "@/components/wing";
import { featuredCaseStudies } from "@/content/case-studies";
import { services } from "@/content/services";
import { home, seo, site } from "@/content/site";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/jsonld";
import { buttonClass, container } from "@/lib/styles";
import { cn } from "@/lib/utils";

const { title, description } = seo.pages.home;

/** The words in the hero headline that get the coral-to-gold line. */
const MARKED = "collect, pay and enforce";

function Headline({ text }: { text: string }) {
  const start = text.indexOf(MARKED);
  if (start === -1) return text;
  return (
    <>
      {text.slice(0, start)}
      <span className="rx-mark">{MARKED}</span>
      {text.slice(start + MARKED.length)}
    </>
  );
}

export const metadata: Metadata = {
  title: { absolute: `${site.legalName}: ${title}` },
  description,
  alternates: { canonical: "/" },
  openGraph: { title: `${site.legalName}: ${title}`, description, url: "/" },
};

export default function HomePage() {
  const { hero, sections } = home;

  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }])} />

      {/* Hero, direction B */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
        <div className={cn(container, "relative pt-10 md:pt-20 xl:pb-24")}>
          <div aria-hidden="true" className="absolute top-1/2 right-5 hidden w-[min(42vw,600px)] -translate-y-1/2 md:right-12 xl:block">
            <Wing orbit className="rx-lift block h-auto w-full" />
          </div>
          <div className="relative max-w-[700px]">
            <p className="mb-4 flex items-center gap-2.5 text-[13px] leading-5 font-semibold tracking-[0.08em] text-royal uppercase md:mb-5 md:text-small">
              <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-gold" />
              Software engineering · {site.location.city}, {site.location.country}
            </p>
            <h1 id="hero-title" className="text-display-sm font-extrabold md:text-display">
              <Headline text={hero.headline} />
            </h1>
            <p className="mt-5 max-w-[560px] text-lead-sm text-body md:mt-7 md:text-lead">{hero.supporting}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4 md:mt-10">
              <Link href={hero.primaryCta.href} className={buttonClass("primary")}>
                {hero.primaryCta.label}
              </Link>
              <Link href={hero.secondaryCta.href} className={buttonClass("secondary")}>
                {hero.secondaryCta.label}
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          <div aria-hidden="true" className="-mt-2 flex justify-end md:-mt-24 xl:hidden">
            <Wing className="h-auto w-[220px] md:w-[340px]" />
          </div>
        </div>
      </section>

      {/* Credibility strip */}
      <section aria-label="At a glance" className="border-y border-line bg-mist">
        <ul className={cn(container, "grid grid-cols-2 gap-x-5 gap-y-4 py-6 lg:flex lg:gap-0 lg:py-7")}>
          {home.credibility.map((item, index) => (
            <li
              key={item}
              className={cn(
                "font-display text-lg leading-[26px] font-bold text-indigo lg:flex-1 lg:px-6 lg:py-1 lg:text-h4",
                index === 0 ? "lg:pl-0" : "lg:border-l lg:border-line-strong",
              )}
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Services */}
      <section aria-labelledby="home-services" className="bg-white">
        <div className={cn(container, "py-14 md:py-24")}>
          <SectionHeading id="home-services" {...sections.services} />
          <ul className="mt-6 grid gap-3 md:mt-12 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services#${service.slug}`}
                  className="group flex h-full gap-4 rounded-card border border-line bg-white p-5 shadow-card transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-raised md:flex-col md:gap-3 md:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="relative isolate flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-icon bg-mist text-royal transition-colors duration-300 group-hover:text-white before:absolute before:inset-0 before:-z-10 before:scale-0 before:rounded-full before:bg-indigo before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:before:scale-150 md:size-12 md:rounded-control"
                  >
                    <ServiceIcon slug={service.slug} />
                  </span>
                  <div className="flex min-w-0 grow flex-col gap-1 md:gap-3">
                    <h3 className="text-lg leading-[26px] font-bold md:mt-2 md:text-card">{service.title}</h3>
                    <span className="grow text-[15px] leading-[22px] text-body md:text-copy md:leading-6">
                      {service.summary}
                    </span>
                    <span className="hidden min-h-11 items-center gap-2 text-[15px] font-semibold text-indigo md:inline-flex">
                      Learn more
                      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured work */}
      <section aria-labelledby="home-work" className="bg-mist">
        <div className={cn(container, "py-14 md:py-24")}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="home-work" {...sections.work} />
            <Link href="/work" className={buttonClass("secondary", "hidden md:inline-flex")}>
              See all work
              <ArrowRight size={18} />
            </Link>
          </div>
          <ul className="mt-6 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {featuredCaseStudies.map((study) => (
              <li key={study.slug}>
                <CaseCard study={study} />
              </li>
            ))}
          </ul>
          <Link href="/work" className={buttonClass("secondary", "mt-6 w-full md:hidden")}>
            See all work
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* How we work */}
      <section aria-labelledby="home-process" className="bg-white">
        <div className={cn(container, "py-14 md:py-24")}>
          <SectionHeading id="home-process" {...sections.process} />
          <ol className="mt-6 grid gap-5 md:mt-12 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {home.process.map((step, index) => (
              <li
                key={step.title}
                className="rx-step relative flex gap-4 overflow-hidden md:flex-col md:gap-2 md:rounded-card md:border md:border-line md:p-7"
              >
                <span
                  aria-hidden="true"
                  className="rx-step-bar absolute inset-x-0 top-0 hidden h-1 origin-left bg-linear-to-r from-coral to-gold md:block"
                />
                <span className="rx-step-badge flex size-9 shrink-0 items-center justify-center rounded-full bg-indigo font-display text-small font-bold text-white md:mb-2 md:size-12 md:text-copy">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-1 md:gap-2">
                  <h3 className="text-lg leading-[26px] font-bold md:text-h4">{step.title}</h3>
                  <span className="text-[15px] leading-[22px] text-body md:text-copy">{step.description}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Sectors */}
      <section aria-labelledby="home-sectors" className="bg-mist">
        <div className={cn(container, "flex flex-wrap items-center gap-16 py-14 md:py-24")}>
          <div className="min-w-0 flex-[1_1_560px]">
            <SectionHeading id="home-sectors" {...sections.sectors} />
            <ul className="mt-6 grid gap-2 sm:grid-cols-2 sm:gap-4 md:mt-10">
              {home.sectors.map((sector, index) => (
                <li
                  key={sector}
                  className="flex min-h-14 items-center gap-3.5 rounded-control border border-line bg-white px-4 py-3 text-copy leading-6 font-semibold md:min-h-[72px] md:px-5"
                >
                  <SectorIcon index={index} className="shrink-0 text-royal" />
                  {sector}
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden flex-[0_1_560px] justify-center md:flex">
            <SystemsMap />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
