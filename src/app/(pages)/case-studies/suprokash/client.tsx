"use client";

import Link from "next/link";
import { ArrowRight, MapPin, ShoppingCart, Search, ScanBarcode, Ticket, QrCode, Receipt } from "lucide-react";
import Ph from "@/components/redesign/ui/Ph";
import TechTag from "@/components/redesign/case-studies/TechTag";

const FEATURES = [
  { icon: MapPin, title: "Authentication & Geo-Tracking", desc: "Secure staff login that captures location and login time and sends it to the admin dashboard for monitoring." },
  { icon: ShoppingCart, title: "Streamlined Billing Cart", desc: "A cart that instantly calculates subtotals. Staff apply custom discount percentages per transaction, validated on the backend." },
  { icon: Search, title: "Advanced Product Search", desc: "Find books by name, ISBN or publisher with fast filtering." },
  { icon: ScanBarcode, title: "ISBN Barcode Scanning", desc: "The device camera scans ISBN barcodes and pulls up book details instantly, cutting manual entry time." },
  { icon: Ticket, title: "Automated QR Coupon Generation", desc: "When a purchase meets the criteria, the app generates a unique QR coupon for future use." },
  { icon: QrCode, title: "QR Code Redemption", desc: "Staff scan a customer's coupon in the app; eligibility is validated and the discount applied to the bill." },
  { icon: Receipt, title: "Invoice Retrieval & Printing", desc: "Full transaction history lets staff retrieve and print invoices any time, simplifying reconciliation." },
];

const ISSUES = [
  ["Manual attendance tracking lacks precision and offers limited transparency for administrators.", "A secure authentication module with automatic geo-location and timestamp capture."],
  ["Manual billing or semi-digital systems often result in pricing errors and inconsistent discounts.", "A structured cart-based billing system that automates price calculations, tax handling and backend validation."],
  ["Locating a specific book quickly slows down the billing process without digital aid.", "An advanced multi-parameter product search (title, ISBN, publisher)."],
  ["Typing ISBN numbers manually increases the likelihood of input errors.", "ISBN barcode scanning integrated into the app via native camera access."],
  ["Encouraging repeat purchases requires an organized promotional mechanism.", "An automated purchase-threshold coupon generation system."],
  ["Manual coupon validation can lead to fraud or duplication.", "A QR-based scanning feature that validates authenticity, eligibility and usage status via API."],
  ["Retrieving post-sale invoices days after purchase is difficult without an organized history.", "All transactions stored centrally, allowing rapid search and re-printing."],
];

