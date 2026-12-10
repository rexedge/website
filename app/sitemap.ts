import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/case-studies";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = site.lastUpdated;

  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/services"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/work"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/about"), lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: absoluteUrl("/team"), lastModified, changeFrequency: "yearly", priority: 0.5 },
    { url: absoluteUrl("/contact"), lastModified, changeFrequency: "yearly", priority: 0.8 },
  ];

  const work: MetadataRoute.Sitemap = caseStudies.map((study) => ({
    url: absoluteUrl(`/work/${study.slug}`),
    lastModified,
    changeFrequency: "yearly",
    priority: study.featured ? 0.8 : 0.7,
  }));

  return [...pages, ...work];
}
