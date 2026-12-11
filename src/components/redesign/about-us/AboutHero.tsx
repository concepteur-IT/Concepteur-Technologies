import Link from "next/link";
import Ph from "@/components/redesign/ui/Ph";

export default function AboutHero() {
  return (
    <section className="hero about-hero" id="top">
      <div className="wrap">
        <div className="hero-top">
          <div>
            <p className="crumbs">
              <Link href="/">Home</Link> <span>/</span> About us
            </p>
            <h1>
              Transforming ideas into{" "}
              <em>digital reality.</em>
            </h1>
          </div>
          <div className="hero-side">
            <p className="lede">
              We are a forward-thinking technology company dedicated to crafting
              innovative solutions that empower businesses to thrive in the
              digital age.
            </p>
            <div className="hero-actions">
              <a className="btn btn--solid" href="/#contact">
                Start a project
                <i className="arr" />
              </a>
              <a className="btn btn--line" href="/case-studies">
                See our work
              </a>
            </div>
          </div>
        </div>

        {/* Statement bar */}
        <div className="about-statement">
          <span>Founded 2019.</span>
          <span>Engineering-led from day one.</span>
        </div>

        <Ph
          band
          id="about-hero-band"
          tone="#000a25"
          alt="Concepteur Technologies team at work — collaborative engineering in action"
          sizes="100vw"
          priority
        >
          <div className="ph-in">
            <strong>Image prompt</strong>
            <span>
              Wide cinematic shot: a team of engineers and designers working
              together around large monitors in a bright modern studio. Code,
              architecture diagrams and design prototypes visible on screens.
              Natural daylight, editorial tone — real focused collaboration, no
              stock-photo vibe.
            </span>
          </div>
        </Ph>
      </div>
    </section>
  );
}
