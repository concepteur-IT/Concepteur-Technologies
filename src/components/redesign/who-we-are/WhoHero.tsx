import Link from "next/link";
import Ph from "@/components/redesign/ui/Ph";
import { WHO_HERO } from "@/data/redesign/whoWeAre";

export default function WhoHero() {
  return (
    <section className="hero who-hero" id="top">
      <div className="wrap">
        <div className="hero-top">
          <div>
            <p className="crumbs">
              <Link href="/">Home</Link> <span>/</span> {WHO_HERO.crumbs}
            </p>
            <h1>
              {WHO_HERO.titleBefore}
              <em>{WHO_HERO.titleAccent}</em>
            </h1>
          </div>
          <div className="hero-side">
            <p className="lede">{WHO_HERO.lede}</p>
            <div className="hero-actions">
              <a className="btn btn--solid" href="#team">
                {WHO_HERO.primaryCta}
                <i className="arr" />
              </a>
              <a className="btn btn--line" href="#culture">
                {WHO_HERO.secondaryCta}
              </a>
            </div>
          </div>
        </div>
        <Ph band id="who-hero" ratio="21 / 9" tone="#d8e4ff" alt="The Concepteur team at work" priority sizes="100vw" className="who-hero-img" />
      </div>
    </section>
  );
}
