import { caseStudies } from "@/data/case-studies";

export type CaseStudyCard = {
  slug: string;
  title: string;
  tag: string;
  shortDesc: string;
  client: string;
  platform: string;
  phId: string;
  tone: string;
  prompt: string;
  ratio: string;
};

const META: Record<string, { phId: string; tone: string; ratio: string; prompt: string }> = {
  thinkerslane: {
    phId: "case-thinkerslane",
    tone: "#bcd3ff",
    ratio: "4 / 3",
    prompt: "A laptop and tablet on a clean desk showing an online learning platform: a course dashboard with progress bars and a reading list. Light interface, cobalt blue accents, books softly visible in background. Realistic product mockup, no text, no logos. Aspect ratio 4:3, high resolution.",
  },
  suprokash: {
    phId: "case-suprokash",
    tone: "#c7b9ff",
    ratio: "4 / 3",
    prompt: "A smartphone showing a retail billing and inventory app with a clean product list, payment screen and stock counter. Modern mobile UI, lavender accent tones. Realistic product mockup on a light seamless background, no brand names, no logos. Aspect ratio 4:3, high resolution.",
  },
  "video-upload-optimization": {
    phId: "case-video",
    tone: "#c9f7fb",
    ratio: "4 / 3",
    prompt: "Two smartphones side by side: one showing a social video camera-roll grid, the other a smooth upload progress bar at 80% with a video thumbnail. Clean light interface, cobalt blue and coral accents. Realistic product mockup, no text, no logos. Aspect ratio 4:3, high resolution.",
  },
  "ai-mcp-travel-architecture": {
    phId: "case-travel",
    tone: "#dffe9e",
    ratio: "4 / 3",
    prompt: "A traveller in a bright airport terminal looking at a smartphone showing an AI trip-planner chat with a clean flight itinerary card. Large windows, plane softly visible, cobalt blue and chartreuse interface accents. Photorealistic editorial photograph, candid, no text, no logos. Aspect ratio 4:3, high resolution.",
  },
  "flipkart-academy-scoa": {
    phId: "case-flipkart",
    tone: "#ffd2d7",
    ratio: "4 / 3",
    prompt: "A wide monitor showing an enterprise LMS admin dashboard: a data table of learners, a sidebar with course modules, progress charts in cobalt blue. Over-the-shoulder editorial photograph, bright office, shallow depth of field, no readable brand names, no logos. Aspect ratio 4:3, high resolution.",
  },
  "keysale-pro": {
    phId: "case-keysale",
    tone: "#d2ffe8",
    ratio: "4 / 3",
    prompt: "A retail field representative holding a smartphone in a shop aisle showing an offline-ready orders and store-visit app, shelves softly blurred behind. Cobalt blue UI accents, clean interface, candid editorial photograph, natural light, no brand names, no logos. Aspect ratio 4:3, high resolution.",
  },
};

export type CaseStudyCard_ = CaseStudyCard;

export const CASE_CARDS: CaseStudyCard[] = caseStudies
  .filter((s) => s.slug !== "coming-soon")
  .map((s) => ({
    slug: s.slug,
    title: s.title,
    tag: s.tag ?? "Engineering",
    shortDesc: s.shortDesc ?? "",
    client: s.client ?? "",
    platform: Array.isArray(s.platform) ? s.platform[0] : (s.platform ?? ""),
    ...(META[s.slug] ?? {
      phId: `case-${s.slug}`,
      tone: "#dfe6ff",
      ratio: "4 / 3",
      prompt: "Product or engineering screenshot for this case study. Clean UI, cobalt blue accents, light background. Aspect ratio 4:3, high resolution.",
    }),
  }));

export const CASE_FILTERS = [
  "All",
  ...Array.from(new Set(CASE_CARDS.map((c) => c.tag))),
];

export const CASE_HERO = {
  crumbs: "Case studies",
  titleBefore: "Work that ",
  titleAccent: "ships.",
  titleAfter: "\nOutcomes that last.",
  lede: "Every engagement in our portfolio started with a real problem and ended with a system in production. No prototypes, no half-finished features — built, tested, and delivered.",
  stat1: { value: "6", label: "projects in production" },
  stat2: { value: "5+", label: "industry verticals" },
  stat3: { value: "100%", label: "client delivery rate" },
};

export const CASE_CTA = {
  titleBefore: "Build the ",
  titleAccent: "next one.",
  lede: "Tell us what you're trying to solve. We'll design and deliver the system around it.",
  primaryCta: "Start a project",
  secondaryCta: "Our edge",
};
