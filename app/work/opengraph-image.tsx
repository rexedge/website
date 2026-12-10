import { seo, site, workPage } from "@/content/site";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = `${seo.pages.work.title} | ${site.legalName}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({ eyebrow: workPage.eyebrow, title: seo.pages.work.title });
}
