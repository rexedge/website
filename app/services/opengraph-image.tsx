import { seo, servicesPage, site } from "@/content/site";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = `${seo.pages.services.title} | ${site.legalName}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({ eyebrow: servicesPage.eyebrow, title: seo.pages.services.title });
}