export default function SuprokashCaseStudyClient() {
  return (
    <div className="rd">
      {/* ── Hero: dark, phone-led ─────────────────────────────────── */}
      <section className="sk-hero section" id="top">
        <div className="wrap">
          <p className="crumbs">
            <Link href="/">Home</Link><span>/</span>
            <Link href="/case-studies">Case Studies</Link><span>/</span>
            <span>Suprokash</span>
          </p>
          <div className="sk-hero-grid">
            <div>
              <span className="cs-tag">Mobile App · Retail</span>
              <h1>Suprokash.<br /><em>Billing in the aisle.</em></h1>
              <p className="lede">Modernizing retail bookstore operations through a mobile-first billing ecosystem.</p>
              <div className="sk-spec">
                <div><span>Platform</span><strong>Mobile App</strong></div>
                <div><span>Frontend</span><strong>React Native</strong></div>
                <div><span>Backend</span><strong>CodeIgniter 4</strong></div>
                <div><span>Database</span><strong>MySQL</strong></div>
              </div>
              <div className="cs-team-row">
                <span className="cs-team-label">Core Team</span>
                <div className="cs-avatars">
                  {[
                    { name: "Proparna Das", init: "PD", role: "Developer" },
                    { name: "Ankur Saha", init: "AS", role: "Developer" },
                    { name: "Spandan Saha", init: "SS", role: "Developer" },
                  ].map((m, i) => (
                    <div className="cs-avatar-wrap" key={i}>
                      <div className="cs-avatar">{m.init}</div>
                      <div className="cs-avatar-tip"><span>{m.name}</span><span>{m.role}</span></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="sk-phones">
              <div className="sk-phone sk-phone--back">
                <Ph id="cs-suprokash-scan" tone="#c7b9ff" alt="ISBN barcode scanning screen" ratio="9 / 19">
                  <div className="ph-in"><strong>Image prompt</strong><span>Mobile app screen scanning a book ISBN barcode with a camera viewfinder frame, lavender UI, flat mockup</span></div>
                </Ph>
              </div>
              <div className="sk-phone">
                <Ph id="cs-suprokash-cart" tone="#d9ff3f" alt="Billing cart screen" ratio="9 / 19">
                  <div className="ph-in"><strong>Image prompt</strong><span>Mobile billing cart screen listing books with subtotal, discount field and a bold Generate Invoice button, chartreuse accent, flat mockup</span></div>
                </Ph>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 Overview: text + context image ─────────────────────── */}
      <section className="section">
        <div className="wrap">
          <div className="sk-over">
            <div>
              <p className="sk-kicker">01 — Overview</p>
              <h2 className="sk-h">A handheld billing platform for <em>bookstore staff.</em></h2>
              <p className="sk-p">A dedicated mobile billing application built exclusively for bookstore staff to modernize and optimize in-store sales. It removes the inefficiencies of manual billing, reduces human error, and gives staff a structured, technology-driven workflow.</p>
              <p className="sk-p">Traditional retail billing relies on manual entries, desktop systems or fragmented tools that slow checkout and invite pricing discrepancies. This app lets staff generate invoices instantly from anywhere in the store.</p>
              <p className="sk-p">Staff search and select books from inventory, totals are calculated from pricing logic, discounts and taxes are applied, and a structured invoice is generated within seconds. Every transaction is securely sent to the backend for centralized, synchronized records.</p>
            </div>
            <Ph id="cs-suprokash-store" tone="#aef0f7" alt="Bookstore staff billing on a phone" ratio="4 / 5">
              <div className="ph-in"><strong>Image prompt</strong><span>Bookstore employee in an aisle holding a smartphone, scanning a book, warm shop lighting, shallow depth of field, editorial photography</span></div>
            </Ph>
          </div>
          <div className="sk-arch">
            {[
              ["Frontend", "React Native", "A responsive cross-platform mobile interface tailored for a fast-paced retail environment."],
              ["Backend", "CodeIgniter 4", "RESTful APIs for authentication, billing logic, inventory management and transaction persistence."],
              ["Database", "MySQL", "A centralized store for books, pricing, stock and invoice history, ensuring integrity and traceability."],
            ].map(([k, v, d], i) => (
              <div className="sk-arch-card" key={i}>
                <span>{k}</span>
                <h3>{v}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 02 Features: horizontal scroller ──────────────────────── */}
      <section className="section section--paper" id="features">
        <div className="wrap">
          <p className="sk-kicker">02 — Features</p>
          <h2 className="sk-h">A frictionless <em>retail environment.</em></h2>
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

      {/* ── 03 Challenges: problem → fix ledger ───────────────────── */}
      <section className="section" id="challenges">
        <div className="wrap">
          <p className="sk-kicker">03 — Challenges</p>
          <h2 className="sk-h">Seven problems, <em>seven fixes.</em></h2>
          <div className="sk-ledger">
            <div className="sk-ledger-head"><span>Challenge</span><span /><span>Solution</span></div>
            {ISSUES.map(([c, s], i) => (
              <div className="sk-row" key={i}>
                <p><b>0{i + 1}</b>{c}</p>
                <span className="sk-row-arr"><ArrowRight size={18} /></span>
                <p className="sk-row-sol">{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 04 Strategy: bento ────────────────────────────────────── */}
      <section className="sk-strat section" id="strategy">
        <div className="wrap">
          <p className="sk-kicker">04 — Strategy</p>
          <h2 className="sk-h">API-driven, <em>decoupled architecture.</em></h2>
          <p className="sk-p sk-p--wide">A decoupled design keeps the system scalable and maintainable. It allows independent development, simpler debugging and future extensions such as reporting dashboards, multi-branch sync or ERP integrations.</p>
          <div className="sk-bento">
            <div className="sk-b sk-b--img">
              <Ph id="cs-suprokash-architecture" tone="#c7b9ff" alt="Decoupled architecture" ratio="4 / 3">
                <div className="ph-in"><strong>Image prompt</strong><span>Clean diagram of a mobile app connected by API arrows to a server and database, navy and chartreuse on dark background, minimal vector style</span></div>
              </Ph>
            </div>
            <div className="sk-b"><h3>Mobile-first operational design</h3><p>Architected around real retail workflows — fast scanning, minimal input and quick checkout — rather than adapting a desktop system.</p></div>
            <div className="sk-b"><h3>Performance optimization</h3><p>Fewer interaction steps through multi-parameter search, ISBN scanning and auto-calculated billing, so checkout stays quick at peak hours.</p></div>
            <div className="sk-b"><h3>Centralized integrity</h3><p>One database keeps inventory, transactions and staff login logs consistent; sensitive operations run server-side to prevent manipulation.</p></div>
            <div className="sk-b sk-b--hi"><h3>Strategic outcome</h3><p>Traditional bookstore billing becomes a streamlined digital process, with a strong technical foundation for growth.</p></div>
          </div>
        </div>
      </section>

      {/* ── Stack ─────────────────────────────────────────────────── */}
      <section className="cs-stack section" id="stack">
        <div className="wrap">
          <div className="cs-stack-in">
            <div className="cs-stack-head">
              <div className="cs-stack-left">
                <h2>The <em>stack.</em></h2>
                <p>Technologies chosen for performance, scalability, and long-term maintainability.</p>
              </div>
              <span className="cs-stack-count">03</span>
            </div>
            <div className="cs-stack-tags">
              {["React Native", "CodeIgniter 4", "MySQL"].map((t, i) => <TechTag key={i} name={t} />)}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <section className="join section">
        <div className="wrap">
          <div className="join-in">
            <div>
              <h2>Modernizing your<br />retail <em>floor?</em></h2>
              <p className="lede">We build mobile tools that make in-store operations faster and error-free.</p>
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
