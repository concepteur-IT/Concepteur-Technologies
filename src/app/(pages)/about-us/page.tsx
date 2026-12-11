import { Metadata } from "next";
import AboutHero from "@/components/redesign/about-us/AboutHero";
import AboutStats from "@/components/redesign/about-us/AboutStats";
import AboutMission from "@/components/redesign/about-us/AboutMission";
import AboutJourney from "@/components/redesign/about-us/AboutJourney";
import AboutPhilosophy from "@/components/redesign/about-us/AboutPhilosophy";
import AboutCta from "@/components/redesign/about-us/AboutCta";

export const metadata: Metadata = {
  title: "About Us | Mission, Engineering Philosophy & Growth Story",
  description:
    "Learn about Concepteur Technologies - our mission, timeline journey, engineering philosophy, and expert software team driving enterprise digital transformation.",
  keywords: [
    "About Concepteur Technologies",
    "IT company history",
    "software engineering philosophy",
    "custom software development company",
    "enterprise IT transformation"
  ],
  alternates: {
    canonical: "/about-us",
  },
  openGraph: {
    title: "About Concepteur Technologies | Enterprise Engineering Leader",
    description:
      "Learn about Concepteur Technologies, our mission, journey, and the expert engineering team driving enterprise digital transformation.",
    url: "https://concepteurit.com/about-us",
    siteName: "Concepteur Technologies",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Concepteur Technologies | Enterprise Engineering Leader",
    description:
      "Learn about Concepteur Technologies, our mission, journey, and the expert engineering team driving enterprise digital transformation.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Concepteur Technologies",
  url: "https://concepteurit.com/about-us",
  description:
    "Learn about Concepteur Technologies, our mission, journey, and the expert engineering team driving enterprise digital transformation.",
  publisher: {
    "@type": "Organization",
    name: "Concepteur Technologies",
  },
};

export default function AboutPage() {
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
        <AboutHero />
        <AboutStats />
        <AboutMission />
        <AboutJourney />
        <AboutPhilosophy />
        <AboutCta />
      </main>
    </div>
  );
}
