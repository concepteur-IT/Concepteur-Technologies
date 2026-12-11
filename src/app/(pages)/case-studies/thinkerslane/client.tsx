"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Ph from "@/components/redesign/ui/Ph";
import TechTag from "@/components/redesign/case-studies/TechTag";

export default function ThinkerslaneCaseStudyClient() {
  return (
    <div className="rd">
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="cs-hero section" id="top">
        <div className="wrap">
          <p className="crumbs">
            <Link href="/">Home</Link><span>/</span>
            <Link href="/case-studies">Case Studies</Link><span>/</span>
            <span>Thinkerslane</span>
          </p>
          <div className="cs-hero-grid">
            <div className="cs-hero-left">
              <span className="cs-tag">EdTech Platform</span>
              <h1>Thinkerslane.<br /><em>Online bookstore.</em></h1>
              <p className="lede">Online Book Store with Integrated Coupon &amp; Discount System</p>
              <div className="cs-meta-row">
                <div className="cs-meta-item"><span>Platform</span><strong>E-commerce Web App</strong></div>
                <div className="cs-meta-item"><span>Domain</span><strong><a href="https://thinkerslane.com" target="_blank" rel="noopener noreferrer">thinkerslane.com</a></strong></div>
                <div className="cs-meta-item"><span>Industry</span><strong>Online Book Retail</strong></div>
                <div className="cs-meta-item"><span>Target Users</span><strong>Students, professionals, educators &amp; book enthusiasts</strong></div>
              </div>
              <div className="cs-team-row">
                <span className="cs-team-label">Core Team</span>
                <div className="cs-avatars">
                  {[
                    { name: "Proparna Das", init: "PD", role: "Developer" },
                    { name: "Ankur Saha", init: "AS", role: "Developer" },
                    { name: "Spandan Saha", init: "SS", role: "Developer" },
                    { name: "Antar", init: "A", role: "Developer" },
                  ].map((m, i) => (
                    <div className="cs-avatar-wrap" key={i}>
                      <div className="cs-avatar">{m.init}</div>
                      <div className="cs-avatar-tip">
                        <span>{m.name}</span>
                        <span>{m.role}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="cs-hero-ph">
              <Ph id="cs-thinkerslane-hero" tone="#c7b9ff" alt="Thinkerslane platform" ratio="4 / 5">
                <div className="ph-in">
                  <strong>Image prompt</strong>
                  <span>E-commerce book store UI on a laptop screen, catalog grid with filters and coupon checkout flow, clean editorial product photography, lavender accent tones</span>
                </div>
              </Ph>
            </div>
          </div>
          <div className="cs-stats">
            <div className="cs-stat"><b>2×</b><span>Speed improvement</span></div>
            <div className="cs-stat"><b>−75%</b><span>Error rate</span></div>
            <div className="cs-stat"><b>Global</b><span>Reach</span></div>
          </div>
        </div>
      </section>

      {/* ── 01 Overview ───────────────────────────────────────────── */}
      <section className="cs-overview section">
        <div className="wrap">
          <div className="cs-overview-in">
            <div className="cs-ov-label"><span>01 — Overview</span></div>
            <div className="cs-ov-body">
              <blockquote className="cs-ov-quote">
                The Online Book Store is a full-featured e-commerce platform developed to provide a seamless and user-friendly experience for browsing, purchasing, and managing books online.
              </blockquote>
              <p className="cs-ov-sub">The primary objective of the platform was to create a scalable, secure, and conversion-focused system that supports both customers and administrators efficiently.</p>
              <p className="cs-ov-sub">A key highlight of the platform is its integrated <strong>Coupon &amp; Discount functionality</strong>, designed to improve customer retention, increase sales, and support promotional campaigns.</p>
              <div className="cs-objectives">
                <h3 className="cs-obj-title">Core Objectives</h3>
                <ul className="cs-obj-list">
                  {[
                    "Provide an intuitive book browsing and purchasing system",
                    "Enable secure online transactions",
                    "Implement promotional strategies through coupons and discounts",
                    "Ensure scalable and maintainable backend architecture",
                  ].map((obj, i) => (
                    <li key={i}>
                      <span className="cs-obj-icon"><ArrowRight size={14} /></span>
                      {obj}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 02 Features ───────────────────────────────────────────── */}
      <section className="cs-challenges section section--paper" id="features">
        <div className="wrap">
          <div className="cs-sec-head">
            <h2>02 — Features</h2>
            <p className="lede cs-sec-lede">A scalable conversion engine.</p>
          </div>
          <ol className="cs-feat-list">
            {[
              {
                id: "3.1",
                title: "Book Catalog & Browsing",
                desc: "The platform provides a structured catalog system where users can browse books by categories, genres, authors, or price range. Each book has a dedicated product page containing detailed descriptions, pricing, availability status, and cover images. Search and filtering functionalities enhance discoverability and improve user experience.",
              },
              {
                id: "3.2",
                title: "User Account Management",
                desc: "Users can register and log in securely, manage personal details, view order history, track order status, and save favorite books. This improves personalization and encourages repeat purchases.",
              },
              {
                id: "3.3",
                title: "Shopping Cart & Checkout System",
                desc: "Customers can add books to their cart, update quantities, and proceed to a secure checkout process. The checkout includes address management, order summary, coupon code application, and secure payment processing.",
              },
              {
                id: "3.5",
                title: "Admin Panel",
                desc: "The platform includes a comprehensive admin dashboard where administrators can add, edit, or delete books, manage inventory, track sales and revenue, create and manage coupons, and monitor user activity. This ensures full control over operations and promotions.",
              },
            ].map((f, i) => (
              <li className="cs-feat-item" key={i}>
                <span className="cs-feat-id">{f.id}</span>
                <div className="cs-feat-body">
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* 3.4 Coupon block */}
          <div className="cs-coupon-block">
            <span className="cs-coupon-id">3.4</span>
            <h4>Coupon &amp; Discount Functionality</h4>
            <p>One of the core features of the platform is its flexible Coupon &amp; Discount system. The system allows administrators to create and manage percentage-based discounts, fixed-amount discounts, limited-time promotional codes, usage-restricted coupons, and minimum purchase requirement coupons.</p>
            <p className="cs-coupon-highlight">During checkout, users can apply valid coupon codes to receive instant discounts. The system validates coupon eligibility in real time and recalculates the total order amount automatically.</p>
            <div className="cs-coupon-impact">
              <h5>Business Impact</h5>
              <div className="cs-impact-grid">
                {["Increases conversion rates", "Encourages bulk purchases", "Supports marketing campaigns", "Improves customer retention"].map((item, i) => (
                  <div className="cs-impact-item" key={i}>{item}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03 Challenges ─────────────────────────────────────────── */}
      <section className="cs-solutions section" id="challenges">
        <div className="wrap">
          <div className="cs-sec-head">
            <h2>03 — Challenges</h2>
            <p className="lede cs-sec-lede">Implementation Hurdles</p>
          </div>
          <div className="cs-sol-grid cs-sol-grid--2">
            {[
              {
                id: "1",
                title: "Discount Logic Complexity",
                challenge: "Implementing multiple discount types with various conditions (expiry, usage limits, minimum cart value) required precise validation logic.",
                solution: "Developed a structured coupon validation engine that checks eligibility rules before applying discounts, ensuring accurate calculations and preventing misuse.",
              },
              {
                id: "2",
                title: "Cart & Payment Integration",
                challenge: "Ensuring coupon discounts are correctly reflected during payment processing.",
                solution: "Integrated discount calculations directly into the order summary before payment gateway processing, maintaining consistency between frontend and backend totals.",
              },
              {
                id: "3",
                title: "Scalability",
                challenge: "As the product catalog and users grow, performance optimization becomes critical.",
                solution: "Optimized database queries, implemented indexing, and structured modular backend logic to support future growth.",
              },
              {
                id: "4",
                title: "Security",
                challenge: "E-commerce platforms require secure authentication and payment handling.",
                solution: "Implemented secure authentication systems, input validation, and encrypted communication during checkout.",
              },
            ].map((cs) => (
              <div className="cs-sol-card" key={cs.id}>
                <span className="cs-sol-idx">0{cs.id}</span>
                <h3>{cs.title}</h3>
                <ul className="cs-sol-pts">
                  <li><strong>Challenge:</strong> {cs.challenge}</li>
                  <li style={{ color: "var(--cobalt)" }}><strong>Solution:</strong> {cs.solution}</li>
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 04 Strategy ───────────────────────────────────────────── */}
      <section className="cs-arch-band section" id="strategy">
        <div className="wrap">
          <div className="cs-arch-in">
            <div className="cs-arch-left">
              <h2>04 — Strategy<br /><em>&amp; Conclusion.</em></h2>
              <p>Analysis &amp; Conclusion</p>
            </div>
            <div>
              <div className="cs-arch-cols" style={{ marginBottom: "clamp(32px,4vw,56px)" }}>
                <div className="cs-arch-col">
                  <h3>Strategic approach</h3>
                  <ul>
                    {[
                      { title: "Customer-Centric Design", desc: "Focused on intuitive UI/UX to simplify browsing and purchasing." },
                      { title: "Conversion Optimization", desc: "Integrated coupon functionality strategically in the checkout flow to encourage usage without disrupting the user experience." },
                    ].map((s, i) => <li key={i}><strong style={{ color: "#fff" }}>{s.title}:</strong> {s.desc}</li>)}
                  </ul>
                </div>
                <div className="cs-arch-col">
                  <h3>Architecture</h3>
                  <ul>
                    {[
                      { title: "Promotional Flexibility", desc: "Designed a flexible coupon system that allows marketing teams to run dynamic campaigns." },
                      { title: "Scalable Architecture", desc: "Built a modular backend to support product expansion and traffic growth." },
                    ].map((s, i) => <li key={i}><strong style={{ color: "#fff" }}>{s.title}:</strong> {s.desc}</li>)}
                  </ul>
                </div>
              </div>
              <div className="cs-implications">
                <h3>Implications of the Study</h3>
                <ul>
                  <li>Coupon and discount systems significantly influence purchasing decisions.</li>
                  <li>Flexible promotional tools enhance marketing effectiveness.</li>
                  <li>Structured product categorization improves discoverability.</li>
                  <li>Secure and seamless checkout processes increase customer trust.</li>
                  <li>Scalable backend architecture ensures long-term sustainability.</li>
                </ul>
                <p className="cs-impl-footer">The integration of discount logic within the purchasing workflow plays a crucial role in boosting revenue and customer engagement.</p>
              </div>
              <div className="cs-conclusion">
                <h3>Conclusion</h3>
                <p>The Online Book Store successfully combines a user-friendly shopping experience with a powerful coupon and discount engine.</p>
                <p>By integrating promotional flexibility, secure transactions, and scalable architecture, the platform supports both business growth and customer satisfaction. The project highlights how strategic implementation of discount systems can directly impact sales performance, customer loyalty, and overall platform success.</p>
              </div>
            </div>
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
              {["Next.js", "Node.js", "PostgreSQL"].map((t, i) => (
                <TechTag key={i} name={t} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <section className="join section">
        <div className="wrap">
          <div className="join-in">
            <div>
              <h2>Have a commerce challenge<br />like <em>this one?</em></h2>
              <p className="lede">We build e-commerce platforms that convert — with the operational depth to scale.</p>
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
