"use client";

import Link from "next/link";
import {
  BookOpen,
  Users,
  Bell,
  ShieldCheck,
  BarChart2,
  Layers,
  ClipboardList,
  Zap,
} from "lucide-react";
import Ph from "@/components/redesign/ui/Ph";
import TechTag from "@/components/redesign/case-studies/TechTag";
import { caseStudies } from "@/data/case-studies";

const FEATURES = [
  { icon: BookOpen,      title: "Dynamic Course Builder",       desc: "Multi-step form workflow for creating courses, modules, lessons, and assessments — including drag-and-drop question ordering." },
  { icon: Users,         title: "Learner Dashboard",            desc: "Resume-anywhere video progress, interactive quizzes, downloadable resources, and real-time progress bars." },
  { icon: Bell,          title: "Multi-Channel Notifications",  desc: "BullMQ worker architecture offloads Email, WhatsApp, and SMS — OTPs are prioritized, all messages logged." },
  { icon: ShieldCheck,   title: "Dual-Tier Auth & RBAC",        desc: "JWT + OTP student auth and a full Role-Based Access Control system for administrators, with Redis session invalidation." },
  { icon: BarChart2,     title: "Analytics & Reporting",        desc: "Recharts dashboards surface completion rates, scores, and cohort growth. CSV export for offline analysis." },
  { icon: Layers,        title: "High-Concurrency Exam Engine", desc: "Exam windows with thousands of concurrent users handled via Redis queuing and BullMQ — no database locks." },
  { icon: ClipboardList, title: "Audit & Compliance Trails",    desc: "Every admin action, student activity, and notification dispatched is logged in dedicated audit tables." },
  { icon: Zap,           title: "Virtual Data Tables",          desc: "TanStack React Table with server-side pagination renders thousands of records at 60fps — no DOM freeze." },
];

const STACK = [
  "Next.js (v16)", "React 19", "Node.js (v22+)", "Express 5",
  "PostgreSQL 16+", "Redis 7+", "BullMQ", "Tailwind CSS v4",
  "Zustand", "React Hook Form", "Zod", "TanStack React Table",
  "Recharts", "Framer Motion", "@dnd-kit", "Sharp",
];

const TIMELINE = [
  { label: "Month 1", title: "Discovery & Architecture", desc: "Finalized API contracts, defined the UI/UX design system, and set up the Next.js repository with CI/CD pipelines." },
  { label: "Month 2–3", title: "Core Learner Portal", desc: "Authentication, the primary dashboard, course consumption interfaces, video player integration." },
  { label: "Month 4", title: "Admin Portal & Workflows", desc: "Heavy admin tools, data tables, the course builder, and the assessment engine." },
  { label: "Month 5", title: "Polish, Optimization & UAT", desc: "Performance tuning (Core Web Vitals), cross-browser testing, edge case fixes, and User Acceptance Testing." },
];

