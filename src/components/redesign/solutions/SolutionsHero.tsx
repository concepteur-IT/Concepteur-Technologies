import Ph from "@/components/redesign/ui/Ph";

export default function SolutionsHero() {
  return (
    <section className="hero sol-hero" id="hero">
      <div className="wrap">
        <div className="hero-top">
          <div className="hero-main">
            <p className="sol-eyebrow">Solutions Framework</p>
            <h1>
              Transforming{" "}
              <em>complexity</em>
              <br />
              into scalable advantage.
            </h1>
            <p className="lede">
              At Concepteur Technologies, solutions are not predefined packages.{" "}
              They are engineered responses to real business challenges.
            </p>
          </div>
          <div className="hero-side sol-hero-side">
            <div className="sol-hero-tags">
              {[
                "Digital Transformation",
                "AI Adoption",
                "Process Automation",
                "Legacy Modernization",
              ].map((tag) => (
                <span key={tag} className="sol-hero-tag">{tag}</span>
              ))}
            </div>
            <p className="sol-hero-pull">
              We combine system architecture, disciplined engineering and
              AI-enhanced execution to design solutions that improve
              performance, reduce operational overhead and prepare
              organizations for long-term scale.
            </p>
          </div>
        </div>

        <Ph
          band
          id="sol-hero-band"
          tone="#000a25"
          ratio="21 / 7"
          alt="Enterprise engineering team at large monitors reviewing system architecture"
          sizes="100vw"
        >
          <div className="ph-in">
            <strong>Image prompt</strong>
            <span>
              Wide cinematic shot of a modern tech operations centre — large
              monitors showing system diagrams, dashboards and data flows,
              engineers working at standing desks, cool blue ambient lighting,
              clean and architectural feel. No people facing the camera
              directly.
            </span>
          </div>
        </Ph>
      </div>
    </section>
  );
}
