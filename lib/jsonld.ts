import type { CaseStudy, Service } from "@/content/types";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/utils";

type JsonLdObject = Record<string, unknown>;

const organizationId = absoluteUrl("/#organization");

export function organizationJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": organizationId,
    name: site.legalName,
    alternateName: site.name,
    url: site.url,
    logo: absoluteUrl("/brand/rexedge-mark.jpg"),
    image: absoluteUrl("/brand/rexedge-mark.jpg"),
    description: site.description,
    email: site.contact.email,
    telephone: site.contact.phone,
    foundingDate: site.registration.registered,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressCountry: site.location.countryCode,
    },
    areaServed: { "@type": "Country", name: site.location.country },
    sameAs: [site.contact.github],
    identifier: [
      { "@type": "PropertyValue", propertyID: "CAC Business Name No.", value: site.registration.cac },
    ],
  };
}

export function servicesJsonLd(services: Service[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@graph": services.map((service) => ({
      "@type": "Service",
      "@id": absoluteUrl(`/services#${service.slug}`),
      name: service.title,
      description: service.summary,
      serviceType: service.title,
      provider: { "@id": organizationId },
      areaServed: { "@type": "Country", name: site.location.country },
      url: absoluteUrl(`/services#${service.slug}`),
    })),
  };
}

export function caseStudyJsonLd(study: CaseStudy): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": absoluteUrl(`/work/${study.slug}`),
    name: study.title,
    headline: study.title,
    description: study.summary,
    url: absoluteUrl(`/work/${study.slug}`),
    about: study.sector,
    keywords: study.stack.join(", "),
    temporalCoverage: study.year.replace("–", "/"),
    creator: { "@id": organizationId },
    ...(!study.nda && study.screenshots ? { image: absoluteUrl(study.screenshots.desktop) } : {}),
    ...(!study.nda && study.url ? { sameAs: study.url } : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
