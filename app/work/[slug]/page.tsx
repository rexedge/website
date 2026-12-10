import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { CollaborationBadge, NdaBadge, Placeholder, SoonBadge, isPlaceholder } from "@/components/badges";
import { CaseCard, caseMediaName, caseThemes } from "@/components/case-card";
import { ArrowLeft, ArrowRight, Check, ExternalLink, Lock } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { CtaBand } from "@/components/sections";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import type { CaseStudy } from "@/content/types";
import { breadcrumbJsonLd, caseStudyJsonLd } from "@/lib/jsonld";
import { buttonClass, container, eyebrow } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: { type: "article", title: study.title, description: study.summary, url: `/work/${study.slug}` },
  };
}

/** Up to three other case studies, from the same sector first. */
function moreWork(study: CaseStudy) {
  const others = caseStudies.filter((other) => other.slug !== study.slug);
  const sameSector = others.filter((other) => other.categories[0] === study.categories[0]);
  const rest = others.filter((other) => other.categories[0] !== study.categories[0]);
  return [...sameSector, ...rest].slice(0, 3);
}

function Illustration({ study }: { study: CaseStudy }) {
  const [background, dot] = caseThemes[study.categories[0]];
  return (
    <div className="h-[220px] overflow-hidden rounded-card md:h-[400px] md:rounded-panel" style={{ background }}>
      <svg
        aria-hidden="true"
        width="100%"
        height="100%"
        viewBox="0 0 1248 400"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="block"
      >
        <g stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round">
          <path d="M544 200H380M704 200H868M624 160V80M624 240V320M300 200H240V110H220M948 200H1008V290H1028" />
        </g>
        <g stroke="rgba(255,255,255,0.14)" strokeWidth="1">
          <path d="M0 100H1248M0 300H1248M156 0V400M1092 0V400" />
        </g>
        <rect x="544" y="160" width="160" height="80" rx="16" fill="rgba(255,255,255,0.96)" />
        <rect x="568" y="184" width="72" height="10" rx="5" fill="#1E2A78" />
        <rect x="568" y="204" width="112" height="8" rx="4" fill="#2456A6" opacity="0.35" />
        <rect x="568" y="218" width="80" height="8" rx="4" fill="#2456A6" opacity="0.35" />
        <circle cx="684" cy="189" r="7" fill={dot} />
        <rect x="300" y="168" width="80" height="64" rx="12" fill="rgba(255,255,255,0.22)" />
        <rect x="868" y="168" width="80" height="64" rx="12" fill="rgba(255,255,255,0.22)" />
        <rect x="584" y="36" width="80" height="44" rx="12" fill="rgba(255,255,255,0.22)" />
        <rect x="584" y="320" width="80" height="44" rx="12" fill="rgba(255,255,255,0.22)" />
        <rect x="140" y="86" width="80" height="48" rx="12" fill="rgba(255,255,255,0.14)" />
        <rect x="1028" y="266" width="80" height="48" rx="12" fill="rgba(255,255,255,0.14)" />
        <g transform="translate(1040 60)">
          <rect width="88" height="88" rx="12" fill="rgba(255,255,255,0.92)" />
          <rect x="12" y="12" width="24" height="24" rx="4" fill="#1E2A78" />
          <rect x="52" y="12" width="24" height="24" rx="4" fill="#1E2A78" />
          <rect x="12" y="52" width="24" height="24" rx="4" fill="#1E2A78" />
          <rect x="52" y="52" width="10" height="10" rx="2" fill="#2456A6" />
          <rect x="66" y="66" width="10" height="10" rx="2" fill="#2456A6" />
        </g>
        <g transform="translate(120 250)">
          <rect width="132" height="84" rx="14" fill="rgba(255,255,255,0.18)" />
          <rect x="16" y="18" width="56" height="8" rx="4" fill="rgba(255,255,255,0.8)" />
          <rect x="16" y="36" width="96" height="6" rx="3" fill="rgba(255,255,255,0.45)" />
          <rect x="16" y="56" width="40" height="12" rx="6" fill="#E86A7A" />
        </g>
      </svg>
    </div>
  );
}

