// The Team page. Each person shows a geometric emblem for their role; to use a photo instead, put it in /public/team and set `photo`.

import type { TeamMember } from "./types";

export const founder: TeamMember = {
  name: "Oyeniran Ayobami Paul",
  role: "CEO and founder · Architect and DevOps",
  pattern: "architect",
  bio: "Oyeniran Ayobami Paul founded Rexedge and leads its architecture and DevOps. A full-stack engineer with 8 years in software, Oyeniran started Rexedge as a freelance practice and registered it as a company in 2021.",
};

export const team: TeamMember[] = [
  { name: "Emmanuel Oziegbe", role: "Project Manager", pattern: "pm" },
  { name: "Emeka Ignatius", role: "Backend Engineer", pattern: "backend" },
  { name: "Divine Onyekachukwu", role: "Frontend Engineer", pattern: "frontend" },
  { name: "David Sokeye", role: "Mobile Engineer (React Native)", pattern: "mobile" },
  { name: "Victor Itodo", role: "UI/UX Designer", pattern: "design" },
  { name: "Ehimen Raphael", role: "Data and Analytics", pattern: "data" },
  { name: "Temitope Paul-Bamidele", role: "Head of Cybersecurity & QA", pattern: "security" },
];

export const qaTeam = {
  name: "QA team",
  count: 4,
  description: "Four test engineers who test every release before it reaches users.",
};
