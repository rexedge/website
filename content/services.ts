// The six services. relatedWork lists slugs from case-studies.ts.

import type { Service } from "./types";

export const services: Service[] = [
  {
    slug: "revenue-and-civic-platforms",
    title: "Revenue and civic platforms",
    summary: "Levy, permit, billing and enforcement systems for state ministries, agencies and LGAs.",
    deliverables: [
      "Payer, vehicle and business registration",
      "Levy, fee and permit billing",
      "Multi-channel payments, including USSD",
      "QR stickers, permits and certificates that can be verified on the spot",
      "Field enforcement apps",
      "Reconciliation, dashboards and reports for every level of government",
    ],
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Redis", "Interswitch", "Paystack", "USSD"],
    relatedWork: ["transport-revenue-platform", "haulage-and-livestock-levies", "government-billing", "signage-licensing", "ministry-licensing", "transport-union-verification"],
  },
  {
    slug: "payments-and-fintech",
    title: "Payments, wallets and fintech",
    summary:
      "Wallet ledgers, transfers, escrow and KYC, with Paystack, Interswitch and Netplus contactless and SoftPOS integration.",
    deliverables: [
      "Wallet ledgers and P2P transfers",
      "Escrow",
      "KYC",
      "Paystack and Interswitch integration, including dedicated virtual accounts",
      "Netplus contactless and SoftPOS tap-to-pay",
    ],
    stack: ["NestJS", "PostgreSQL", "Prisma", "Flutter", "Paystack", "Interswitch", "Netplus"],
    relatedWork: ["fiscus", "isce-ecosystem", "transport-revenue-platform"],
  },
  {
    slug: "web-and-mobile-products",
    title: "Web and mobile products",
    summary:
      "Next.js web apps and admin back offices, React Native and Flutter mobile apps, and NestJS + PostgreSQL APIs.",
    deliverables: [
      "Customer-facing web apps",
      "Admin back offices with roles and audit logs",
      "React Native and Flutter mobile apps",
      "APIs and integrations",
      "Online stores and checkout",
    ],
    stack: ["Next.js", "React Native", "Flutter", "NestJS", "PostgreSQL", "Prisma", "Tailwind CSS"],
    relatedWork: ["isce-ecosystem", "deskfind", "yif", "rs-helping-hands", "fiscus"],
  },
  {
    slug: "iot-and-field-operations",
    title: "IoT and field operations",
    summary: "Device and NFC integrations, field agent and technician apps, and real-time alerts.",
    deliverables: [
      "NFC cards, tags and tap-to-pay",
      "QR stickers and on-the-spot verification",
      "Offline-capable field agent apps",
      "Real-time alerts and live updates",
    ],
    stack: ["Flutter", "React Native", "NFC", "QR", "Socket.IO", "NestJS"],
    relatedWork: ["haulage-and-livestock-levies", "transport-revenue-platform", "transport-union-verification", "isce-ecosystem", "fiscus"],
  },
  {
    slug: "security-and-reliability",
    title: "Security and reliability",
    summary: "Secure coding, code and security audits, penetration testing and monitoring.",
    deliverables: [
      "Secure coding and code review",
      "Code and security audits",
      "Penetration testing",
      "Access control, multi-factor sign-in and audit trails",
      "Monitoring and alerting",
    ],
    stack: ["OWASP testing", "Dependency and secret scanning", "Error and uptime monitoring"],
    relatedWork: ["transport-union-verification", "haulage-and-livestock-levies"],
  },
  {
    slug: "seo-and-digital-growth",
    title: "SEO and digital growth",
    summary: "Technical SEO, content, local SEO, analytics and conversion-focused websites.",
    deliverables: [
      "Technical SEO: speed, structured data and sitemaps",
      "Keyword research and content plans",
      "Local SEO and location pages",
      "Analytics and conversion tracking",
      "Conversion-focused websites",
    ],
    stack: ["Next.js", "Structured data (schema.org)", "Google Search Console", "Google Analytics", "PostHog"],
    relatedWork: ["eze-done-aluminium", "godspromise-aluminium", "jsolarworld", "megatec", "deskfind", "yif"],
  },
];