/** "yifww.org" from "https://www.yifww.org". */
function hostOf(url: string) {
  return new URL(url).host.replace(/^www\./, "");
}

/** The live site in a browser frame, with the phone view in front. Only for projects without an NDA. */
function Showcase({ study, shots }: { study: CaseStudy; shots: NonNullable<CaseStudy["screenshots"]> }) {
  const [background] = caseThemes[study.categories[0]];
  const host = study.url ? hostOf(study.url) : null;
  const subject = shots.caption ? shots.caption.replace(/[,.].*$/, "") : `The ${study.client} website`;

  return (
    <div
      className="relative h-[250px] overflow-hidden rounded-card px-5 pt-6 sm:h-[360px] md:h-[520px] md:rounded-panel md:px-14 md:pt-14"
      style={{ background }}
    >
      <div className="overflow-hidden rounded-t-xl bg-white shadow-[0_24px_64px_rgb(15_21_48/0.35)] sm:mr-[14%] lg:mr-[18%]">
        <div className="flex h-7 items-center gap-1.5 border-b border-line bg-mist px-3 md:h-9 md:gap-2 md:px-4">
          <span className="size-2 rounded-full bg-coral md:size-2.5" />
          <span className="size-2 rounded-full bg-gold md:size-2.5" />
          <span className="size-2 rounded-full bg-line-strong md:size-2.5" />
          {host && (
            <span className="mx-auto hidden rounded-full border border-line bg-white px-3 text-xs leading-5 text-muted sm:block">
              {host}
            </span>
          )}
        </div>
        <Image
          src={shots.desktop}
          alt={`${subject} on a desktop screen`}
          width={1440}
          height={900}
          sizes="(min-width: 1344px) 1000px, (min-width: 640px) 80vw, 90vw"
          preload
          className="block h-auto w-full"
        />
      </div>
      <div className="absolute right-4 -bottom-28 w-[30%] max-w-[230px] rounded-[20px] border-[5px] border-ink bg-ink shadow-[0_24px_64px_rgb(15_21_48/0.45)] sm:-bottom-20 md:right-14 md:-bottom-16 md:rounded-[34px] md:border-8">
        <Image
          src={shots.mobile}
          alt={`${subject} on a phone`}
          width={780}
          height={1688}
          sizes="230px"
          className="block h-auto w-full rounded-[15px] md:rounded-[26px]"
        />
      </div>
    </div>
  );
}

