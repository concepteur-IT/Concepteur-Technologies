import { Metadata } from "next";
import WhoHero from "@/components/redesign/who-we-are/WhoHero";
import StorySection from "@/components/redesign/who-we-are/StorySection";
import LeadershipSection from "@/components/redesign/who-we-are/LeadershipSection";
import TeamSection from "@/components/redesign/who-we-are/TeamSection";
import CultureSection from "@/components/redesign/who-we-are/CultureSection";
import JoinSection from "@/components/redesign/who-we-are/JoinSection";

export const metadata: Metadata = {
  title: "Who We Are | Our Team & Engineering Culture",
  description:
    "Meet the minds behind Concepteur Technologies. A collective of engineers, designers, and strategists building resilient digital infrastructure and premium software.",
  keywords: [
    "Concepteur Technologies team",
    "software engineering team",
    "tech leaders India",
    "software developers West Bengal",
    "engineering culture"
  ],
  alternates: {
    canonical: "/who-we-are",
  },
  openGraph: {
    title: "Who We Are | Concepteur Technologies",
    description:
      "A collective of engineers, designers, and strategists committed to building resilient digital infrastructure and premium user experiences.",
    url: "https://concepteurit.com/who-we-are",
    siteName: "Concepteur Technologies",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Who We Are | Concepteur Technologies",
    description:
      "A collective of engineers, designers, and strategists committed to building resilient digital infrastructure and premium user experiences.",
  },
};

export default function Page() {
  return (
    <div className="rd">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <main id="main">
        <WhoHero />
        <StorySection />
        <LeadershipSection />
        <TeamSection />
        <CultureSection />
        <JoinSection />
      </main>
    </div>
  );
}
