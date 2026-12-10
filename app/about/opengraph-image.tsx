import { about, seo, site } from "@/content/site";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = `${seo.pages.about.title} | ${site.legalName}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({ eyebrow: about.eyebrow, title: seo.pages.about.title });
}
