import { EDGE_MULTIPLIER } from "@/data/redesign/ourEdge";

export default function MultiplierSection() {
  const [a, b] = EDGE_MULTIPLIER.title;
  return (
    <section className="section edge-multiplier" id="multiplier">
      <div className="wrap">
        <div className="head">
          <h2>
            {a}
            <em>{b}</em>
          </h2>
          <p className="lede">{EDGE_MULTIPLIER.lede}</p>
        </div>

        <ul className="edge-mult-grid">
          {EDGE_MULTIPLIER.items.map((item) => (
            <li key={item.label} className="edge-mult-item">
              <h3>{item.label}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>

        <p className="edge-mult-close">
          Our internal processes may be enhanced by AI, but final system decisions are always reviewed,
          refined and validated by senior engineers. The result is faster execution without sacrificing precision.
        </p>
      </div>
    </section>
  );
}