const factLabel = "text-xs leading-5 font-semibold tracking-[0.06em] text-muted uppercase md:text-[13px]";
const sectionTitle = "mb-3 text-[22px] leading-[30px] font-bold md:mb-4 md:text-h3";

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const shots = !study.nda ? study.screenshots : undefined;
  const logo = !study.nda ? study.logo : undefined;
  const facts: { label: string; value: string; href?: string }[] = [
    { label: "Client", value: study.client },
    { label: "Sector", value: study.sector },
    { label: "Year", value: study.year },
  ];
  if (study.role) facts.push({ label: "Our role", value: study.role });
  if (study.url) facts.push({ label: "Website", value: hostOf(study.url), href: study.url });

  return (
    <>
      <JsonLd data={caseStudyJsonLd(study)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: study.title, path: `/work/${study.slug}` },
        ])}
      />

      <article aria-labelledby="case-title">
        <header className={cn(container, "pt-6 pb-8 md:pt-12 md:pb-12")}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-small text-muted">
              <li className="max-md:hidden">
                <Link href="/" className="inline-flex min-h-11 items-center hover:text-royal hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="max-md:hidden">
                /
              </li>
              <li>
                <Link
                  href="/work"
                  className="inline-flex min-h-11 items-center gap-2 font-semibold text-indigo hover:text-royal hover:underline md:font-normal md:text-muted"
                >
                  <ArrowLeft size={18} className="md:hidden" />
                  <span className="md:hidden">All work</span>
                  <span className="max-md:hidden">Work</span>
                </Link>
              </li>
              <li aria-hidden="true" className="max-md:hidden">
                /
              </li>
              <li aria-current="page" className="font-medium text-ink max-md:hidden">
                {study.title}
              </li>
            </ol>
          </nav>

          {(study.nda || study.collaboration) && (
            <div className="mt-4 flex flex-wrap gap-2 md:mt-6">
              {study.nda && <NdaBadge />}
              {study.collaboration && <CollaborationBadge name={study.collaboration} />}
            </div>
          )}

          <div className="mt-4 mb-2 flex items-center gap-3 md:mt-6 md:mb-3 md:gap-4">
            {logo && (
              <span className="flex h-12 shrink-0 items-center rounded-control border border-line bg-white px-2 shadow-card md:h-14 md:px-2.5">
                <Image
                  src={logo.src}
                  alt={`${study.client} logo`}
                  width={logo.width}
                  height={logo.height}
                  sizes="160px"
                  className="h-8 w-auto max-w-32 object-contain md:h-10"
                />
              </span>
            )}
            <p className={cn(eyebrow, "max-md:text-[13px]")}>{study.sector}</p>
          </div>
          <h1 id="case-title" className="max-w-[900px] text-h1-sm font-extrabold md:text-h1">
            {study.title}
          </h1>
          <p className="mt-3 max-w-[900px] text-lead-sm text-body md:mt-5 md:text-lead">{study.summary}</p>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-line py-5 md:mt-10 md:grid-cols-[repeat(auto-fit,minmax(150px,1fr))] md:gap-6 md:py-6">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className={factLabel}>{fact.label}</dt>
                <dd className="mt-1 text-[15px] leading-[22px] font-medium md:text-copy md:leading-6">
                  {fact.href ? (
                    <a
                      href={fact.href}
                      className="inline-flex items-center gap-1.5 font-semibold text-indigo underline decoration-line-strong underline-offset-4 hover:text-royal hover:decoration-royal"
                    >
                      {fact.value}
                      <ExternalLink size={14} />
                    </a>
                  ) : isPlaceholder(fact.value) ? (
                    <Placeholder>{fact.value}</Placeholder>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </header>

        <figure className={cn(container, "pb-10 md:pb-16")}>
          <ViewTransition name={caseMediaName(study.slug)} share="morph" default="none">
            {shots ? <Showcase study={study} shots={shots} /> : <Illustration study={study} />}
          </ViewTransition>
          <figcaption className="mt-3 text-[13px] leading-5 text-muted md:text-small">
            {study.nda
              ? "Abstract illustration. The system itself is covered by an NDA, so we do not show screenshots."
              : shots
                ? (shots.caption ?? "Screenshots of the live site.")
                : "Abstract illustration of the system."}
          </figcaption>
        </figure>

        <div className={cn(container, "flex flex-wrap items-start gap-x-16 gap-y-10 pb-12 md:pb-24")}>
          <div className="flex max-w-[760px] min-w-0 flex-[999_1_560px] flex-col gap-10 md:gap-12">
            {study.challenge && (
              <section aria-labelledby="case-challenge">
                <h2 id="case-challenge" className={sectionTitle}>
                  The challenge
                </h2>
                {isPlaceholder(study.challenge) ? (
                  <Placeholder className="px-4 py-3">{study.challenge}</Placeholder>
                ) : (
                  <p className="text-copy text-body md:text-lg md:leading-[30px]">{study.challenge}</p>
                )}
              </section>
            )}

            <section aria-labelledby="case-built">
              <h2 id="case-built" className={sectionTitle}>
                What we built
              </h2>
              <ul className="rx-ticks flex flex-col gap-3">
                {study.built.map((item) => (
                  <li key={item} className="flex gap-3 text-copy">
                    <Check size={20} className="mt-[3px] shrink-0 text-royal" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            {study.parts && study.parts.length > 0 && (
              <section aria-labelledby="case-parts">
                <h2 id="case-parts" className={sectionTitle}>
                  The products
                </h2>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {study.parts.map((part) => (
                    <li key={part.name} className="flex flex-col gap-2 rounded-card border border-line p-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-h4 font-bold">{part.name}</h3>
                        {part.launchingSoon && <SoonBadge size="sm" />}
                      </div>
                      <p className="text-[15px] leading-6 text-body">{part.description}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {study.outcome && (
              <section aria-labelledby="case-outcome">
                <h2 id="case-outcome" className={sectionTitle}>
                  Outcome
                </h2>
                {isPlaceholder(study.outcome) ? (
                  <p className="rounded-control border border-dashed border-line-strong bg-mist px-5 py-5 font-medium text-muted md:px-6">
                    {study.outcome}
                  </p>
                ) : (
                  <p className="text-copy text-body md:text-lg md:leading-[30px]">{study.outcome}</p>
                )}
              </section>
            )}

            {study.url && (
              <a href={study.url} className={buttonClass("secondary", "self-start")}>
                {study.urlLabel ?? "Visit the live site"}
                <ArrowRight size={18} />
              </a>
            )}
          </div>

          <aside aria-label="Project details" className="flex max-w-[400px] min-w-0 flex-[1_1_320px] flex-col gap-4 md:gap-6">
            <div className="rounded-card border border-line bg-white p-5 md:p-7">
              <h2 className="mb-3 font-sans text-[13px] leading-5 font-semibold tracking-[0.08em] text-muted uppercase md:mb-4 md:text-small">
                Stack
              </h2>
              <ul className="flex flex-wrap gap-2">
                {study.stack.map((tool) => (
                  <li
                    key={tool}
                    className="inline-flex min-h-9 items-center rounded-tag border border-line bg-mist px-3 text-small font-medium text-indigo"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>

            <div className="on-dark flex flex-col gap-3 rounded-card bg-ink p-6 text-white md:p-7">
              {study.nda ? (
                <>
                  <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-icon bg-white/10">
                    <Lock size={20} className="text-gold" />
                  </span>
                  <h2 className="mt-1 text-h4 font-bold">Details on request</h2>
                  <p className="text-[15px] leading-6 text-on-dark">
                    This project was delivered under a signed NDA. We can walk procurement and technical teams through
                    it on a call.
                  </p>
                  <Link href="/contact" className={buttonClass("accent", "mt-2 sm:self-start")}>
                    Request details
                  </Link>
                </>
              ) : (
                <>
                  <h2 className="text-h4 font-bold">Planning something similar?</h2>
                  <p className="text-[15px] leading-6 text-on-dark">
                    Tell us what you need. We reply within one business day.
                  </p>
                  <Link href="/contact" className={buttonClass("accent", "mt-2 sm:self-start")}>
                    Start a project
                  </Link>
                </>
              )}
            </div>
          </aside>
        </div>
      </article>

      <section aria-labelledby="more-work" className="bg-mist">
        <div className={cn(container, "py-12 md:py-24")}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="more-work" className="text-[22px] leading-[30px] font-bold md:text-h2 md:font-extrabold">
              More work
            </h2>
            <Link
              href="/work"
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-indigo hover:text-royal max-md:hidden"
            >
              See all work
              <ArrowRight size={18} />
            </Link>
          </div>
          <ul className="mt-4 grid gap-4 md:mt-10 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {moreWork(study).map((other) => (
              <li key={other.slug}>
                <CaseCard study={other} />
              </li>
            ))}
          </ul>
          <Link href="/work" className={buttonClass("secondary", "mt-4 w-full md:hidden")}>
            See all work
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
