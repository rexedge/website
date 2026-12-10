// The Team page. To add a photo, put it in /public/team and set `photo`.

import type { TeamMember } from "./types";

export const founder: TeamMember = {
  name: "Oyeniran Ayobami Paul",
  role: "CEO and founder · Architect and DevOps",
  initials: "OP",
  bio: "Oyeniran Ayobami Paul founded Rexedge and leads its architecture and DevOps. A full-stack engineer with 8 years in software, Oyeniran started Rexedge as a freelance practice and registered it as a company in 2021.",
};

export const team: TeamMember[] = [
  { name: "Emmanuel Oziegbe", role: "Project Manager", initials: "EO" },
  { name: "Emeka Ignatius", role: "Backend Engineer", initials: "EI" },
  { name: "Divine Onyekachukwu", role: "Frontend Engineer", initials: "DO" },
  { name: "David Sokeye", role: "Mobile Engineer (React Native)", initials: "DS" },
  { name: "Victor Itodo", role: "UI/UX Designer", initials: "VI" },
  { name: "Ehimen Raphael", role: "Data and Analytics", initials: "ER" },
  { name: "Temitope Paul-Bamidele", role: "Cybersecurity", initials: "TP" },
];

export const qaTeam = {
  name: "QA team",
  count: 4,
  description: "Four test engineers who test every release before it reaches users.",
};
