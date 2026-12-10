"use client";

import { caseStudies } from "@/data/case-studies";
import CaseStudyDetail from "@/components/redesign/case-studies/CaseStudyDetail";

export default function KeysaleProClient() {
  const study = caseStudies.find((c) => c.slug === "keysale-pro");
  if (!study) return null;
  return <CaseStudyDetail study={study as any} />;
}
