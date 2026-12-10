import type { Metadata } from "next";
import Image from "next/image";
import { GitHub } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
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

const avatarFills = [
  "linear-gradient(135deg, #1E2A78 0%, #2456A6 100%)",
  "linear-gradient(135deg, #6A4C9C 0%, #2456A6 100%)",
  "linear-gradient(135deg, #2456A6 0%, #6A4C9C 100%)",
];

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
            <div
              className="relative flex aspect-[9/11] w-full max-w-[360px] flex-col items-center justify-center gap-2 overflow-hidden rounded-card text-white md:flex-[0_0_360px]"
              style={{ background: "linear-gradient(135deg, #1E2A78 0%, #6A4C9C 100%)" }}
            >
              {founder.photo ? (
                <Image
                  src={founder.photo}
                  alt={`Portrait of ${founder.name}`}
                  fill
                  sizes="360px"
                  className="object-cover"
                />
              ) : (
                <span aria-hidden="true" className="font-display text-7xl font-extrabold">
                  {founder.initials}
                </span>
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
          {team.some((member) => !member.photo) && (
            <p className="mt-3 text-copy text-body md:text-lead">{teamPage.gridLead}</p>
          )}
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-10 md:gap-6 lg:grid-cols-4">
            {team.map((member, index) => (
              <li key={member.name} className="flex flex-col rounded-card border border-line bg-white p-7 shadow-card">
                {member.photo ? (
                  <Image
                    src={member.photo}
                    alt={`Portrait of ${member.name}`}
                    width={72}
                    height={72}
                    className="size-[72px] rounded-full object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex size-[72px] items-center justify-center rounded-full font-display text-2xl font-extrabold text-white"
                    style={{ background: avatarFills[index % avatarFills.length] }}
                  >
                    {member.initials}
                  </span>
                )}
                <h3 className="mt-5 text-h4 font-bold">{member.name}</h3>
                <p className="mt-1 text-[15px] leading-[22px] text-body">{member.role}</p>
              </li>
            ))}
            <li className="flex flex-col rounded-card bg-indigo p-7 text-white">
              <span aria-hidden="true" className="flex h-[72px] items-center">
                {["bg-royal", "bg-violet", "bg-coral", "bg-gold"].map((fill, index) => (
                  <span
                    key={fill}
                    className={cn("size-12 rounded-full border-[3px] border-indigo", fill, index > 0 && "-ml-3.5")}
                  />
                ))}
              </span>
              <h3 className="mt-5 text-h4 font-bold">
                {qaTeam.name} ({qaTeam.count})
              </h3>
              <p className="mt-1 text-[15px] leading-[22px] text-on-dark">{qaTeam.description}</p>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
