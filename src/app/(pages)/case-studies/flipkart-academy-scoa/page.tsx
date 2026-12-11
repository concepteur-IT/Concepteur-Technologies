import { Metadata } from "next";
import FlipkartCaseStudyClient from "./client";

export const metadata: Metadata = {
  title: "Case Study: Enterprise Supply Chain Academy LMS",
  description:
    "Delivered a mission-critical learning management system for a large-scale Supply Chain Operations Academy. Node.js backend and high-performance Next.js frontend by Concepteur Technologies.",
  keywords: [
    "Enterprise LMS case study",
    "Supply Chain Academy EdTech",
    "Node.js backend learning management",
    "Next.js enterprise LMS",
    "Concepteur Technologies case study"
  ],
  alternates: {
    canonical: "/case-studies/flipkart-academy-scoa",
  },
  openGraph: {
    title: "Enterprise Supply Chain Academy LMS | Concepteur Technologies Case Study",
    description:
      "Enterprise LMS backend & frontend architecture for a large-scale Supply Chain Operations Academy.",
    url: "https://concepteurit.com/case-studies/flipkart-academy-scoa",
    siteName: "Concepteur Technologies",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Supply Chain Academy LMS | Concepteur Technologies",
    description:
      "Enterprise LMS backend & frontend architecture for a large-scale Supply Chain Operations Academy.",
  },
};

export default function Page() {
  return <FlipkartCaseStudyClient />;
}
