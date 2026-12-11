export default function AboutCta() {
  const lines = [
    "We engineer first.",
    "We enhance intelligently.",
    "We validate rigorously.",
    "We deliver responsibly.",
  ];

  return (
    <section className="about-cta" id="contact-us">
      <div className="wrap about-cta-in">
        <div className="about-cta-left">
          <h2>
            Ready to engineer{" "}
            <em>the future?</em>
          </h2>
          <p className="lede">
            Many teams either rely entirely on manual processes or depend
            excessively on automation. We operate differently.
          </p>
          <div className="about-cta-actions">
            <a className="btn btn--lime" href="/#contact">
              Start a project
              <i className="arr" />
            </a>
            <a className="btn btn--line" href="/our-edge">
              See how we work
            </a>
          </div>
        </div>
        <ul className="about-cta-manifesto">
          {lines.map((line, i) => (
            <li key={line}>
              <span className="about-cta-num">0{i + 1}</span>
              {line}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
