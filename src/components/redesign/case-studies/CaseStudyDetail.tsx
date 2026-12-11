"use client";

import Link from "next/link";
import Ph from "@/components/redesign/ui/Ph";
import TechTag from "./TechTag";

type Solution = { title: string; points: string[] };
type ArchImpact = { objective: string[]; strategic: string[] };
type AiValidation = { description: string; modelsIntegrated: string[] };
type PhaseComparison = { phase1: string; phase2: string };

interface CaseStudy {
  slug: string;
  title: string;
  tag?: string;
  shortDesc?: string;
  client?: string;
  platform?: string;
  role?: string;
  results?: Record<string, string>;
  overview?: string;
  challenge?: string[];
  solution?: Solution[];
  stack?: string | string[];
  architecturalImpact?: ArchImpact;
  aiValidation?: AiValidation;
  phaseComparison?: PhaseComparison;
  country?: string;
  domain?: string;
}

interface Meta {
  tone: string;
  heroPrompt: string;
  h1: string;
  h1em: string;
}

const META: Record<string, Meta> = {
  thinkerslane: {
    tone: "#c7b9ff",
    heroPrompt: "Modern EdTech dashboard on a laptop screen, clean UI showing student progress charts and learning paths, educator reviewing analytics, soft office lighting, editorial photography",
    h1: "Education, engineered",
    h1em: "for scale.",
  },
  suprokash: {
    tone: "#bdf3f8",
    heroPrompt: "Retail bookstore POS app on a tablet at a shop counter, billing interface with inventory list, warm bookstore lighting, real-world editorial feel",
    h1: "Retail operations,",
    h1em: "simplified.",
  },
  "video-upload-optimization": {
    tone: "#f6ffc2",
    heroPrompt: "Server infrastructure visualization showing video upload pipeline, AWS cloud nodes and data flow diagram, dark technical environment with glowing connection lines, editorial tech photography",
    h1: "Video at scale,",
    h1em: "without the pain.",
  },
  "ai-mcp-travel-architecture": {
    tone: "#c7b9ff",
    heroPrompt: "Abstract visualization of AI travel agent orchestrating MCP tools, flight booking interface on screen, clean dark dashboard with data nodes, editorial photography",
    h1: "Travel infrastructure,",
    h1em: "AI-native.",
  },
  "flipkart-academy-scoa": {
    tone: "#c7d4ff",
    heroPrompt: "Enterprise LMS dashboard on a large monitor, course management interface with student analytics, modern office setting, clean blue UI, editorial corporate photography",
    h1: "LMS at enterprise",
    h1em: "scale.",
  },
  "keysale-pro": {
    tone: "#d2ffe8",
    heroPrompt: "Field sales rep holding iPhone showing React Native app inside a retail store, offline sync indicator visible, natural store lighting, editorial photography",
    h1: "Offline-first retail,",
    h1em: "built for the field.",
  },
};

