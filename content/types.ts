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
  /** What Rexedge did. Leave it out to hide the "Our role" fact. */
  role?: string;
  /** Leave it out to hide "The challenge". */
  challenge?: string;
  built: string[];
  /** Sub-products, for case studies that cover several products. */
  parts?: CaseStudyPart[];
  stack: string[];
  /** Leave it out to hide "Outcome". Confirmed results only, never invented metrics. */
  outcome?: string;
  /** Shows the "Delivered under NDA · details on request" badge. NDA case studies use illustrations, never screenshots. */
  nda: boolean;
  /** Shows "In collaboration with <name>". */
  collaboration?: string;
  /** Public address of the live product, if it has one. */
  url?: string;
  /** Text for the link to `url`. Defaults to "Visit the live site". */
  urlLabel?: string;
  /** The client's or product's logo, in /public/work/<slug>/, with its size in pixels. Never for NDA case studies. */
  logo?: { src: string; width: number; height: number };
  /**
   * Screenshots of the live product, in /public/work/<slug>/: desktop at 1440×900, mobile at 780×1688.
   * Never for NDA case studies, which keep the abstract illustration.
   */
  screenshots?: {
    desktop: string;
    mobile: string;
    /** Shown under the screenshots. Defaults to "Screenshots of the live site." */
    caption?: string;
  };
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

/** Emblems for the Team page, one per kind of role (drawn in components/role-pattern.tsx). */
export type RolePattern = "architect" | "pm" | "backend" | "frontend" | "mobile" | "design" | "data" | "security" | "qa";

export interface TeamMember {
  name: string;
  role: string;
  /** The geometric emblem shown for the role until a photo is added. */
  pattern: RolePattern;
  /** File in /public/team, for example "/team/emeka-ignatius.jpg". */
  photo?: string;
  bio?: string;
}
