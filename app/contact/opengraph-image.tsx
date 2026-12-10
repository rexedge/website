import { contactPage, seo, site } from "@/content/site";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = `${seo.pages.contact.title} | ${site.legalName}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({ eyebrow: contactPage.eyebrow, title: seo.pages.contact.title });
}
