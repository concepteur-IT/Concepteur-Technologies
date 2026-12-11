import Link from "next/link";

export default function SolutionsCta() {
  return (
    <section className="join sol-cta" id="cta">
      <div className="wrap">
        <p className="lede sol-cta-lede">Ready to Move Forward?</p>
        <h2>
          Let's build systems <em>that perform</em>
          <br />
          at scale.
        </h2>
        <div className="hero-actions sol-cta-actions">
          <Link className="btn btn--solid" href="/contact">
            Start Conversation
            <i className="arr" />
          </Link>
          <Link className="btn btn--line" href="/capabilities">
            Explore Capabilities
          </Link>
        </div>
      </div>
    </section>
  );
}
