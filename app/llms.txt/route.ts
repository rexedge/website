import { caseStudies } from "@/content/case-studies";
import { services } from "@/content/services";
import { about, home, site } from "@/content/site";
import { team, founder, qaTeam } from "@/content/team";
import { absoluteUrl } from "@/lib/utils";

/** A plain-text summary of the company for AI assistants and answer engines (llmstxt.org). Built from /content. */
export function GET() {
  const placeholder = /^\[.*\]$/;

  const lines = [
    `# ${site.legalName}`,
    "",
    `> ${site.description}`,
    "",
    `${site.legalName} ("${site.name}") is a software engineering company in ${site.location.city}, ${site.location.country}. CAC Business Name No. ${site.registration.cac}, registered ${site.registration.registeredLabel}.`,
    "",
    ...about.story.flatMap((paragraph) => [paragraph, ""]),
    "## Services",
    "",
    ...services.map((service) => `- [${service.title}](${absoluteUrl(`/services#${service.slug}`)}): ${service.summary}`),
    "",
    "## Case studies",
    "",
    "Government projects were delivered under signed NDAs; details are shared on request.",
    "",
    ...caseStudies.map((study) => {
      const outcome = !study.outcome || placeholder.test(study.outcome) ? "" : ` Outcome: ${study.outcome}`;
      return `- [${study.title}](${absoluteUrl(`/work/${study.slug}`)}) (${study.sector}, ${study.year}): ${study.summary}${outcome}`;
    }),
    "",
    "## How we work",
    "",
    ...home.process.map((step) => `- ${step.title}: ${step.description}`),
    "",
    "## Team",
    "",
    `- ${founder.name}: ${founder.role}`,
    ...team.map((member) => `- ${member.name}: ${member.role}`),
    `- ${qaTeam.name}: ${qaTeam.count} test engineers`,
    "",
    "## Contact",
    "",
    `- Email: ${site.contact.email}`,
    `- Phone and WhatsApp: ${site.contact.phone}`,
    `- Contact form: ${absoluteUrl("/contact")}`,
    `- GitHub: ${site.contact.github}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
