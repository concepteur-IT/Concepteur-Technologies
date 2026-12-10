import Link from "next/link";
import { EDGE_CTA } from "@/data/redesign/ourEdge";

export default function EdgeCta() {
  return (
    <section className="join edge-cta">
      <div className="wrap edge-cta-in">
        <div>
          <h2>
            {EDGE_CTA.titleBefore}
            <em>{EDGE_CTA.titleAccent}</em>
          </h2>
          <p className="lede">{EDGE_CTA.lede}</p>
        </div>
        <div className="hero-actions">
          <Link className="btn btn--solid" href="/#contact">
            {EDGE_CTA.primaryCta}
            <i className="arr" />
          </Link>
          <Link className="btn btn--line" href="/who-we-are">
            {EDGE_CTA.secondaryCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
