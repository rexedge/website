import type { Metadata } from "next";
import Image from "next/image";
import { GitHub } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { RolePattern } from "@/components/role-pattern";
import { CtaBand, PageIntro } from "@/components/sections";
import { seo, site, teamPage } from "@/content/site";
import { founder, qaTeam, team } from "@/content/team";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buttonClass, container, eyebrow } from "@/lib/styles";
import { cn } from "@/lib/utils";

const { title, description } = seo.pages.team;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/team" },
  openGraph: { title, description, url: "/team" },
};

// Phones: a compact row with a small emblem. From sm up: a card with the emblem on top.
const teamCard =
  "group flex items-center gap-4 rounded-card p-3 transition-[translate] duration-300 motion-safe:hover:-translate-y-1 sm:flex-col sm:items-stretch sm:gap-0 sm:pb-6";
const teamEmblem =
  "relative aspect-[4/3] w-[112px] shrink-0 overflow-hidden rounded-icon sm:w-full sm:rounded-control";

export default function TeamPage() {
  // "CEO and founder · Architect and DevOps" becomes an eyebrow and a role line.
  const [founderTitle, founderRole] = founder.role.split(" · ");

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Team", path: "/team" },
        ])}
      />

      <PageIntro id="team" label={teamPage.eyebrow} title={teamPage.title} lead={teamPage.lead} />

      <section aria-labelledby="team-founder" className="bg-white">
        <div className={cn(container, "pt-14 pb-6 md:pt-24 md:pb-12")}>
          <div className="flex flex-wrap items-center gap-x-14 gap-y-8 rounded-panel bg-mist p-5 md:p-8">
            <div className="relative aspect-[9/11] w-full max-w-[360px] overflow-hidden rounded-card md:flex-[0_0_360px]">
              {founder.photo ? (
                <Image
                  src={founder.photo}
                  alt={`Portrait of ${founder.name}`}
                  fill
                  sizes="360px"
                  className="object-cover"
                />
              ) : (
                <RolePattern kind={founder.pattern} className="absolute inset-0 size-full" />
              )}
            </div>
            <div className="min-w-0 flex-[1_1_420px]">
              <p className={cn(eyebrow, "mb-3")}>{founderTitle}</p>
              <h2 id="team-founder" className="text-h2-sm font-extrabold md:text-h2">
                {founder.name}
              </h2>
              {founderRole && <p className="mt-2 text-lg leading-7 font-medium text-indigo">{founderRole}</p>}
              {founder.bio && (
                <p className="mt-6 max-w-[680px] text-copy text-body md:text-lg md:leading-[30px]">{founder.bio}</p>
              )}
              <a href={site.contact.github} className={buttonClass("secondary", "mt-8 min-h-11 px-5 text-[15px]")}>
                <GitHub size={18} />
                github.com/rexedge
              </a>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="team-grid" className="bg-white">
        <div className={cn(container, "pt-6 pb-14 md:pt-12 md:pb-24")}>
          <h2 id="team-grid" className="text-h2-sm font-extrabold md:text-h2">
            {teamPage.gridTitle}
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-10 md:gap-6 lg:grid-cols-4">
            {team.map((member) => (
              <li key={member.name} className={cn(teamCard, "border border-line bg-white shadow-card")}>
                <div className={teamEmblem}>
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt={`Portrait of ${member.name}`}
                      fill
                      sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 112px"
                      className="object-cover"
                    />
                  ) : (
                    <RolePattern kind={member.pattern} className="size-full" />
                  )}
                </div>
                <div className="min-w-0 sm:px-4 sm:pt-5">
                  <h3 className="text-h4 font-bold">{member.name}</h3>
                  <p className="mt-1 text-[15px] leading-[22px] text-body">{member.role}</p>
                </div>
              </li>
            ))}
            <li className={cn(teamCard, "bg-indigo text-white")}>
              <div className={teamEmblem}>
                <RolePattern kind="qa" className="size-full" />
              </div>
              <div className="min-w-0 sm:px-4 sm:pt-5">
                <h3 className="text-h4 font-bold">
                  {qaTeam.name} ({qaTeam.count})
                </h3>
                <p className="mt-1 text-[15px] leading-[22px] text-on-dark">{qaTeam.description}</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
