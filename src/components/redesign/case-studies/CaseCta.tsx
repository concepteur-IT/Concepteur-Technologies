import Link from "next/link";
import { CASE_CTA } from "@/data/redesign/caseStudies";

export default function CaseCta() {
  return (
    <section className="join case-cta">
      <div className="wrap case-cta-in">
        <div>
          <h2>
            {CASE_CTA.titleBefore}
            <em>{CASE_CTA.titleAccent}</em>
          </h2>
          <p className="lede">{CASE_CTA.lede}</p>
        </div>
        <div className="hero-actions">
          <Link className="btn btn--solid" href="/#contact">
            {CASE_CTA.primaryCta}
            <i className="arr" />
          </Link>
          <Link className="btn btn--line" href="/our-edge">
            {CASE_CTA.secondaryCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
