import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { site } from "@/content/site";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = `Case study | ${site.legalName}`;
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  return renderOgImage({
    eyebrow: study ? `Case study · ${study.sector}` : "Case study",
    title: study?.title ?? site.legalName,
  });
}
