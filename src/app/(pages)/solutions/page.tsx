import { Metadata } from "next";
import SolutionsHero from "@/components/redesign/solutions/SolutionsHero";
import DigitalTransformSection from "@/components/redesign/solutions/DigitalTransformSection";
import AiAdoptionSection from "@/components/redesign/solutions/AiAdoptionSection";
import ProcessAutoSection from "@/components/redesign/solutions/ProcessAutoSection";
import LegacyModernSection from "@/components/redesign/solutions/LegacyModernSection";
import PerformanceSection from "@/components/redesign/solutions/PerformanceSection";
import SolutionsCta from "@/components/redesign/solutions/SolutionsCta";

export const metadata: Metadata = {
  title: "Enterprise Solutions | Digital Transformation & AI Adoption",
  description:
    "Transform complexity into scalable advantage with Concepteur Technologies. Enterprise digital transformation, AI adoption, process automation, and legacy modernization.",
  keywords: [
    "enterprise software solutions",
    "digital transformation company",
    "AI adoption framework",
    "process automation services",
    "legacy system modernization",
    "cloud migration solutions",
    "Concepteur Technologies solutions"
  ],
  alternates: {
    canonical: "/solutions",
  },
  openGraph: {
    title: "Enterprise Digital Solutions | Concepteur Technologies",
    description:
      "Transform complexity into scalable advantage. Enterprise digital transformation, AI adoption, process automation, and legacy modernization.",
    url: "https://concepteurit.com/solutions",
    siteName: "Concepteur Technologies",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Digital Solutions | Concepteur Technologies",
    description:
      "Transform complexity into scalable advantage. Enterprise digital transformation, AI adoption, process automation, and legacy modernization.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Enterprise Digital Solutions",
  provider: {
    "@type": "Organization",
    name: "Concepteur Technologies",
  },
  description:
    "Digital transformation, AI adoption, process automation, and legacy modernization solutions engineered for scalable performance.",
};

export default function SolutionsPage() {
  return (
    <div className="rd">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <main id="main">
        <SolutionsHero />
        <DigitalTransformSection />
        <AiAdoptionSection />
        <ProcessAutoSection />
        <LegacyModernSection />
        <PerformanceSection />
        <SolutionsCta />
      </main>
    </div>
  );
}
