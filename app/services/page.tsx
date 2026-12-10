import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { CtaBand, PageIntro } from "@/components/sections";
import { getCaseStudy } from "@/content/case-studies";
import { services } from "@/content/services";
import { seo, servicesPage } from "@/content/site";
import { breadcrumbJsonLd, servicesJsonLd } from "@/lib/jsonld";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";

const { title, description } = seo.pages.services;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { title, description, url: "/services" },
};

/** Short name for a related-work link: the part of the title before any colon. */
function shortName(title: string) {
  return title.split(":")[0];
}

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesJsonLd(services)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <PageIntro id="services" label={servicesPage.eyebrow} title={servicesPage.title} lead={servicesPage.lead}>
        <nav aria-label="Services on this page" className="mt-8 flex flex-wrap gap-2">
          {services.map((service) => (
            <a
              key={service.slug}
              href={`#${service.slug}`}
              className="inline-flex min-h-11 items-center rounded-full border border-line-strong bg-white px-4 text-[15px] font-medium text-indigo transition-colors hover:border-indigo hover:bg-mist"
            >
              {service.title}
            </a>
          ))}
        </nav>
      </PageIntro>

      {services.map((service, index) => {
        const related = service.relatedWork
          .map((slug) => getCaseStudy(slug))
          .filter((study) => study !== undefined);
        const tinted = index % 2 === 1;

        return (
          <section
            key={service.slug}
            id={service.slug}
            aria-labelledby={`${service.slug}-title`}
            className={cn("scroll-mt-4 border-b border-line", tinted ? "bg-mist" : "bg-white")}
          >
            <div className={cn(container, "flex flex-wrap gap-x-16 gap-y-8 py-14 md:py-20")}>
              <div className="min-w-[280px] flex-[0_1_400px]">
                <p className="mb-3 font-display text-copy leading-5 font-bold text-violet">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 id={`${service.slug}-title`} className="text-h2-sm font-extrabold md:text-h2">
                  {service.title}
                </h2>
                <p className="mt-4 text-lg leading-7 text-body">{service.summary}</p>
              </div>

              <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-10">
                <div>
                  <h3 className="mb-4 font-sans text-small font-semibold tracking-[0.08em] text-muted uppercase">
                    What we deliver
                  </h3>
                  <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex gap-3 text-copy leading-6">
                        <Check size={20} className="mt-0.5 shrink-0 text-royal" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="mb-4 font-sans text-small font-semibold tracking-[0.08em] text-muted uppercase">
                    Typical stack
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {service.stack.map((tool) => (
                      <li
                        key={tool}
                        className={cn(
                          "inline-flex min-h-9 items-center rounded-tag border border-line px-3 text-small font-medium text-indigo",
                          tinted ? "bg-white" : "bg-mist",
                        )}
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>

                {related.length > 0 && (
                  <div>
                    <h3 className="mb-4 font-sans text-small font-semibold tracking-[0.08em] text-muted uppercase">
                      Related work
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                      {related.map((study) => (
                        <li key={study.slug}>
                          <Link
                            href={`/work/${study.slug}`}
                            className="inline-flex min-h-11 items-center gap-2 rounded-control border border-line-strong bg-white px-4 text-[15px] font-semibold text-indigo transition-colors hover:border-indigo"
                          >
                            {shortName(study.title)}
                            <ArrowRight size={16} />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      })}

      <CtaBand />
    </>
  );
}
