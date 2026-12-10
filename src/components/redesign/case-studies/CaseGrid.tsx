"use client";

import { useState } from "react";
import Link from "next/link";
import Ph from "@/components/redesign/ui/Ph";
import { CASE_CARDS, CASE_FILTERS } from "@/data/redesign/caseStudies";

export default function CaseGrid() {
  const [active, setActive] = useState("All");

  const shown =
    active === "All" ? CASE_CARDS : CASE_CARDS.filter((c) => c.tag === active);

  const [lead, ...rest] = shown;

  return (
    <section className="section inds case-grid-section" id="work">
      <div className="wrap">
        {/* filter bar */}
        <div className="case-filters" role="tablist" aria-label="Filter by domain">
          {CASE_FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={active === f}
              className={`case-filter${active === f ? " is-on" : ""}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {shown.length === 0 && (
          <p style={{ color: "var(--mute)", padding: "48px 0" }}>No case studies in this category.</p>
        )}

        {lead && (
          <div className="ind-grid">
            {/* featured lead card */}
            <Link className="ind ind--lead" href={`/case-studies/${lead.slug}`}>
              <Ph
                id={lead.phId}
                tone={lead.tone}
                alt={lead.title}
                sizes="(max-width: 980px) 100vw, 55vw"
              >
                <div className="ph-in">
                  <strong>Image prompt</strong>
                  <span>{lead.prompt}</span>
                </div>
              </Ph>
              <div className="txt">
                <span className="lab">{lead.tag}</span>
                <h3>{lead.title}</h3>
                <p>{lead.shortDesc}</p>
                <span className="more">Read case study</span>
              </div>
            </Link>

            {/* remaining cards */}
            {rest.map((item) => (
              <Link key={item.slug} className="ind" href={`/case-studies/${item.slug}`}>
                <Ph
                  id={item.phId}
                  ratio={item.ratio}
                  tone={item.tone}
                  alt={item.title}
                  sizes="(max-width: 980px) 100vw, 30vw"
                >
                  <div className="ph-in">
                    <strong>Image prompt</strong>
                    <span>{item.prompt}</span>
                  </div>
                </Ph>
                <div className="txt">
                  <span className="lab">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.shortDesc}</p>
                  <span className="more">Read case study</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
