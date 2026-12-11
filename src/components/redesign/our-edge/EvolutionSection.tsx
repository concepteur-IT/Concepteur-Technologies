const components = [
  "Human system design expertise",
  "AI-enhanced productivity",
  "Modern development frameworks",
  "Scalable infrastructure strategy",
];

export default function EvolutionSection() {
  return (
    <section className="section edge-evolution" id="evolution">
      <div className="wrap edge-evolution-in">
        <div className="edge-evolution-left">
          <h2>Responsible <em>innovation</em></h2>
          <div className="edge-evolution-body">
            <p>Technology is evolving rapidly.</p>
            <p className="edge-evolution-rule">
              We adapt — without compromising engineering discipline.
            </p>
            <p>We combine:</p>
          </div>
        </div>
        <div className="edge-evolution-right">
          <ol className="edge-evolution-list">
            {components.map((item, i) => (
              <li key={item}>
                <span className="edge-evolution-num">Component {i + 1}</span>
                <span className="edge-evolution-text">{item}</span>
              </li>
            ))}
          </ol>
          <div className="edge-evolution-callout">
            <p>
              This balance allows us to deliver intelligent systems that are both
              innovative and reliable.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
