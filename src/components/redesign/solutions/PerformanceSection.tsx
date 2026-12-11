const items = [
  {
    title: "Scale with growth",
    desc: "Infrastructure that adapts as demand increases",
  },
  {
    title: "Minimize technical debt",
    desc: "Clean architecture that reduces future rework",
  },
  {
    title: "Strengthen security posture",
    desc: "Built-in protection across systems and workflows",
  },
  {
    title: "Reduce infrastructure cost",
    desc: "Optimized usage without sacrificing performance",
  },
  {
    title: "Enable continuous innovation",
    desc: "Flexible systems that support rapid iteration",
  },
];

export default function PerformanceSection() {
  return (
    <section className="section section--paper section--rule sol-performance" id="performance">
      <div className="wrap">
        <div className="head">
          <h2>
            Built for <em>long-term</em> performance
          </h2>
          <p className="lede">Technology decisions should serve long-term strategy.</p>
        </div>

        <div className="sol-banner">
          <span className="sol-banner-line" />
          <div>
            <p className="sol-banner-sub">We do not deliver isolated features.</p>
            <p className="sol-banner-heading">We engineer operational advantage.</p>
          </div>
        </div>

        <p className="sol-performance-label">Our solutions are designed to:</p>

        <ol className="sol-performance-list">
          {items.map((item, i) => (
            <li key={item.title}>
              <span className="sol-performance-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="sol-performance-title">{item.title}</span>
              <span className="sol-performance-desc">{item.desc}</span>
              <span className="sol-performance-rule" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
