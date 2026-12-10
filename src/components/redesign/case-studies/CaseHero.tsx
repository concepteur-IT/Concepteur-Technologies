import Link from "next/link";
import { CASE_HERO } from "@/data/redesign/caseStudies";

export default function CaseHero() {
  return (
    <section className="hero case-hero" id="top">
      <div className="wrap">
        <div className="hero-top">
          <div>
            <p className="crumbs">
              <Link href="/">Home</Link> <span>/</span> {CASE_HERO.crumbs}
            </p>
            <h1>
              {CASE_HERO.titleBefore}
              <em>{CASE_HERO.titleAccent}</em>
              <br />
              {CASE_HERO.titleAfter}
            </h1>
          </div>
          <div className="hero-side">
            <p className="lede">{CASE_HERO.lede}</p>
            <div className="case-stats">
              {[CASE_HERO.stat1, CASE_HERO.stat2, CASE_HERO.stat3].map((s) => (
                <div key={s.label} className="case-stat">
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
