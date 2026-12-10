import Link from "next/link";
import Ph from "@/components/redesign/ui/Ph";
import { EDGE_HERO } from "@/data/redesign/ourEdge";

export default function EdgeHero() {
  return (
    <section className="hero edge-hero" id="top">
      <div className="wrap">
        <div className="hero-top">
          <div>
            <p className="crumbs">
              <Link href="/">Home</Link> <span>/</span> {EDGE_HERO.crumbs}
            </p>
            <h1>
              {EDGE_HERO.titleBefore}
              <em>{EDGE_HERO.titleAccent}</em>
              <br />
              {EDGE_HERO.titleAfter}
            </h1>
          </div>
          <div className="hero-side">
            <p className="lede">{EDGE_HERO.lede}</p>
            <div className="hero-actions">
              <a className="btn btn--solid" href="/#contact">
                {EDGE_HERO.primaryCta}
                <i className="arr" />
              </a>
              <a className="btn btn--line" href="/#work">
                {EDGE_HERO.secondaryCta}
              </a>
            </div>
          </div>
        </div>

        {/* Statement bar */}
        <div className="edge-statement">
          <span>AI supports our engineers.</span>
          <span>It does not replace them.</span>
        </div>

        <Ph
          band
          id="edge-hero-band"
          tone="#0c62fb"
          alt="Engineers collaborating at workstations — structured thinking in action"
          sizes="100vw"
          priority
        >
          <div className="ph-in">
            <strong>Image prompt</strong>
            <span>Wide cinematic shot: two engineers at large monitors in a low-lit studio. Screens show architecture diagrams. Blue-white light. No stock-photo vibe — real focused work.</span>
          </div>
        </Ph>
      </div>
    </section>
  );
}
