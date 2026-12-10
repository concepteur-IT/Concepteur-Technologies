import { teamData } from "@/data/teamData";

// Copy for the redesigned Who we are page. People come from src/data/teamData.ts.

export const WHO_HERO = {
  crumbs: "Who we are",
  titleBefore: "The minds behind ",
  titleAccent: "the edge.",
  lede: "A collective of engineers, designers, and strategists committed to building resilient digital infrastructure and premium user experiences.",
  primaryCta: "Meet the team",
  secondaryCta: "Life at Concepteur",
};

export const WHO_STORY = {
  title: ["Ampit became Concepteur. The ", "people", " stayed."],
  items: [
    { value: "2019", plus: false, label: "Founded as Ampit", text: "An engineering-first team with a human-centred philosophy." },
    { value: "2025", plus: false, label: "Rebranded to Concepteur", text: "A sharper identity for AI and enterprise-grade software." },
    { value: "12", plus: true, label: "Engineers and designers", text: "Product thinkers who stay with a project from first call to support." },
  ],
};

export const WHO_LEADERSHIP = {
  title: ["Led by people who ", "build."],
  lede: "The leadership team stays close to the work and the clients.",
};

export const WHO_TEAM = {
  title: ["Meet the ", "team."],
  lede: "Engineers, designers and the people who keep delivery running.",
};

export const WHO_CULTURE = {
  title: ["Life at ", "Concepteur."],
  lede: "We believe that great software is built by healthy, focused, and collaborative teams. Our environment is designed to foster innovation without the burnout.",
  values: [
    { title: "Engineering Excellence", text: "We don't just write code; we architect solutions. Regular knowledge sharing and code reviews are part of our DNA.", tone: "var(--lavender)" },
    { title: "Radical Candor", text: "Open, honest feedback over office politics. We challenge ideas, not people, to find the best technical path forward.", tone: "var(--chartreuse)" },
    { title: "Deep Work", text: "We respect focus time. Fewer meetings, more building. We optimize our days for long stretches of uninterrupted flow.", tone: "#bff4f9" },
    { title: "Continuous Growth", text: "Technology moves fast. We provide resources, time, and mentorship to ensure our team is always at the bleeding edge.", tone: "#ffd2d7" },
    { title: "Ownership", text: "Each of us owns an outcome end to end, from the first conversation to production support, and sees it through.", tone: "#d9e6ff" },
    { title: "Built to Last", text: "We choose maintainable, secure, well-documented systems over quick demos, so what we ship keeps working long after launch.", tone: "#f0e6d2" },
  ],
};

export const WHO_JOIN = {
  titleBefore: "Want to build with ",
  titleAccent: "us?",
  lede: "Tell us about your project, or say hello if you want to join the team.",
  primaryCta: "Start a project",
};

export type Person = {
  slug: string;
  name: string;
  role: string;
  initials: string;
  tone: string;
  /** Path under /public, e.g. "/team/Pro.PNG". Leave empty to show initials. */
  photo?: string;
};

const initialsOf = (name: string) => {
  const parts = name.split(" ").filter(Boolean);
  return (parts[0][0] + (parts[parts.length - 1][0] ?? "")).toUpperCase();
};

const LEADER_SLUGS = ["mandira-chakraborty", "provat-das", "proparna-das"];
const LEADER_TONES = ["#cfe0ff", "#e7ddff", "#c9f7fb"];
/** Directory order and tile colour, as designed (designers sit together, the intern last). */
const MEMBER_ORDER: [slug: string, tone: string][] = [
  ["ankur-saha", "#e7ddff"],
  ["spandan-saha", "#c9f7fb"],
  ["subhankar-acharjee", "#ffd2d7"],
  ["antar-roy", "#cfe0ff"],
  ["rohit-saha", "#e7ddff"],
  ["sandip-basu", "#c9f7fb"],
  ["aritra-roy", "#f2ffb0"], // Ishita Guha
  ["rick-goswami", "#ffd2d7"],
];
/** Left out of the redesigned directory on request. */
const HIDDEN_SLUGS = ["arpan-das"];

const toPerson = (m: { slug: string; name: string; role: string }, tone: string): Person => ({
  slug: m.slug,
  name: m.name,
  role: m.role,
  initials: initialsOf(m.name),
  tone,
});

export const LEADERS: Person[] = LEADER_SLUGS.map((slug, i) => {
  const m = teamData.find((t) => t.slug === slug)!;
  return toPerson(m, LEADER_TONES[i]);
});

export const MEMBERS: Person[] = MEMBER_ORDER.flatMap(([slug, tone]) => {
  const m = teamData.find((t) => t.slug === slug);
  return m ? [toPerson(m, tone)] : [];
});

/** Anyone in teamData who is neither a leader nor listed above (so a new hire is noticed, not silently dropped). */
export const UNLISTED = teamData
  .filter(
    (m) =>
      !LEADER_SLUGS.includes(m.slug) &&
      !HIDDEN_SLUGS.includes(m.slug) &&
      !MEMBER_ORDER.some(([slug]) => slug === m.slug),
  )
  .map((m) => m.name);
