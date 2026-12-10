import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { CtaBand, PageIntro, SectionHeading } from "@/components/sections";
import { about, seo, site } from "@/content/site";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { container, eyebrow } from "@/lib/styles";
import { cn } from "@/lib/utils";

const { title, description } = seo.pages.about;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about" },
};

/** Dot and label colours for the milestones, oldest first. The last one is filled. */
const milestoneColours = [
  { dot: "border-violet bg-white", label: "text-violet" },
  { dot: "border-royal bg-white", label: "text-royal" },
  { dot: "border-indigo bg-indigo", label: "text-indigo" },
];

export default function AboutPage() {
  const registration = [
    { label: "Legal name", value: site.legalName },
    { label: "CAC Business Name No.", value: site.registration.cac },
    { label: "Registered", value: site.registration.registeredLabel },
    { label: "TIN", value: site.registration.tin },
    { label: "Location", value: `${site.location.city}, ${site.location.country}` },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <PageIntro id="about" label={about.eyebrow} title={about.title} lead={about.lead} />

      <section aria-labelledby="about-story" className="bg-white">
        <div className={cn(container, "flex flex-wrap gap-x-24 gap-y-12 py-14 md:py-24")}>
          <div className="max-w-[680px] min-w-0 flex-[1_1_560px]">
            <h2 id="about-story" className="mb-6 text-h2-sm font-extrabold md:text-h2">
              Our story
            </h2>
            {about.story.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-copy text-body first-of-type:mt-0 md:text-lg md:leading-[30px]">
                {paragraph}
              </p>
            ))}
            <Link
              href="/team"
              className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-indigo hover:text-royal"
            >
              Meet the team
              <ArrowRight size={18} />
            </Link>
          </div>

          <ol aria-label="Milestones" className="flex min-w-[280px] flex-[0_1_440px] flex-col gap-8 border-l-2 border-line">
            {about.milestones.map((milestone, index) => {
              const colours = milestoneColours[Math.min(index, milestoneColours.length - 1)];
              return (
                <li key={milestone.label} className="relative pl-8">
                  <span
                    aria-hidden="true"
                    className={cn("absolute top-1.5 -left-[9px] size-4 rounded-full border-[3px]", colours.dot)}
                  />
                  <p className={cn("text-small font-semibold tracking-[0.06em] uppercase", colours.label)}>
                    {milestone.label}
                  </p>
                  <p className="mt-1 font-display text-h4 font-bold">{milestone.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section aria-labelledby="about-mission" className="bg-mist">
        <div className={cn(container, "py-14 md:py-24")}>
          <h2 id="about-mission" className={cn(eyebrow, "mb-4 font-sans")}>
            Mission
          </h2>
          <p className="max-w-[960px] border-l-4 border-coral pl-5 font-display text-2xl leading-9 font-bold tracking-[-0.01em] md:pl-7 md:text-[32px] md:leading-[44px]">
            {about.mission}
          </p>
        </div>
      </section>

      <section aria-labelledby="about-values" className="bg-white">
        <div className={cn(container, "py-14 md:py-24")}>
          <SectionHeading id="about-values" eyebrow="Values" title="How we work with clients" />
          <ul className="mt-8 grid gap-4 md:mt-12 md:grid-cols-3 md:gap-6">
            {about.values.map((value) => (
              <li key={value.title} className="flex flex-col gap-3 rounded-card bg-mist p-6 md:p-8">
                <span aria-hidden="true" className="h-1 w-8 rounded-sm bg-coral" />
                <h3 className="mt-2 text-card font-bold">{value.title}</h3>
                <p className="leading-6 text-body">{value.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="about-registration" className="bg-mist">
        <div className={cn(container, "py-14 md:py-24")}>
          <SectionHeading
            id="about-registration"
            eyebrow="Registration"
            title="Registered and accountable"
            lead="Our registration details, for procurement and vendor onboarding."
          />
          <div className="mt-8 flex flex-wrap items-center gap-x-16 gap-y-10 rounded-panel border border-line bg-white p-6 md:mt-10 md:p-10">
            <dl className="grid min-w-0 flex-[1_1_560px] gap-x-10 gap-y-6 sm:grid-cols-2">
              {registration.map((item) => (
                <div key={item.label}>
                  <dt className="text-[13px] leading-5 font-semibold tracking-[0.06em] text-muted uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-lg leading-7 font-semibold">{item.value}</dd>
                </div>
              ))}
              <div>
                <dt className="text-[13px] leading-5 font-semibold tracking-[0.06em] text-muted uppercase">
                  Source code
                </dt>
                <dd className="mt-1 text-lg leading-7 font-semibold">
                  <a href={site.contact.github} className="text-indigo underline hover:text-royal">
                    github.com/rexedge
                  </a>
                </dd>
              </div>
            </dl>
            {site.registration.stamp && (
              <figure className="flex flex-[0_0_200px] flex-col items-center gap-3">
                <Image
                  src={site.registration.stamp}
                  alt={`Official stamp of ${site.legalName}, CAC ${site.registration.cac}`}
                  width={200}
                  height={200}
                  className="size-[200px] object-contain"
                />
                <figcaption className="text-center text-[13px] leading-5 text-muted">
                  Official stamp, CAC {site.registration.cac}
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
