// Company details, page copy and search settings.
// Text in [square brackets] is a placeholder: replace it before launch (see docs/TODO.md).

import type { Link, PageMeta } from "./types";

export const site = {
  domain: "rexedge.ng",
  url: "https://www.rexedge.ng",

  name: "Rexedge",
  legalName: "Rexedge Christus Technologies",
  tagline: "Christus Technologies",
  description:
    "Rexedge Christus Technologies builds revenue, payment and field-operations software for governments and growing businesses in Nigeria.",

  registration: {
    cac: "BN 3458909",
    registered: "2021-08-27",
    registeredLabel: "27 August 2021",
    tin: "2622496844605",
    /** The official stamp, for the About page. Put the file in /public/brand and set the path, e.g. "/brand/stamp.png". */
    stamp: undefined as string | undefined,
  },

  /** Used as "last modified" in the sitemap. Update it when you change page content. */
  lastUpdated: "2026-12-09",

  location: {
    city: "Lagos",
    country: "Nigeria",
    countryCode: "NG",
  },

  contact: {
    email: "ayobami@rexedge.ng",
    phone: "+234 704 687 0933",
    phoneHref: "tel:+2347046870933",
    whatsapp: "https://wa.me/2347046870933",
    github: "https://github.com/rexedge",
  },
};

export const nav: Link[] = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];

export const home = {
  hero: {
    headline:
      "We build the systems that collect, pay and enforce — for governments and growing businesses.",
    supporting:
      "Revenue, payment and field-operations platforms, built in Lagos for clients across Nigeria.",
    primaryCta: { label: "Start a project", href: "/contact" },
    secondaryCta: { label: "See our work", href: "/work" },
  },

  /** Section headings on the home page. */
  sections: {
    services: {
      eyebrow: "Services",
      title: "What we build",
      lead: "Revenue, payment and field-operations software, plus the websites and SEO that bring in new business.",
    },
    work: {
      eyebrow: "Selected work",
      title: "Featured case studies",
      lead: "Government projects were delivered under signed NDAs, so we show abstract illustrations instead of screenshots.",
    },
    process: {
      eyebrow: "How we work",
      title: "From discovery to support",
      lead: "Two-week sprints, with a working demo at the end of each one.",
    },
    sectors: {
      eyebrow: "Sectors",
      title: "Who we work with",
      lead: "Governments, fintechs and growing businesses across Nigeria.",
    },
  },

  credibility: [
    "8 years",
    "Clients across Nigeria",
    "Payments, revenue and field systems",
    "CAC registered since 2021",
  ],

  process: [
    {
      title: "Discover",
      description: "We learn how money, people and data move today, and agree what success looks like.",
    },
    {
      title: "Design",
      description: "Flows, screens and the system architecture, reviewed with you before we build.",
    },
    {
      title: "Build",
      description: "Two-week sprints, with a working demo at the end of each one.",
    },
    {
      title: "Test & UAT",
      description: "Our QA team tests every release, then your users accept it.",
    },
    {
      title: "Launch",
      description: "We deploy, migrate data and train the people who will run it.",
    },
    {
      title: "Support",
      description: "Monitoring, fixes and improvements after go-live.",
    },
  ],

  sectors: [
    "Government ministries, agencies and LGAs",
    "Energy and utilities",
    "Fintech",
    "Estates and facility managers",
    "Unions and associations",
    "SMEs",
  ],

  ctaBand: {
    headline: "Have a system to build or fix?",
    supporting: "Tell us what you need. We reply within one business day.",
    cta: { label: "Start a project", href: "/contact" },
  },
};

export const servicesPage = {
  eyebrow: "Services",
  title: "Software, fintech and SEO services",
  lead: "Government revenue software, payment integration with Paystack and Interswitch, web and mobile apps, IoT, security audits and SEO.",
};

