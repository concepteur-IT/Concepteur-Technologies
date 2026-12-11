import { Metadata } from "next";
import EdgeHero from "@/components/redesign/our-edge/EdgeHero";
import FoundationSection from "@/components/redesign/our-edge/FoundationSection";
import MultiplierSection from "@/components/redesign/our-edge/MultiplierSection";
import ScaleSection from "@/components/redesign/our-edge/ScaleSection";
import IntelligentSection from "@/components/redesign/our-edge/IntelligentSection";
import StandardsSection from "@/components/redesign/our-edge/StandardsSection";
import EvolutionSection from "@/components/redesign/our-edge/EvolutionSection";
import EdgeCta from "@/components/redesign/our-edge/EdgeCta";

export const metadata: Metadata = {
  title: "Our Edge | Engineering Discipline & AI-Enhanced Delivery",
  description:
    "Concepteur Technologies architects systems before automating them. Human-led engineering, enhanced by AI — not replaced by it.",
  keywords: [
    "Our Edge",
    "Engineering discipline",
    "AI-enhanced delivery",
    "Software architecture",
    "Concepteur Technologies"
  ],
  alternates: {
    canonical: "/our-edge",
  },
  openGraph: {
    title: "Our Edge | Concepteur Technologies",
    description:
      "We architect systems before we automate them. Human expertise sets the foundation; AI multiplies our output.",
    url: "https://concepteurit.com/our-edge",
    siteName: "Concepteur Technologies",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Edge | Concepteur Technologies",
    description:
      "We architect systems before we automate them. Human expertise sets the foundation; AI multiplies our output.",
  },
};

export default function Page() {
  return (
    <div className="rd">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <main id="main">
        <EdgeHero />
        <FoundationSection />
        <MultiplierSection />
        <ScaleSection />
        <IntelligentSection />
        <StandardsSection />
        <EvolutionSection />
        <EdgeCta />
      </main>
    </div>
  );
}
