import Link from "next/link";
import Ph from "@/components/redesign/ui/Ph";
import TypedLine from "./TypedLine";
import { HERO, HERO_TILES } from "@/data/redesign/home";

export default function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-top">
          <h1>
            {HERO.titleBefore}
            <em>{HERO.titleAccent}</em>
            {HERO.titleAfter}
          </h1>
          <div className="hero-side">
            <div className="hv-slot">
              <TypedLine lines={HERO.typed} />
            </div>
            <p className="lede">{HERO.lede}</p>
            <div className="hero-actions">
              <Link className="btn btn--solid" href="/#contact">
                {HERO.primaryCta}
                <i className="arr" />
              </Link>
              <Link className="btn btn--line" href="/#work">
                {HERO.secondaryCta}
              </Link>
            </div>
          </div>
        </div>

        <div className="tiles">
          <Link className="tile t-a" href={HERO_TILES.ai.href}>
            <Ph fill id="hero-main" tone="#bcd3ff" alt={HERO_TILES.ai.imageAlt} priority sizes="(max-width: 980px) 100vw, 40vw" />
            <span className="tag">{HERO_TILES.ai.tag}</span>
            <div className="capbox">
              <h3>{HERO_TILES.ai.title}</h3>
            </div>
          </Link>
          <div className="tile t-b">
            <span className="tag">{HERO_TILES.stat.tag}</span>
            <div>
              <div className="big">{HERO_TILES.stat.big}</div>
              <p>{HERO_TILES.stat.text}</p>
            </div>
          </div>
          <Link className="tile t-c" href={HERO_TILES.platform.href}>
            <Ph fill id="hero-cloud" tone="#e0d8ff" alt={HERO_TILES.platform.imageAlt} priority sizes="(max-width: 980px) 100vw, 55vw" />
            <span className="tag">{HERO_TILES.platform.tag}</span>
            <div className="capbox">
              <h3>{HERO_TILES.platform.title}</h3>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
