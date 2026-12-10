import type { Metadata } from "next";
import { Lock } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { CtaBand, PageIntro } from "@/components/sections";
import { WorkBrowser } from "@/components/work-browser";
import { caseStudies } from "@/content/case-studies";
import { seo, workPage } from "@/content/site";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";

const { title, description } = seo.pages.work;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  openGraph: { title, description, url: "/work" },
};

export default function WorkPage() {
  // Only the fields a card needs go to the browser.
  const cards = caseStudies.map(
    ({ slug, title, summary, categories, year, nda, collaboration, logo, screenshots }) => ({
      slug,
      title,
      summary,
      categories,
      year,
      nda,
      collaboration,
      logo,
      screenshots,
    }),
  );

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ])}
      />

      <PageIntro id="work" label={workPage.eyebrow} title={workPage.title} lead={workPage.lead} bordered={false}>
        <p className="mt-4 flex gap-3 rounded-control border border-line bg-mist px-4 py-3 text-small leading-[22px] text-body md:mt-6 md:px-5 md:py-4 md:text-[15px] md:leading-6">
          <Lock size={18} className="mt-0.5 shrink-0 text-indigo" />
          <span>{workPage.ndaNote}</span>
        </p>
      </PageIntro>

      <section aria-label="Case studies" className="bg-white">
        <div className={cn(container, "pb-14 md:pb-24")}>
          <WorkBrowser studies={cards} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
