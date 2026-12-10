import { Metadata } from "next";
import CaseHero from "@/components/redesign/case-studies/CaseHero";
import CaseGrid from "@/components/redesign/case-studies/CaseGrid";
import CaseCta from "@/components/redesign/case-studies/CaseCta";

export const metadata: Metadata = {
  title: "Case Studies | Engineering Portfolio",
  description:
    "Real systems built for real clients. Explore Concepteur Technologies' portfolio of production platforms, AI implementations, and enterprise engineering.",
  keywords: [
    "Case Studies",
    "Client Success Stories",
    "Software Portfolio",
    "AI Case Studies",
    "Enterprise Software Projects",
    "Concepteur Technologies portfolio",
  ],
  alternates: { canonical: "/case-studies" },
  openGraph: {
    title: "Case Studies | Concepteur Technologies",
    description:
      "Real systems built for real clients. Production platforms, AI implementations, and enterprise engineering.",
    url: "https://concepteurit.com/case-studies",
    siteName: "Concepteur Technologies",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies | Concepteur Technologies",
    description:
      "Real systems built for real clients. Production platforms, AI implementations, and enterprise engineering.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Case Studies",
  url: "https://concepteurit.com/case-studies",
  description:
    "Real systems built for real clients. Production platforms, AI implementations, and enterprise engineering.",
  publisher: { "@type": "Organization", name: "Concepteur Technologies" },
};

export default function Page() {
  return (
    <div className="rd">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a className="skip" href="#main">Skip to content</a>
      <main id="main">
        <CaseHero />
        <CaseGrid />
        <CaseCta />
      </main>
    </div>
  );
}