export const workPage = {
  eyebrow: "Work",
  title: "Case studies",
  lead: "Revenue platforms for state governments, wallets and SoftPOS, membership systems and SEO-led websites.",
  ndaNote:
    "Government projects and the transport union platform were delivered under signed NDAs, so their cards show abstract illustrations instead of screenshots. Details on request.",
};

export const about = {
  eyebrow: "About",
  title: "A Lagos software engineering company",
  lead: "Registered with the Corporate Affairs Commission since 2021, BN 3458909.",
  milestones: [
    { label: "The start", text: "A freelance engineering practice" },
    { label: "27 August 2021", text: "Registered with the CAC, BN 3458909" },
    { label: "Today", text: "Eight staff and four QA contractors, with clients across Nigeria" },
  ],
  story: [
    "Rexedge began as the freelance practice of Oyeniran Ayobami Paul, a full-stack engineer and DevOps lead.",
    "It was registered with the Corporate Affairs Commission on 27 August 2021 and has grown into a team of eight, with four QA contractors, building revenue, payment and field systems for state governments, agencies, unions and businesses.",
  ],
  // Draft wording: approve or replace.
  mission:
    "To build software that Nigerian institutions and businesses can rely on to collect, pay and serve, and to hand it over in a state they fully own and understand.",
  values: [
    {
      title: "You own everything we build",
      description: "Source code, data and documentation belong to the client.",
    },
    {
      title: "Security by default",
      description: "Secure coding, access control and audit trails are part of every build, not an extra.",
    },
    {
      title: "Plain reporting",
      description: "Clear progress reports in plain English, with working demos every two weeks.",
    },
  ],
};

export const teamPage = {
  eyebrow: "Team",
  title: "The people behind the work",
  lead: "Eight engineers, designers and specialists, and four QA contractors: backend, frontend, mobile, data, security and testing.",
  gridTitle: "The team",
  gridLead: "Initials stand in until team photos are added.",
};

export const contactPage = {
  eyebrow: "Contact",
  title: "Start a project",
  lead: "Tell us what you need. We reply within one business day.",
  projectTypes: [
    "Revenue or civic platform",
    "Payments, wallet or fintech",
    "Web or mobile product",
    "IoT or field operations",
    "Security audit or testing",
    "SEO or website",
    "Something else",
  ],
  // Draft ranges: confirm before launch.
  budgetRanges: [
    "Under ₦2m",
    "₦2m–₦5m",
    "₦5m–₦15m",
    "₦15m–₦50m",
    "Above ₦50m",
    "Not sure yet",
  ],
  nextSteps: [
    "We reply within one business day.",
    "We book a discovery call to understand the project.",
    "We send a written proposal with scope, timeline and cost.",
  ],
};

export const seo = {
  titleTemplate: "%s | Rexedge",
  keywords: [
    "software development company Lagos",
    "fintech development Nigeria",
    "government revenue software Nigeria",
    "payment integration Nigeria",
    "SEO agency Lagos",
  ],
  pages: {
    home: {
      title: "Software development company in Lagos",
      description:
        "Rexedge builds revenue, payment and field-operations software for Nigerian governments, fintechs and growing businesses. CAC registered since 2021.",
    },
    services: {
      title: "Software, fintech and SEO services",
      description:
        "Government revenue software, payment integration with Paystack and Interswitch, web and mobile apps, IoT, security audits and SEO in Lagos.",
    },
    work: {
      title: "Case studies",
      description:
        "Revenue platforms for state governments, wallets and SoftPOS, membership systems and SEO-led websites. See what Rexedge has built.",
    },
    about: {
      title: "About Rexedge Christus Technologies",
      description:
        "A Lagos software engineering company, registered with the CAC since 2021 (BN 3458909). Our story, mission and how we work.",
    },
    team: {
      title: "Our team",
      description:
        "The engineers, designers and specialists behind Rexedge: backend, frontend, mobile, data, security and QA.",
    },
    contact: {
      title: "Contact us",
      description:
        "Tell us about your project. We reply within one business day. Email, call or WhatsApp our Lagos team.",
    },
  } satisfies Record<string, PageMeta>,
};
