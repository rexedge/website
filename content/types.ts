// Shapes for everything in /content. Editors change the data files, not this one.

/** Filter chips on the Work page. */
export type Category =
  | "Government"
  | "Fintech"
  | "Energy"
  | "SEO & Web"
  | "Associations";

export interface Link {
  label: string;
  href: string;
}

export interface PageMeta {
  /** Shown in the browser tab and search results. Keep it under 60 characters. */
  title: string;
  /** Shown under the title in search results. Keep it under 160 characters. */
  description: string;
}

export interface CaseStudyPart {
  name: string;
  description: string;
  /** Shows the "Launching soon" badge on this part. */
  launchingSoon?: boolean;
}

export interface CaseStudy {
  /** The page address: /work/<slug>. Lowercase letters, numbers and hyphens. */
  slug: string;
  title: string;
  /** One sentence for cards and search results. */
  summary: string;
  client: string;
  sector: string;
  categories: Category[];
  year: string;
  role: string;
  challenge: string;
  built: string[];
  /** Sub-products, for case studies that cover several products. */
  parts?: CaseStudyPart[];
  stack: string[];
  outcome: string;
  /** Shows the "Delivered under NDA · details on request" badge. NDA case studies use illustrations, never screenshots. */
  nda: boolean;
  /** Shows "In collaboration with <name>". */
  collaboration?: string;
  /** Public address of the live product, if it has one. */
  url?: string;
  /** Shown on the home page. Keep exactly three. */
  featured?: boolean;
}

export interface Service {
  slug: string;
  title: string;
  summary: string;
  deliverables: string[];
  stack: string[];
  /** Slugs from case-studies.ts. */
  relatedWork: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  /** Two letters for the placeholder avatar until a photo is added. */
  initials: string;
  /** File in /public/team, for example "/team/emeka-ignatius.jpg". */
  photo?: string;
  bio?: string;
}
