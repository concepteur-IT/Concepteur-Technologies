import { servicesData } from "@/data/servicesData";
import { notFound } from "next/navigation";
import Link from "next/link";
import Ph from "@/components/redesign/ui/Ph";

export function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found | Concepteur Technologies" };
  const title = `${service.title} | Concepteur Technologies`;
  const description = service.shortDescription;
  return {
    title, description,
    keywords: [service.title, "Concepteur Technologies capabilities", "Enterprise software", "Custom engineering"],
    alternates: { canonical: `/capabilities/${service.slug}` },
    openGraph: { title, description, url: `https://concepteurit.com/capabilities/${service.slug}`, siteName: "Concepteur Technologies", type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

const CAP_META: Record<string, { tone: string; heroPrompt: string; artPrompt: string }> = {
  "ai-intelligent-automation": {
    tone: "#c7b9ff",
    heroPrompt: "Wide editorial photograph: two engineers at a bright open-plan workspace reviewing an AI workflow diagram on large monitors — node graphs and logic chains glowing on screens, natural window light, candid mid-conversation moment. No blue or lime clothing.",
    artPrompt: "A tall abstract sculpture of flowing cobalt blue ribbons converging into a bright chartreuse core, like data streams being focused into a single decision. Soft studio light, minimal, lots of negative space. 3D render style.",
  },
  "next-gen-web-platforms": {
    tone: "#f6ffc2",
    heroPrompt: "Editorial wide shot: a designer and an engineer at an L-shaped desk with a large monitor showing a web platform in progress — clean component library, responsive breakpoint previews, natural daylight. Candid, no blue or lime clothing.",
    artPrompt: "A modern business web platform shown across a laptop and tablet side by side — the same responsive layout on both, clean light interface with cobalt buttons and simple charts, slight angle, studio background. UI mockup style.",
  },
  "cross-platform-mobile-apps": {
    tone: "#efe9ff",
    heroPrompt: "Editorial photograph: a product designer testing a mobile app on two devices simultaneously — iOS and Android on a clean desk, sticky notes on a whiteboard showing user journey maps, warm natural light. No blue or lime clothing.",
    artPrompt: "Two smartphones standing at a slight angle next to each other, both showing the same polished app home screen with cards and bottom tab bar, cobalt blue accents, clean studio background. UI mockup style.",
  },
  "api-first-backend-architecture": {
    tone: "#bdf3f8",
    heroPrompt: "Wide editorial: an engineer at a large monitor showing API documentation and a system architecture diagram — clean terminal panels, database schemas, natural office light, candid focused moment. No blue or lime clothing.",
    artPrompt: "A stack of translucent rounded data layers and cylinder database shapes connected by thin glowing vertical lines of light, arranged like an exploded architecture diagram. Clean studio background, cobalt and chartreuse accents. 3D render style.",
  },
  "cloud-infrastructure": {
    tone: "#d2ffe8",
    heroPrompt: "Wide editorial: a DevOps engineer reviewing a cloud monitoring dashboard — green status indicators, deployment pipeline visualizations, infrastructure diagrams on large screens, bright modern office. No blue or lime clothing.",
    artPrompt: "One large smooth white cloud-shaped platform holding neat rows of small server racks, with a ring of tiny glowing cobalt lights orbiting it. Simple, clean, isometric view, minimal studio background. 3D render style.",
  },
  "product-ui-ux-design": {
    tone: "#ffeac3",
    heroPrompt: "Editorial photograph of a designer's studio: a designer at a large monitor showing a UI design system, paper wireframe sketches pinned nearby, colour swatches in cobalt blue, chartreuse, lavender and coral on the desk, warm natural window light. No blue or lime clothing.",
    artPrompt: "A designer's desk seen from above: paper wireframe sketches, a tablet showing a UI design in progress, a stylus, and a small set of colour swatches in cobalt blue, chartreuse, lavender and coral. Clean editorial overhead shot. Photo style.",
  },
};

const DEFAULT_META = {
  tone: "#dce6ff",
  heroPrompt: "Wide editorial photograph of an engineering team collaborating in a modern open-plan office, reviewing system diagrams on large monitors, natural daylight. No blue or lime clothing.",
  artPrompt: "Abstract geometric composition of interlocking software modules in cobalt blue and chartreuse on a clean studio background. 3D render style.",
};

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) notFound();

  const meta = CAP_META[service.slug] ?? DEFAULT_META;
  const words = service.title.split(" ");
  const titleHead = words.slice(0, -1).join(" ");
  const titleTail = words.slice(-1)[0];

  return (
    <div className="rd">
      <a className="skip" href="#main">Skip to content</a>
      <main id="main">

        {/* ── Hero: left text + right 4:3 image ─────────────── */}
        <section className="hero cap-hero" id="top">
          <div className="wrap">
            <p className="crumbs">
              <Link href="/">Home</Link> <span>/</span>{" "}
              <Link href="/#capabilities">Capabilities</Link> <span>/</span>{" "}
              {service.title}
            </p>
            <div className="cap-hero-wrap">
              <div className="cap-hero-left">
                <h1>{titleHead} <em>{titleTail}</em></h1>
                <div className="hero-actions">
                  <a className="btn btn--solid" href="#features">
                    How we deliver <i className="arr" />
                  </a>
                  <a className="btn btn--line" href="#contact">Work with us</a>
                </div>
                {service.stats && service.stats.length > 0 && (
                  <div className="cap-hero-stat-row">
                    {service.stats.map((s, i) => (
                      <div className="cap-hero-stat" key={i}>
                        <b>{s.value.replace("+", "")}<i>+</i></b>
                        <span>{s.label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="cap-hero-ph">
                <Ph
                  id={`cap-hero-${service.slug}`}
                  tone={meta.tone}
                  alt={service.title}
                  ratio="4 / 3"
                  sizes="(max-width: 980px) 100vw, 44vw"
                  priority
                >
                  <div className="ph-in">
                    <strong>Image prompt</strong>
                    <span>{meta.heroPrompt}</span>
                  </div>
                </Ph>
              </div>
            </div>
          </div>
        </section>

        {/* ── Features: ink bg, sticky label + scrolling list ── */}
        <section className="cap-features" id="features">
          <div className="wrap">
            <div className="cap-features-in">
              <div className="cap-features-label">
                <h2>How we <em>deliver.</em></h2>
                <p>{service.fullDescription}</p>
              </div>
              <ol className="cap-feat-list">
                {service.features.map((f, i) => (
                  <li className="cap-feat-item" key={i}>
                    <span className="cap-feat-num">0{i + 1}</span>
                    <div className="cap-feat-body">
                      <h3>{f}</h3>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ── Impact: 2×2 benefit tiles on paper ───────────── */}
        <section className="section cap-impact" id="impact">
          <div className="wrap">
            <div className="cap-impact-top">
              <h2>What this capability <em>delivers.</em></h2>
              <p className="lede">Outcomes our clients measure after we ship.</p>
            </div>
            <div className="cap-benefit-grid">
              {service.benefits.map((b, i) => (
                <div className="cap-benefit-tile" key={i}>
                  <span className="cap-benefit-idx">0{i + 1}</span>
                  <p>{b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Projects ──────────────────────────────────────── */}
        {service.projects && service.projects.length > 0 && (
          <section className="section inds cap-projects" id="work">
            <div className="wrap">
              <div className="head">
                <h2>Shipped for clients who <em>depend</em> on it.</h2>
                <p className="lede">A sample of what we have built and supported in this space.</p>
              </div>
              <div className="ind-grid">
                {service.projects.map((proj, i) => (
                  <div className={`ind${i === 0 ? " ind--lead" : ""}`} key={i}>
                    <Ph
                      id={`cap-proj-${service.slug}-${i}`}
                      tone={meta.tone}
                      alt={proj.title}
                      ratio={i === 0 ? undefined : "11 / 8"}
                      sizes={i === 0 ? "(max-width: 980px) 100vw, 55vw" : "(max-width: 980px) 100vw, 30vw"}
                    >
                      <div className="ph-in">
                        <strong>Image prompt</strong>
                        <span>
                          {proj.title} for {proj.client}: {proj.description} Realistic editorial screenshot or product photo, cobalt and chartreuse accents, clean modern interface.
                        </span>
                      </div>
                    </Ph>
                    <div className="txt">
                      <span className="lab">{proj.client}</span>
                      <h3>{proj.title}</h3>
                      <p>{proj.description}</p>
                      {proj.link ? (
                        <Link className="more" href={proj.link}>View case study</Link>
                      ) : (
                        <span className="more">View case study</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── CTA ───────────────────────────────────────────── */}
        <section className="join cap-cta" id="contact">
          <div className="wrap">
            <div className="join-in cap-cta-in">
              <div>
                <h2>Ready to build <em>something real?</em></h2>
                <p className="lede">Tell us what you need. We'll tell you exactly what it takes.</p>
              </div>
              <div className="hero-actions">
                <Link className="btn btn--solid" href="/contact">
                  Start a project <i className="arr" />
                </Link>
                <Link className="btn btn--line cap-cta-line" href="/case-studies">
                  See our work
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