export default function FlipkartCaseStudyClient() {
  const study = caseStudies.find((c) => c.slug === "flipkart-academy-scoa");
  if (!study) return null;

  const solutions = (study.solution ?? []) as Array<{ title: string; points: string[] }>;
  const frontendChallenges = (study as any).frontendChallenges as Array<{ title: string; issue: string; solution: string }> | undefined;

  return (
    <div className="rd">

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="scoa-hero section" id="top">
        <div className="wrap">
          <p className="crumbs">
            <Link href="/">Home</Link><span>/</span>
            <Link href="/case-studies">Case Studies</Link><span>/</span>
            <span>Supply Chain Academy LMS</span>
          </p>

          <div className="scoa-hero-grid">
            <div className="scoa-hero-left">
              <span className="cs-tag">Enterprise LMS · EdTech</span>
              <h1>LMS at enterprise<br /><em>scale.</em></h1>
              <p className="lede">A complete Learning Management System for a large-scale Supply Chain Operations Academy — built from scratch in 5 months, handling high-concurrency exams, multi-channel notifications, and a full course lifecycle.</p>

              <div className="scoa-spec">
                <div><span>Platform</span><strong>Next.js + Node.js</strong></div>
                <div><span>Database</span><strong>PostgreSQL + Redis</strong></div>
                <div><span>Delivery</span><strong>5 Months</strong></div>
                <div><span>Scale</span><strong>High Concurrency</strong></div>
              </div>
            </div>

            <div className="scoa-hero-visual">
              <Ph
                id="cs-scoa-dashboard"
                tone="#1a1f3c"
                alt="Supply Chain Academy LMS admin dashboard"
                ratio="4 / 3"
              >
                <div className="ph-in">
                  <strong>Image prompt</strong>
                  <span>Enterprise LMS admin dashboard on a large monitor showing course management table, learner analytics charts, blue and white UI, modern office, editorial corporate photography</span>
                </div>
              </Ph>
              <div className="scoa-hero-float">
                <Ph
                  id="cs-scoa-learner"
                  tone="#2d3561"
                  alt="Learner dashboard on tablet"
                  ratio="3 / 4"
                >
                  <div className="ph-in">
                    <strong>Image prompt</strong>
                    <span>Learner dashboard on tablet showing course progress bar, video lesson, blue accent UI, clean minimal EdTech interface, editorial photography</span>
                  </div>
                </Ph>
              </div>
            </div>
          </div>

          <div className="cs-stats">
            <div className="cs-stat"><b>5 Months</b><span>End-to-end delivery</span></div>
            <div className="cs-stat"><b>High Concurrency</b><span>Exam engine scale</span></div>
            <div className="cs-stat"><b>Near-perfect</b><span>Uptime</span></div>
            <div className="cs-stat"><b>16 Technologies</b><span>In the stack</span></div>
          </div>
        </div>
      </section>

      {/* ── 01 Overview ──────────────────────────────────────────── */}
      <section className="section">
        <div className="wrap">
          <div className="scoa-over">
            <div>
              <p className="sk-kicker">01 — Overview</p>
              <h2 className="sk-h">An entire LMS,<br /><em>built in five months.</em></h2>
              <p className="sk-p">We were brought in to design and build the entire core infrastructure of a modern Learning Management System for a large-scale Supply Chain Operations Academy. No prior codebase. No shortcuts.</p>
              <p className="sk-p">In five months, we delivered a production-ready platform handling everything from student onboarding and dynamic enrollments to high-concurrency exam processing, automated notifications, and a full administrative portal with analytics.</p>
            </div>
            <Ph
              id="cs-scoa-overview"
              tone="#e8ecff"
              alt="Instructor using the course builder"
              ratio="4 / 5"
            >
              <div className="ph-in">
                <strong>Image prompt</strong>
                <span>Instructor at a desk using a laptop showing an LMS course builder interface with drag-and-drop module ordering, clean office lighting, editorial photography</span>
              </div>
            </Ph>
          </div>
        </div>
      </section>

      {/* ── 02 Challenges ────────────────────────────────────────── */}
      <section className="section section--paper" id="challenges">
        <div className="wrap">
          <p className="sk-kicker">02 — Challenges</p>
          <h2 className="sk-h">Six hard problems,<br /><em>one platform.</em></h2>
          <div className="scoa-chal-grid">
            {(study.challenge ?? []).map((chal, i) => (
              <div className="scoa-chal-card" key={i}>
                <span className="scoa-chal-n">0{i + 1}</span>
                <p>{chal}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 03 Architecture bento ────────────────────────────────── */}
      <section className="scoa-arch section" id="architecture">
        <div className="wrap">
          <p className="sk-kicker">03 — Architecture</p>
          <h2 className="sk-h">Layered by design,<br /><em>resilient by default.</em></h2>
          <p className="sk-p sk-p--wide">The backend is built on a strict Controller → Service → Repository → Model pattern for testability. Every third-party dependency is decoupled behind a queue so a provider outage never breaks the user experience.</p>

          <div className="sk-bento" style={{ marginTop: "clamp(32px,4vw,56px)" }}>
            <div className="sk-b sk-b--img">
              <Ph
                id="cs-scoa-arch"
                tone="#0d1035"
                alt="Architecture diagram"
                ratio="4 / 3"
              >
                <div className="ph-in">
                  <strong>Image prompt</strong>
                  <span>Clean enterprise architecture diagram showing Next.js frontend connected to Node.js API layer, PostgreSQL database, Redis cache, and BullMQ worker queues with arrows, dark navy background, blue accent, minimal vector style</span>
                </div>
              </Ph>
            </div>
            <div className="sk-b">
              <h3>Node.js + Express 5</h3>
              <p>Non-blocking I/O on Node v22+ with Express 5 for fast, layered RESTful APIs with full ACID compliance via PostgreSQL 16+.</p>
            </div>
            <div className="sk-b">
              <h3>Redis + BullMQ queues</h3>
              <p>All notifications — Email, WhatsApp, SMS — are offloaded to workers. OTPs are prioritized. Failed jobs retry with exponential backoff.</p>
            </div>
            <div className="sk-b">
              <h3>Stateless JWT auth</h3>
              <p>Student module uses JWT access tokens + OTP verification. Admins get a full RBAC system. Redis handles real-time session invalidation.</p>
            </div>
            <div className="sk-b sk-b--hi">
              <h3>Near-perfect uptime under load</h3>
              <p>Exam windows with thousands of concurrent users are queued through Redis — no database locks, no server crashes, no blocked sessions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 04 Frontend challenges ───────────────────────────────── */}
      {frontendChallenges && frontendChallenges.length > 0 && (
        <section className="section" id="frontend">
          <div className="wrap">
            <p className="sk-kicker">04 — Frontend Engineering</p>
            <h2 className="sk-h">Two tricky UI problems,<br /><em>solved cleanly.</em></h2>
            <div className="scoa-fe-grid">
              {frontendChallenges.map((fc, i) => (
                <div className="scoa-fe-card" key={i}>
                  <span className="scoa-fe-n">0{i + 1}</span>
                  <h3>{fc.title.replace(/^Challenge \d+:\s*/i, "")}</h3>
                  <div className="scoa-fe-row">
                    <div>
                      <span className="scoa-fe-label">The issue</span>
                      <p>{fc.issue}</p>
                    </div>
                    <div>
                      <span className="scoa-fe-label">The fix</span>
                      <p>{fc.solution}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── 05 Features rail ─────────────────────────────────────── */}
      <section className="section section--paper" id="features">
        <div className="wrap">
          <p className="sk-kicker">05 — Features</p>
          <h2 className="sk-h">Everything a learning<br /><em>platform needs.</em></h2>
        </div>
        <div className="sk-rail" tabIndex={0} aria-label="Features, scroll horizontally">
          {FEATURES.map((f, i) => (
            <article className="sk-card" key={i}>
              <span className="sk-card-n">0{i + 1}</span>
              <span className="sk-card-ico"><f.icon size={22} /></span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── 06 Solutions ─────────────────────────────────────────── */}
      <section className="section" id="solutions">
        <div className="wrap">
          <p className="sk-kicker">06 — Solutions</p>
          <h2 className="sk-h">How we <em>solved it.</em></h2>
          <div className="cs-sol-grid cs-sol-grid--2" style={{ marginTop: "clamp(32px,4vw,56px)" }}>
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

      {/* ── 07 Timeline ──────────────────────────────────────────── */}
      <section className="scoa-timeline section" id="timeline">
        <div className="wrap">
          <p className="sk-kicker">07 — Timeline</p>
          <h2 className="sk-h">Five months,<br /><em>one delivery.</em></h2>
          <div className="scoa-tl">
            {TIMELINE.map((t, i) => (
              <div className="scoa-tl-item" key={i}>
                <div className="scoa-tl-marker">
                  <span className="scoa-tl-dot" />
                  {i < TIMELINE.length - 1 && <span className="scoa-tl-line" />}
                </div>
                <div className="scoa-tl-body">
                  <span className="scoa-tl-label">{t.label}</span>
                  <h3>{t.title}</h3>
                  <p>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 08 Impact ────────────────────────────────────────────── */}
      <section className="cs-arch-band section" id="impact">
        <div className="wrap">
          <div className="cs-arch-in">
            <div className="cs-arch-left">
              <h2>Engineering<br /><em>impact.</em></h2>
              <p>Objective outcomes and strategic value delivered to the academy.</p>
            </div>
            <div className="cs-arch-cols">
              <div className="cs-arch-col">
                <h3>Objective</h3>
                <ul>
                  {(study.architecturalImpact?.objective ?? []).map((o, i) => <li key={i}>{o}</li>)}
                </ul>
              </div>
              <div className="cs-arch-col">
                <h3>Strategic</h3>
                <ul>
                  {(study.architecturalImpact?.strategic ?? []).map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stack ────────────────────────────────────────────────── */}
      <section className="cs-stack section" id="stack">
        <div className="wrap">
          <div className="cs-stack-in">
            <div className="cs-stack-head">
              <div className="cs-stack-left">
                <h2>The <em>stack.</em></h2>
                <p>Technologies chosen to deliver a production-grade enterprise LMS in five months.</p>
              </div>
              <span className="cs-stack-count">{String(STACK.length).padStart(2, "0")}</span>
            </div>
            <div className="cs-stack-tags">
              {STACK.map((t, i) => <TechTag key={i} name={t} />)}
            </div>
          </div>
        </div>
      </section>

      {/* ── 09 Business Impact ───────────────────────────────────── */}
      {(study as any).businessImpact && (study as any).businessImpact.length > 0 && (
        <section className="section section--paper" id="business-impact">
          <div className="wrap">
            <p className="sk-kicker">09 — Business Impact</p>
            <h2 className="sk-h">What it meant <em>for the business.</em></h2>
            <div className="cs-sol-grid cs-sol-grid--2" style={{ marginTop: "clamp(32px,4vw,56px)" }}>
              {((study as any).businessImpact as string[]).map((item: string, i: number) => {
                const [title, ...rest] = item.split(":");
                return (
                  <div className="cs-sol-card" key={i}>
                    <span className="cs-sol-idx">{String(i + 1).padStart(2, "0")}</span>
                    <h3>{title.trim()}</h3>
                    {rest.length > 0 && <p>{rest.join(":").trim()}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="join section">
        <div className="wrap">
          <div className="join-in">
            <div>
              <h2>Need an enterprise<br />platform <em>built right?</em></h2>
              <p className="lede">We architect scalable backends and high-performance frontends for complex, mission-critical products.</p>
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
