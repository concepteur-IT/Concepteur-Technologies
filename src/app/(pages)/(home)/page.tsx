import HeroSection from "@/components/redesign/home/HeroSection";
import ClientStrip from "@/components/redesign/home/ClientStrip";
import CapabilitiesSection from "@/components/redesign/home/CapabilitiesSection";
import NumbersSection from "@/components/redesign/home/NumbersSection";
import WorkSection from "@/components/redesign/home/WorkSection";
import AISection from "@/components/redesign/home/AISection";
import ProcessSection from "@/components/redesign/home/ProcessSection";
import PeopleSection from "@/components/redesign/home/PeopleSection";
import StackSection from "@/components/redesign/home/StackSection";
import VoicesSection from "@/components/redesign/home/VoicesSection";
import FaqSection from "@/components/redesign/home/FaqSection";
import ContactSection from "@/components/redesign/home/ContactSection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Concepteur Technologies | Enterprise AI & Software Engineering Company",
  description:
    "Engineering-led AI technology company delivering scalable systems, intelligent automation, custom software, and enterprise-grade digital solutions.",
  keywords: [
    "Concepteur Technologies",
    "Enterprise AI engineering",
    "Software Development Company",
    "Digital Transformation Solutions",
    "Custom Software India",
    "AI Adoption Framework",
    "Full Stack Web Development",
    "Cloud Architecture Services"
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Concepteur Technologies | Enterprise AI & Software Engineering",
    description:
      "Engineering-led AI technology company delivering scalable systems, intelligent automation, and enterprise-grade digital solutions.",
    url: "https://concepteurit.com",
    siteName: "Concepteur Technologies",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Concepteur Technologies | Enterprise AI & Software Engineering",
    description:
      "Engineering-led AI technology company delivering scalable systems, intelligent automation, and enterprise-grade digital solutions.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Concepteur Technologies",
  url: "https://concepteurit.com",
  description:
    "Engineering-led AI technology company delivering scalable systems, intelligent automation, and enterprise-grade digital solutions.",
  publisher: {
    "@type": "Organization",
    name: "Concepteur Technologies",
    url: "https://concepteurit.com",
  },
};

const page = () => {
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
        <HeroSection />
        <ClientStrip />
        <CapabilitiesSection />
        <NumbersSection />
        <WorkSection />
        <AISection />
        <ProcessSection />
        <PeopleSection />
        <StackSection />
        <VoicesSection />
        <FaqSection />
        <ContactSection />
      </main>
    </div>
  );
};

export default page;