export default function CaseStudyDetail({ study }: { study: CaseStudy }) {
  const meta = META[study.slug] ?? { tone: "#e8e8e8", heroPrompt: "", h1: study.title, h1em: "" };
  const solutions = (study.solution ?? []) as Solution[];
  const arch = study.architecturalImpact as ArchImpact | undefined;
  const aiVal = study.aiValidation as AiValidation | undefined;
  const phase = study.phaseComparison as PhaseComparison | undefined;
  const stackArr = Array.isArray(study.stack)
    ? study.stack
    : study.stack
    ? study.stack.split(",").map((s) => s.trim()).filter(Boolean)
    : [];

  return (
    <div className="rd">
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="cs-hero section" id="top">
        <div className="wrap">
          <p className="crumbs">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/case-studies">Case Studies</Link>
            <span>/</span>
            <span>{study.title}</span>
          </p>

          <div className="cs-hero-grid">
            <div className="cs-hero-left">
              {study.tag && <span className="cs-tag">{study.tag}</span>}
              <h1>
                {meta.h1}<br />
                {meta.h1em && <em>{meta.h1em}</em>}
              </h1>
              {study.shortDesc && <p className="lede">{study.shortDesc}</p>}

              <div className="cs-meta-row">
                {study.client && (
                  <div className="cs-meta-item">
                    <span>Client</span>
                    <strong>{study.client}</strong>
                  </div>
                )}
                {study.platform && (
                  <div className="cs-meta-item">
                    <span>Platform</span>
                    <strong>{study.platform}</strong>
                  </div>
                )}
                {study.role && (
                  <div className="cs-meta-item">
                    <span>Role</span>
                    <strong>{study.role}</strong>
                  </div>
                )}
                {(study as any).country && (
                  <div className="cs-meta-item">
                    <span>Country</span>
                    <strong>{(study as any).country}</strong>
                  </div>
                )}
              </div>
            </div>

            <div className="cs-hero-ph">
              <Ph id={`cs-${study.slug}-hero`} tone={meta.tone} alt={study.title} ratio="4 / 5">
                <div className="ph-in">
                  <strong>Image prompt</strong>
                  <span>{meta.heroPrompt}</span>
                </div>
              </Ph>
            </div>
          </div>

          {study.results && (
            <div className="cs-stats">
              {Object.entries(study.results).map(([k, v]) => (
                <div className="cs-stat" key={k}>
                  <b>{v}</b>
                  <span>{k.replace(/([A-Z])/g, " $1").trim()}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Overview ──────────────────────────────────────────────── */}
      {study.overview && (
        <section className="cs-overview section">
          <div className="wrap">
            <div className="cs-overview-in">
              <div className="cs-ov-label">
                <span>Overview</span>
              </div>
              <blockquote className="cs-ov-quote">{study.overview}</blockquote>
            </div>
          </div>
        </section>
      )}

      {/* ── Phase Comparison (AI travel only) ─────────────────────── */}
      {phase && (
        <section className="cs-phase section section--paper">
          <div className="wrap">
            <div className="cs-sec-head">
              <h2>Two phases,<br /><em>one transformation.</em></h2>
            </div>
            <div className="cs-phase-grid">
              <div className="cs-phase-card cs-phase-card--muted">
                <span className="cs-phase-label">Phase 1</span>
                <p>{phase.phase1.replace(/\*\*/g, "")}</p>
              </div>
              <div className="cs-phase-card cs-phase-card--active">
                <span className="cs-phase-label">Phase 2 <em>Current</em></span>
                <p>{phase.phase2}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Challenges ────────────────────────────────────────────── */}
      {study.challenge && study.challenge.length > 0 && (
        <section className="cs-challenges section section--paper" id="challenges">
          <div className="wrap">
            <div className="cs-sec-head">
              <h2>What we were<br /><em>up against.</em></h2>
              <p className="lede cs-sec-lede">The realities that shaped every architecture decision.</p>
            </div>
            <ol className="cs-chal-list">
              {study.challenge.map((chal, i) => (
                <li key={i} className="cs-chal-item">
                  <span className="cs-chal-num">0{i + 1}</span>
                  <p>{chal}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── AI Validation (travel only) ───────────────────────────── */}
      {aiVal && (
        <section className="cs-ai-val section">
          <div className="wrap">
            <div className="cs-ai-val-in">
              <div className="cs-ai-left">
                <h2>Validated across<br /><em>5+ AI platforms.</em></h2>
                <p>{aiVal.description}</p>
              </div>
              <div className="cs-ai-models">
                {aiVal.modelsIntegrated.map((m, i) => (
                  <span key={i} className="cs-ai-model">{m}</span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Solutions ─────────────────────────────────────────────── */}
      {solutions.length > 0 && (
        <section className="cs-solutions section" id="solutions">
          <div className="wrap">
            <div className="cs-sec-head">
              <h2>How we <em>solved it.</em></h2>
            </div>
            <div className={`cs-sol-grid cs-sol-grid--${solutions.length <= 3 ? "3" : "2"}`}>
              {solutions.map((sol, i) => (
                <div className="cs-sol-card" key={i}>
                  <span className="cs-sol-idx">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{sol.title}</h3>
                  <ul className="cs-sol-pts">
                    {sol.points.map((pt, j) => (
                      <li key={j}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Architecture impact ───────────────────────────────────── */}
      {arch && (
        <section className="cs-arch-band section" id="architecture">
          <div className="wrap">
            <div className="cs-arch-in">
              <div className="cs-arch-left">
                <h2>Engineering<br /><em>impact.</em></h2>
                <p>Measured in both objective outcomes and strategic value.</p>
              </div>
              <div className="cs-arch-cols">
                <div className="cs-arch-col">
                  <h3>Objective</h3>
                  <ul>
                    {arch.objective.map((o, i) => <li key={i}>{o}</li>)}
                  </ul>
                </div>
                <div className="cs-arch-col">
                  <h3>Strategic</h3>
                  <ul>
                    {arch.strategic.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Tech Stack ────────────────────────────────────────────── */}
      {stackArr.length > 0 && (
        <section className="cs-stack section" id="stack">
          <div className="wrap">
            <div className="cs-stack-in">
              <div className="cs-stack-head">
                <div className="cs-stack-left">
                  <h2>The <em>stack.</em></h2>
                  <p>Technologies chosen to solve this problem reliably in production.</p>
                </div>
                <span className="cs-stack-count">{String(stackArr.length).padStart(2, "0")}</span>
              </div>
              <div className="cs-stack-tags">
                {stackArr.map((tech, i) => (
                  <TechTag key={i} name={tech} />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <section className="join section">
        <div className="wrap">
          <div className="join-in">
            <div>
              <h2>Have a challenge<br />like <em>this one?</em></h2>
              <p className="lede">We build systems that scale — web, mobile, AI, or infrastructure.</p>
            </div>
            <div className="hero-actions">
              <Link href="/#contact" className="btn btn--solid">Start a conversation</Link>
              <Link href="/case-studies" className="btn btn--line">All case studies</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
