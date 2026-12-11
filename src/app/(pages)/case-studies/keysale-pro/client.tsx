"use client";

import Link from "next/link";
import {
  WifiOff,
  RefreshCw,
  ShoppingCart,
  MapPin,
  Camera,
  BarChart2,
  FileText,
  Calendar,
} from "lucide-react";
import Ph from "@/components/redesign/ui/Ph";
import TechTag from "@/components/redesign/case-studies/TechTag";

const FEATURES = [
  { icon: WifiOff,     title: "Offline-First",           desc: "Store visits, order creation, and product data all work without an active internet connection — critical inside retail stores." },
  { icon: RefreshCw,   title: "Background Sync",         desc: "SQLite and MMKV keep data local. When connectivity returns, the app syncs changes back to the backend automatically." },
  { icon: ShoppingCart,title: "Order Management",        desc: "Create and manage orders, carts, bills, and proposals entirely within the app — with full offline support." },
  { icon: MapPin,      title: "Store & Visit Workflows", desc: "Plan and execute store visits with structured flows for contacts, tasks, distribution goals, and mileage reporting." },
  { icon: Camera,      title: "Image Recognition",       desc: "Scan and capture shelf sections, analyse product placement, and connect field observations with reporting workflows." },
  { icon: BarChart2,   title: "Reports & Campaigns",     desc: "Built-in reporting for distribution goals, campaign tracking, and store-level analytics surfaced directly in the app." },
  { icon: FileText,    title: "Media & Presentations",   desc: "Access slideshows, PDFs, and media assets on the device — useful for in-store product pitches and training." },
  { icon: Calendar,    title: "Calendar & Tasks",        desc: "Appointment scheduling, task management, and mileage tracking keep field reps organised across multiple store visits." },
];

const STACK = [
  "React Native 0.74",
  "TypeScript",
  "Redux Toolkit",
  "React Context",
  "React Navigation",
  "Axios",
  "SQLite",
  "MMKV",
  "i18next",
];

