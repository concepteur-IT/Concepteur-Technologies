const tags = [
  "AI agents",
  "Intelligent automation",
  "OCR systems",
  "Predictive analytics",
  "LLM integrations",
];

export default function IntelligentSection() {
  return (
    <section className="section section--paper section--rule edge-intelligent" id="intelligent">
      <div className="wrap">
        <div className="head">
          <h2>
            Intelligent products,{" "}
            <em>not automated shortcuts</em>
          </h2>
          <p className="lede">When we develop AI-powered features for clients — such as:</p>
        </div>

        <ul className="edge-tags">
          {tags.map((tag) => (
            <li key={tag} className="edge-tag">{tag}</li>
          ))}
        </ul>

        <div className="edge-intelligent-box">
          <p>
            These are custom-designed systems integrated into structured architecture.
            They are not plug-and-play gimmicks.
          </p>
          <p className="edge-intelligent-strong">
            We build AI into products where it delivers operational or strategic advantage.
          </p>
        </div>
      </div>
    </section>
  );
}
