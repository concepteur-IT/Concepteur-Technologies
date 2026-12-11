import Link from "next/link";
import { EDGE_CTA } from "@/data/redesign/ourEdge";

export default function EdgeCta() {
  return (
    <section className="join edge-cta" id="conclusion">
      <div className="wrap">
        <p className="lede edge-cta-lede">{EDGE_CTA.lede}</p>
        <ol className="edge-cta-manifesto">
          {EDGE_CTA.manifesto.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ol>
        <div className="edge-cta-tag">
          <p>That is the difference we bring.</p>
        </div>
        <div className="hero-actions edge-cta-actions">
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