export default function KeysaleProCaseStudyClient() {
  return (
    <div className="rd">

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="ks-hero section" id="top">
        <div className="wrap">
          <p className="crumbs">
            <Link href="/">Home</Link><span>/</span>
            <Link href="/case-studies">Case Studies</Link><span>/</span>
            <span>Keysale Pro</span>
          </p>

          <div className="ks-hero-grid">
            <div className="ks-hero-left">
              <span className="cs-tag">Mobile App · iOS & Android</span>
              <h1>Offline-first retail,<br /><em>built for the field.</em></h1>
              <p className="lede">A complete React Native mobile application for RetailBox Sweden AB — enabling field sales reps to run full store visits, create orders, and sync data, with or without internet.</p>

              <div className="ks-spec">
                <div><span>Client</span><strong>RetailBox Sweden AB</strong></div>
                <div><span>Platform</span><strong>iOS & Android</strong></div>
                <div><span>Engagement</span><strong>2 Years</strong></div>
                <div><span>Language</span><strong>EN + SV</strong></div>
              </div>
            </div>

            {/* Phone + Tablet mockup */}
            <div className="ks-devices">
              <div className="ks-tablet">
                <Ph
                  id="cs-keysale-tablet"
                  tone="#d2ffe8"
                  alt="Keysale Pro tablet dashboard"
                  ratio="4 / 3"
                >
                  <div className="ph-in">
                    <strong>Image prompt</strong>
                    <span>Retail field app dashboard on a tablet showing store visit list and order summary, clean React Native UI, green accent, inside a retail store, editorial photography</span>
                  </div>
                </Ph>
              </div>
              <div className="ks-phone">
                <Ph
                  id="cs-keysale-phone"
                  tone="#a8f5cc"
                  alt="Keysale Pro phone order screen"
                  ratio="9 / 19"
                >
                  <div className="ph-in">
                    <strong>Image prompt</strong>
                    <span>React Native mobile app order creation screen, offline indicator badge at top, product list with cart icon, green UI on dark background, flat mockup portrait</span>
                  </div>
                </Ph>
              </div>
            </div>
          </div>

          <div className="cs-stats">
            <div className="cs-stat"><b>Offline-First</b><span>Reliability</span></div>
            <div className="cs-stat"><b>2 Years</b><span>Maintained</span></div>
            <div className="cs-stat"><b>iOS & Android</b><span>Platform</span></div>
            <div className="cs-stat"><b>SQLite + MMKV</b><span>Local Storage</span></div>
          </div>
        </div>
      </section>

      {/* ── 01 Overview ──────────────────────────────────────────── */}
      <section className="section">
        <div className="wrap">
          <div className="ks-over">
            <div>
              <p className="sk-kicker">01 — Overview</p>
              <h2 className="sk-h">Field sales, <em>unblocked by connectivity.</em></h2>
              <p className="sk-p">RetailBox Sweden AB had backend APIs ready but needed a mobile experience that could replace an outdated, icon-heavy app their field reps hated using. Their biggest constraint: store reps work inside retail environments where Wi-Fi is unreliable or absent.</p>
              <p className="sk-p">We rebuilt Keysale Pro from scratch as a cross-platform React Native app — offline-first by design, task-focused by layout. The result is a tool reps actually use, day-in and day-out, in stores across Sweden.</p>
            </div>
            <Ph
              id="cs-keysale-store"
              tone="#d2ffe8"
              alt="Field rep using Keysale Pro inside a retail store"
              ratio="4 / 5"
            >
              <div className="ph-in">
                <strong>Image prompt</strong>
                <span>Field sales representative inside a Swedish retail store holding an iPhone showing a store visit app screen, natural store lighting, shallow depth of field, editorial photography</span>
              </div>
            </Ph>
          </div>
        </div>
      </section>

      {/* ── 02 Challenges ────────────────────────────────────────── */}
      <section className="section section--paper" id="challenges">
        <div className="wrap">
          <p className="sk-kicker">02 — Challenges</p>
          <h2 className="sk-h">The real constraints <em>in the field.</em></h2>
          <div className="ks-chal-grid">
            {[
              ["Network dead zones",        "Retail stores frequently block or throttle mobile data, making a fully online app unusable mid-visit."],
              ["Legacy UX debt",            "The previous app used confusing icons with no clear workflow structure — reps avoided features they needed."],
              ["Large local datasets",      "Product catalogues, customer data, and distribution goals had to live on-device for instant access."],
              ["Conflict-free sync",        "Orders created offline had to sync reliably without overwriting server state when connectivity returned."],
              ["Cross-platform parity",     "iOS and Android field teams needed identical experiences — no platform-specific workarounds."],
              ["Long-term maintainability", "A two-year engagement demanded clean architecture — not a codebase that collapses after the first sprint."],
            ].map(([title, desc], i) => (
              <div className="ks-chal-card" key={i}>
                <span className="ks-chal-n">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 03 Offline Architecture ──────────────────────────────── */}
      <section className="ks-arch section" id="architecture">
        <div className="wrap">
          <p className="sk-kicker">03 — Architecture</p>
          <h2 className="sk-h">Designed around <em>no connection.</em></h2>
          <p className="sk-p ks-p--wide">Instead of building online-first and bolting on offline later, we structured the entire data layer around local-first access. The network is a convenience, not a requirement.</p>

          <div className="sk-bento" style={{ marginTop: "clamp(32px, 4vw, 56px)" }}>
            <div className="sk-b sk-b--img">
              <Ph
                id="cs-keysale-sync"
                tone="#003322"
                alt="Offline sync architecture diagram"
                ratio="4 / 3"
              >
                <div className="ph-in">
                  <strong>Image prompt</strong>
                  <span>Clean technical diagram of mobile device with local SQLite database syncing to a cloud backend via arrows, offline and online states labelled, dark background, green and white, minimal vector illustration</span>
                </div>
              </Ph>
            </div>
            <div className="sk-b">
              <h3>SQLite for structured data</h3>
              <p>Articles, orders, order items, distributions, and goal-distribution data are stored in a local SQLite database — instantly queryable without a network call.</p>
            </div>
            <div className="sk-b">
              <h3>MMKV for fast KV access</h3>
              <p>Session state, user preferences, and frequently accessed metadata are stored in MMKV — the fastest key-value store available on React Native.</p>
            </div>
            <div className="sk-b">
              <h3>Conflict-aware sync</h3>
              <p>When connectivity returns, the app pushes locally saved actions back to the backend — handling conflicts gracefully so no field work is lost.</p>
            </div>
            <div className="sk-b sk-b--hi">
              <h3>The result: zero blocked visits</h3>
              <p>Reps complete full store visits, create orders, and log activity — entirely on-device — with no dependency on the store's Wi-Fi.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 04 App Screens ───────────────────────────────────────── */}
      <section className="section" id="screens">
        <div className="wrap">
          <p className="sk-kicker">04 — App Screens</p>
          <h2 className="sk-h">Built around <em>real retail workflows.</em></h2>
          <p className="sk-p">Every screen was designed around actual field tasks — not adapted from a desktop system.</p>

          <div className="ks-screens">
            <div className="ks-screen-phone">
              <div className="ks-phone-frame">
                <Ph
                  id="cs-keysale-visit"
                  tone="#1a3d2b"
                  alt="Store visit screen"
                  ratio="9 / 19"
                >
                  <div className="ph-in">
                    <strong>Image prompt</strong>
                    <span>React Native store visit planning screen showing a list of stores with visit status badges, green progress bar, dark mobile UI, portrait flat mockup</span>
                  </div>
                </Ph>
              </div>
              <p className="ks-screen-label">Store Visits</p>
            </div>
            <div className="ks-screen-phone">
              <div className="ks-phone-frame">
                <Ph
                  id="cs-keysale-orders"
                  tone="#003d22"
                  alt="Order creation screen"
                  ratio="9 / 19"
                >
                  <div className="ph-in">
                    <strong>Image prompt</strong>
                    <span>React Native order cart screen with product list, quantity controls, offline badge, and a green checkout button, dark background portrait flat mockup</span>
                  </div>
                </Ph>
              </div>
              <p className="ks-screen-label">Orders & Cart</p>
            </div>
            <div className="ks-screen-phone">
              <div className="ks-phone-frame">
                <Ph
                  id="cs-keysale-reports"
                  tone="#1b2d1a"
                  alt="Reports and campaigns screen"
                  ratio="9 / 19"
                >
                  <div className="ph-in">
                    <strong>Image prompt</strong>
                    <span>React Native retail analytics screen with bar charts showing campaign performance, distribution goals, green chart accent on dark mobile UI, portrait flat mockup</span>
                  </div>
                </Ph>
              </div>
              <p className="ks-screen-label">Reports</p>
            </div>
            <div className="ks-screen-tablet">
              <div className="ks-tablet-frame">
                <Ph
                  id="cs-keysale-section"
                  tone="#d2ffe8"
                  alt="Image recognition and section analysis screen"
                  ratio="4 / 3"
                >
                  <div className="ph-in">
                    <strong>Image prompt</strong>
                    <span>Retail shelf section analysis screen on tablet, showing annotated product placement with recognition outlines and section statistics, React Native UI, editorial screenshot</span>
                  </div>
                </Ph>
              </div>
              <p className="ks-screen-label">Section Analysis & Image Recognition</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 05 Features rail ─────────────────────────────────────── */}
      <section className="section section--paper" id="features">
        <div className="wrap">
          <p className="sk-kicker">05 — Features</p>
          <h2 className="sk-h">Everything a field rep <em>actually needs.</em></h2>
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
      <section className="section section--rule" id="solutions">
        <div className="wrap">
          <div className="cs-sec-head">
            <h2>How we <em>solved it.</em></h2>
            <p className="cs-sec-lede">Three solution pillars that make Keysale Pro work in the most challenging retail environments.</p>
          </div>
          <div className="cs-sol-grid cs-sol-grid--2">
            {[
              {
                n: "01", title: "Offline-First Architecture",
                pts: [
                  "Implemented local data storage using SQLite and MMKV for critical operational data.",
                  "Enabled offline store visits, order creation, and distribution management without network blocks.",
                  "Designed a practical mobile sync model that coordinates local updates with the backend when connectivity is restored.",
                ],
              },
              {
                n: "02", title: "User Experience Overhaul",
                pts: [
                  "Redesigned the mobile experience around actual field tasks, moving away from confusing icons.",
                  "Created clear navigation flows for visits, stores, orders, reports, and media.",
                  "Provided faster access to common actions and optimized layouts for complex product data.",
                  "Built native support for both Swedish and English localization via i18next.",
                ],
              },
              {
                n: "03", title: "Advanced Retail Field Workflows",
                pts: [
                  "Integrated scanning, image handling, and image recognition workflows used in store environments.",
                  "Developed section screens, graph/statistics views for visual data analysis in retail execution.",
                  "Connected field observations seamlessly with reporting workflows.",
                ],
              },
            ].map(({ n, title, pts }) => (
              <div key={n} className="cs-sol-card">
                <span className="cs-sol-idx">{n}</span>
                <h3>{title}</h3>
                <ul className="cs-sol-pts">
                  {pts.map((pt, i) => <li key={i}>{pt}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 07 Impact ────────────────────────────────────────────── */}
      <section className="cs-arch-band section" id="impact">
        <div className="wrap">
          <div className="cs-arch-in">
            <div className="cs-arch-left">
              <h2>Engineering<br /><em>impact.</em></h2>
              <p>Measured in both objective outcomes and strategic value for RetailBox Sweden AB.</p>
            </div>
            <div className="cs-arch-cols">
              <div className="cs-arch-col">
                <h3>Objective</h3>
                <ul>
                  <li>Cross-platform React Native app replacing a legacy system on iOS and Android.</li>
                  <li>Offline-first SQLite + MMKV data layer for instant local access.</li>
                  <li>Reliable background sync architecture handling network dropouts gracefully.</li>
                </ul>
              </div>
              <div className="cs-arch-col">
                <h3>Strategic</h3>
                <ul>
                  <li>Significantly reduced delays and frustration for field reps working in stores.</li>
                  <li>Users complete daily retail work regardless of store network conditions.</li>
                  <li>Continuous improvement over two years based on real field feedback.</li>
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
                <p>Technologies chosen for offline reliability, cross-platform consistency, and two years of active maintenance.</p>
              </div>
              <span className="cs-stack-count">09</span>
            </div>
            <div className="cs-stack-tags">
              {STACK.map((t, i) => <TechTag key={i} name={t} />)}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="join section">
        <div className="wrap">
          <div className="join-in">
            <div>
              <h2>Need a mobile app<br />that works <em>anywhere?</em></h2>
              <p className="lede">We build offline-first mobile apps for real field environments — iOS, Android, React Native.</p>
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
