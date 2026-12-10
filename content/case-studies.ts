// Case studies for the Work page and /work/<slug>.
// Every statement here comes from the project's own records. Never add metrics, testimonials,
// awards or client logos that have not been confirmed.
// Leave out role, challenge or outcome to hide it on the page; never fill one with a guess.
// Government projects and the transport union project are described by what they do: never add a project
// name, the union's name or the name of a state.
// Screenshots and logos live in /public/work/<slug>/ and are only used for case studies without an NDA.

import type { CaseStudy } from "./types";

const ISCE = "ISCE Digital Concept";

export const caseStudies: CaseStudy[] = [
  {
    slug: "transport-revenue-platform",
    title: "State transport revenue platform",
    summary:
      "Transport levy registration, billing, payments and enforcement, built for a state revenue service and rolled out to more states.",
    client: "State internal revenue services",
    sector: "Government · Transport revenue",
    categories: ["Government"],
    year: "2023–2026",
    role: "Lead engineering",
    challenge:
      "A state internal revenue service needed a bespoke system to register transport payers and vehicles, bill levies, take payment through several channels and enforce compliance on the road. The platform was later rolled out to other states.",
    built: [
      "Payer and vehicle registration",
      "Levy billing and multi-channel payments",
      "Agent wallets and a field agent app",
      "QR-coded vehicle stickers",
      "Enforcement tools, including a dedicated enforcement portal",
      "Revenue service admin portal and dashboards",
    ],
    stack: ["Next.js", "NestJS", "PostgreSQL", "Redis", "BullMQ", "Socket.IO", "Leaflet"],
    outcome:
      "Live with the revenue service. Registration, billing, payments and enforcement run on one system, and field agents and enforcement teams work from the same records. The platform has since been rolled out to other states.",
    nda: true,
    collaboration: ISCE,
    featured: true,
  },
  {
    slug: "haulage-and-livestock-levies",
    title: "Haulage and livestock levy platform",
    summary:
      "QR-sticker haulage fee collection, livestock levies and enforcement for a state government, replacing scratch cards and cash.",
    client: "A state government",
    sector: "Government · Haulage and livestock revenue",
    categories: ["Government"],
    year: "2026",
    role: "Lead engineering",
    challenge:
      "The state collected haulage fees with scratch cards and cash. There was no digital audit trail, no central register of vehicles, no way to detect agent fraud, and no real-time view of what had been collected.",
    built: [
      "QR-coded vehicle stickers as each vehicle's permanent identity",
      "Offline-capable field agent web app: scan, categorise, charge",
      "Interswitch payments",
      "Corporate fleet billing with automatic invoices",
      "Compliance enforcement and fraud detection",
      "Executive, revenue service and LGA dashboards",
      "Livestock levies at cattle markets (karas) and abattoirs, with a register of cattle merchants",
      "Dealer credit accounts, demand notices and debt recovery",
      "Fines and waivers",
      "Vehicle status check on WhatsApp",
    ],
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Redis", "BullMQ", "Interswitch", "WhatsApp Cloud API"],
    outcome:
      "Live in production. Haulage fees are now collected against QR-coded stickers instead of scratch cards and cash, so every payment leaves an audit trail and the state can see what has been collected as it happens.",
    nda: true,
    collaboration: ISCE,
    featured: true,
  },
  {
    slug: "fiscus",
    title: "Fiscus: wallet and SoftPOS",
    summary:
      "A wallet service with transfers, escrow and KYC, a mobile wallet with NFC tap and QR, and SoftPOS tap-to-pay.",
    client: "ISCE Digital Concept",
    sector: "Fintech · Payments",
    categories: ["Fintech"],
    year: "2026",
    role: "Lead engineering",
    challenge:
      "ISCE needed one wallet that all its products could share, and a way for merchants to accept contactless payments on a phone, without a POS terminal.",
    built: [
      "Wallet service: P2P transfers, escrow and KYC",
      "Paystack and Interswitch integration",
      "Mobile wallet with NFC tap and QR payments",
      "SoftPOS tap-to-pay through Netplus",
      "Staff back office",
      "Public website",
    ],
    stack: ["NestJS", "Prisma", "Flutter", "Next.js", "Paystack", "Interswitch", "Netplus"],
    outcome:
      "Launched in 2026 and live at fiscus.isce.app. Fiscus is now the shared wallet under the ISCE products, including wallet checkout and escrow for GADA event tickets.",
    nda: false,
    collaboration: ISCE,
    url: "https://fiscus.isce.app",
    logo: { src: "/work/fiscus/logo.webp", width: 240, height: 240 },
    screenshots: {
      desktop: "/work/fiscus/desktop.webp",
      mobile: "/work/fiscus/mobile.webp",
    },
    featured: true,
  },
  {
    slug: "government-billing",
    title: "Multi-tenant government billing",
    summary:
      "Billing, wallet-first payments, fines, reconciliation and reporting for state governments and LGAs, with each tenant's data kept apart.",
    client: "State governments and local government areas",
    sector: "Government · Billing",
    categories: ["Government"],
    year: "2025–2026",
    role: "Lead engineering",
    challenge:
      "State governments, LGAs and agencies needed one billing system that could serve many organisations while keeping each one's data isolated.",
    built: [
      "Central billing and bill management",
      "Wallet-first payments",
      "Fines",
      "Reconciliation and reporting",
      "Tenant isolation, with separate infrastructure per state and scoping by LGA",
    ],
    stack: ["NestJS", "Next.js", "PostgreSQL", "Prisma", "Redis", "Better Auth"],
    nda: true,
    collaboration: ISCE,
  },
  {
    slug: "signage-licensing",
    title: "Signage licensing platform",
    summary:
      "Signage permits, zone mapping, a levy calculator, USSD, QR verification and enforcement dispatch.",
    client: "A state signage authority",
    sector: "Government · Licensing",
    categories: ["Government"],
    year: "2026",
    role: "Lead engineering",
    challenge:
      "Digital payment told the authority how a registered advertiser pays. It could not say how many signs exist across the state's LGAs, or which of them are permitted.",
    built: [
      "Signage permits",
      "Zone mapping",
      "Levy calculator",
      "USSD access",
      "QR verification of permits",
      "Enforcement dispatch",
    ],
    stack: ["NestJS", "Next.js", "PostgreSQL", "Prisma", "Redis", "Socket.IO", "USSD"],
    outcome: "Delivered to the signage authority.",
    nda: true,
    collaboration: ISCE,
  },
  {
    slug: "ministry-licensing",
    title: "Ministry licensing and inspection platforms",
    summary:
      "Online licensing, inspections and fee collection for a state ministry of transport and a state ministry of water resources.",
    client: "State ministries of transport and water resources",
    sector: "Government · Licensing and inspections",
    categories: ["Government"],
    year: "2026",
    role: "Lead engineering",
    challenge:
      "Both ministries needed to move registrations, licences, inspections and fee collection online. The ministry of transport had to manage motor parks, mass transit and fleet operators and accident inspections in one place, and the ministry of water resources needed certificates, licences and permits that anyone can verify.",
    built: [
      "Ministry of transport: motor parks, mass transit and fleet operators, accident vehicle inspection reports, and revenue collection through Paystack",
      "Ministry of water resources: a licensing portal that onboards individuals and companies, assigns the certificates, licences and permits each one needs, collects payment and issues verifiable digital certificates",
    ],
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Better Auth", "Paystack"],
    outcome: "Delivered to both ministries.",
    nda: true,
    collaboration: ISCE,
  },
  {
    slug: "transport-union-verification",
    title: "Transport union membership and vehicle verification",
    summary:
      "A union-owned register of members and vehicles, with QR stickers, Paystack dues and a verification API for approved partners.",
    client: "A transport union, state council",
    sector: "Associations · Transport union",
    categories: ["Associations"],
    year: "2026",
    role: "Design and build",
    challenge:
      "The union needed a register it controls, linking each member to their place in the union and to every vehicle declared under them, so that any vehicle can be verified by plate number or sticker.",
    built: [
      "Member register across council, zone, branch and unit",
      "Vehicle declaration",
      "Membership cards and QR vehicle stickers",
      "Vehicle onboarding, gated on payment",
      "Fees, yearly dues and monthly levies through Paystack",
      "Verification by plate number or sticker QR",
      "Verification API for approved partner organisations, with scoped credentials and rate limits",
      "Dashboards for officers and executives",
    ],
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Paystack"],
    outcome:
      "Live. Vehicle onboarding began in October 2026, and approved partner organisations can now verify vehicles against the union's own register.",
    nda: true,
  },
  {
    slug: "isce-ecosystem",
    title: "ISCE ecosystem: identity, events, commerce and NFC",
    summary:
      "One sign-on across NFC smart cards, events and ticketing, a marketplace and staff attendance, with the Fiscus wallet underneath.",
    client: "ISCE Digital Concept",
    sector: "Fintech · Consumer platforms",
    categories: ["Fintech"],
    year: "2024–2026",
    role: "Lead engineering",
    challenge:
      "ISCE runs several products for the same people. Each needed to share one account, one wallet and common services such as email and payments.",
    built: [
      "One sign-on shared by every ISCE product",
      "Shared services for email, payments and messaging between products",
    ],
    parts: [
      {
        name: "ISCE Auth",
        description: "Single sign-on used by every ISCE product.",
      },
      {
        name: "ISCE Connect",
        description: "NFC smart cards and shareable digital profiles, on web and mobile.",
      },
      {
        name: "GADA",
        description:
          "Events and ticketing, with Paystack checkout or wallet escrow that holds ticket revenue until the event ends, QR tickets with camera check-in, live event chat and organiser analytics. Live at gada.isce.app.",
      },
      {
        name: "LYDYA",
        description: "An online marketplace for Nigerian traders.",
        launchingSoon: true,
      },
      {
        name: "HR Tools",
        description: "NFC staff attendance.",
      },
    ],
    stack: ["NestJS", "Next.js", "Flutter", "PostgreSQL", "Prisma", "Redis", "RabbitMQ", "Socket.IO", "Paystack"],
    outcome:
      "One account now works across the ISCE products, with Fiscus as the shared wallet. GADA is live at gada.isce.app, and LYDYA, the marketplace, is launching soon.",
    nda: false,
    collaboration: ISCE,
    url: "https://gada.isce.app",
    urlLabel: "Visit GADA",
    screenshots: {
      desktop: "/work/isce-ecosystem/desktop.webp",
      mobile: "/work/isce-ecosystem/mobile.webp",
      caption: "GADA, the events and ticketing product in the ecosystem.",
    },
  },
  {
    slug: "yif",
    title: "YIF: website and member platform",
    summary:
      "A new website and membership system for the Yoruba Indigenes' Foundation, with a member app on the way.",
    client: "Yoruba Indigenes' Foundation",
    sector: "Associations · Non-profit",
    categories: ["Associations", "SEO & Web"],
    year: "2026",
    role: "Website, platform and SEO",
    challenge:
      "The foundation's previous website could not take donations or membership payments, and members had to pay by manual bank transfer before they could register.",
    built: [
      "Website redesign",
      "Membership registration followed by subscription",
      "Bank-transfer payments",
      "The foundation's story",
      "SEO and answer-engine groundwork: structured data and FAQs",
      "Flutter member app for iOS and Android (in progress)",
    ],
    stack: ["Next.js", "Better Auth", "PostgreSQL", "Prisma", "Resend", "Flutter"],
    outcome:
      "Live at yifww.org. Members now register online first and subscribe afterwards, and the Flutter member app for iOS and Android is in progress.",
    nda: false,
    url: "https://www.yifww.org",
    logo: { src: "/work/yif/logo.webp", width: 180, height: 180 },
    screenshots: {
      desktop: "/work/yif/desktop.webp",
      mobile: "/work/yif/mobile.webp",
    },
  },
  {
    slug: "eze-done-aluminium",
    title: "Eze Done Aluminium Concept: website and SEO",
    summary:
      "A catalogue, price guides and technical SEO for a roofing-sheet manufacturer in Iyana-Ipaja, Lagos.",
    client: "Eze Done Aluminium Concept Ltd",
    sector: "Manufacturing · Roofing",
    categories: ["SEO & Web"],
    year: "2026",
    role: "Website, SEO and analytics",
    challenge:
      "Lagos buyers search for roofing-sheet prices before they call. The business needed a site that answers those searches and turns visits into calls and WhatsApp enquiries.",
    built: [
      "Product catalogue with monthly price guides",
      "Roof calculator",
      "Branch and location pages",
      "Factory and warehouse videos",
      "Admin area for products, blog posts and videos",
      "Structured data for the business, products, FAQs and breadcrumbs, and a video sitemap",
      "Keyword research and a Lagos content plan",
      "Analytics for calls, WhatsApp taps and enquiries, with the lead source carried into each WhatsApp message",
    ],
    stack: ["Next.js", "PostgreSQL", "Prisma", "Neon", "Better Auth", "Google Analytics"],
    outcome:
      "Live at ezedonealuminium.com. Every call, WhatsApp tap and enquiry is now tracked, and each WhatsApp message tells the sales team where the lead came from.",
    nda: false,
    url: "https://www.ezedonealuminium.com",
    logo: { src: "/work/eze-done-aluminium/logo.webp", width: 180, height: 180 },
    screenshots: {
      desktop: "/work/eze-done-aluminium/desktop.webp",
      mobile: "/work/eze-done-aluminium/mobile.webp",
    },
  },
  {
    slug: "deskfind",
    title: "DeskFind: Lagos workspace discovery",
    summary:
      "Coworking spaces, hot desks, private offices and meeting rooms in Lagos, compared side by side.",
    client: "DeskFind",
    sector: "Property · Workspaces",
    categories: ["SEO & Web"],
    year: "2026",
    role: "Product build and SEO",
    challenge:
      "People comparing workspaces in Lagos rarely get the pricing and power details they need, because operators seldom publish them.",
    built: [
      "Listings for coworking spaces, hot desks, private offices and meeting rooms",
      "Side-by-side comparison, including pricing and power details",
      "SEO",
    ],
    stack: ["Next.js", "PostgreSQL", "Prisma", "Better Auth", "Resend", "PostHog"],
    outcome:
      "Live at deskfind.ng. Workspaces across Lagos can now be compared side by side, with the pricing and power details operators rarely publish.",
    nda: false,
    url: "https://www.deskfind.ng",
    logo: { src: "/work/deskfind/logo.webp", width: 480, height: 148 },
    screenshots: {
      desktop: "/work/deskfind/desktop.webp",
      mobile: "/work/deskfind/mobile.webp",
    },
  },
  {
    slug: "godspromise-aluminium",
    title: "Godspromise Aluminium: website and SEO",
    summary: "An online store, roof calculator and SEO for an aluminium roofing business.",
    client: "Godspromise Aluminium",
    sector: "Manufacturing · Roofing",
    categories: ["SEO & Web"],
    year: "2025–2026",
    role: "Website and SEO",
    challenge:
      "Buyers search online for roofing sheets and prices before they call. The business needed a site that shows up in those searches, helps buyers work out how many sheets they need, and takes payment online.",
    built: [
      "Online store with Paystack and bank-transfer checkout",
      "Roof calculator",
      "Location pages by state",
      "Blog and articles",
      "Customer reviews",
      "Admin area for products, orders, reviews and branches",
    ],
    stack: ["Next.js", "Prisma", "Better Auth", "Resend", "PostHog", "Paystack"],
    outcome: "Live at godspromisealuminiumroofing.com, with orders taken online through Paystack and bank transfer.",
    nda: false,
    url: "https://www.godspromisealuminiumroofing.com",
    logo: { src: "/work/godspromise-aluminium/logo.webp", width: 240, height: 240 },
    screenshots: {
      desktop: "/work/godspromise-aluminium/desktop.webp",
      mobile: "/work/godspromise-aluminium/mobile.webp",
    },
  },
  {
    slug: "jsolarworld",
    title: "JSolarWorld: website and SEO",
    summary: "An online store, solar quote requests and SEO for a solar energy business.",
    client: "JSolarWorld",
    sector: "Energy · Solar",
    categories: ["Energy", "SEO & Web"],
    year: "2026",
    role: "Website and SEO",
    challenge:
      "Solar buyers want to compare products and get a quote before they commit. The business needed one site where they can do both, and where staff can follow up every order, booking and lead.",
    built: [
      "Online store with cart, checkout and order tracking",
      "Solar quote requests",
      "Brand and category pages",
      "Blog",
      "Admin area for products, orders, payments, bookings, leads and posts",
    ],
    stack: ["Next.js", "PostgreSQL", "Prisma", "Better Auth"],
    outcome: "Live at jsolarworld.com. Orders, payments, bookings and quote requests are managed from one admin area.",
    nda: false,
    url: "https://www.jsolarworld.com",
    logo: { src: "/work/jsolarworld/logo.webp", width: 480, height: 232 },
    screenshots: {
      desktop: "/work/jsolarworld/desktop.webp",
      mobile: "/work/jsolarworld/mobile.webp",
    },
  },
  {
    slug: "megatec",
    title: "Megatec: marketing website",
    summary:
      "A marketing website for a supplier of fuel dispensers, LPG and CNG equipment and EV chargers in Nigeria.",
    client: "Megatec",
    sector: "Energy · Fuel and EV equipment",
    categories: ["Energy", "SEO & Web"],
    year: "2026",
    role: "Marketing website",
    challenge:
      "Megatec supplies fuel dispensers, LPG and CNG equipment and EV chargers, and installs and maintains them. Buyers needed one place to see the full range and the services behind it.",
    built: [
      "Product catalogue by category",
      "Solution pages for fuel dispensers, LPG equipment, CNG equipment and EV chargers",
      "Service pages: installation and commissioning, maintenance and repair, technical support, training",
      "Projects",
      "Staff admin area",
    ],
    stack: ["Next.js", "PostgreSQL", "Prisma", "Better Auth"],
    outcome:
      "Live at megatecpumps.com, with the product range, solutions, services and projects in one place, and a staff admin area to keep them up to date.",
    nda: false,
    url: "https://www.megatecpumps.com",
    logo: { src: "/work/megatec/logo.webp", width: 240, height: 240 },
    screenshots: {
      desktop: "/work/megatec/desktop.webp",
      mobile: "/work/megatec/mobile.webp",
    },
  },
  {
    slug: "rs-helping-hands",
    title: "R&S Helping Hands: website and visit booking",
    summary: "A website with online visit booking for a companionship service for older adults in Liverpool.",
    client: "R&S Helping Hands",
    sector: "Care · Companionship",
    categories: ["SEO & Web"],
    year: "2026",
    role: "Design and build",
    challenge:
      "Families looking for companionship for an older relative need to trust the people before they get in touch. The service needed a site that explains who they are and what they offer, and makes booking the free first visit simple.",
    built: [
      "Pages for the service, its founders and each kind of support",
      "Online booking for the free first visit: who it is for, the service, a preferred date and time, and notes",
      "Call and WhatsApp buttons on every page",
      "Trust signals up front: DBS checks, experience and the free first visit",
      "Light and dark themes",
    ],
    stack: ["Next.js", "Tailwind CSS"],
    outcome:
      "Live at randshelpinghands.co.uk. Families can book the free first visit online, or call or message on WhatsApp from any page.",
    nda: false,
    url: "https://www.randshelpinghands.co.uk",
    logo: { src: "/work/rs-helping-hands/logo.webp", width: 240, height: 240 },
    screenshots: {
      desktop: "/work/rs-helping-hands/desktop.webp",
      mobile: "/work/rs-helping-hands/mobile.webp",
    },
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export const featuredCaseStudies = caseStudies.filter((study) => study.featured);
