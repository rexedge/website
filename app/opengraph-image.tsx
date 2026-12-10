import { seo, site } from "@/content/site";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = `${site.legalName}: ${seo.pages.home.title}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: `Software engineering · ${site.location.city}, ${site.location.country}`,
    title: seo.pages.home.title,
  });
}
