import { seo, site, teamPage } from "@/content/site";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = `${seo.pages.team.title} | ${site.legalName}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({ eyebrow: teamPage.eyebrow, title: seo.pages.team.title });
}
