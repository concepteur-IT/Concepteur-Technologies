import Ph from "@/components/redesign/ui/Ph";
import { EDGE_STANDARDS } from "@/data/redesign/ourEdge";

export default function StandardsSection() {
  const [a, b, c] = EDGE_STANDARDS.title;
  return (
    <section className="section section--paper section--rule" id="standards">
      <div className="wrap edge-standards">
        <div className="edge-std-left">
          <h2>
            {a}
            <em>{b}</em>
            {c}
          </h2>
          <p className="lede" style={{ marginTop: "20px" }}>{EDGE_STANDARDS.lede}</p>
          <Ph
            id="edge-standards-portrait"
            ratio="4 / 3"
            tone="#c7b9ff"
            alt="Engineer reviewing structured code on a large monitor"
            sizes="(max-width: 980px) 100vw, 40vw"
          >
            <div className="ph-in">
              <strong>Image prompt</strong>
              <span>Close crop: an engineer's hands on a keyboard, large monitor showing clean, well-structured code. Lavender-tinted ambient light. Calm, precise atmosphere.</span>
            </div>
          </Ph>
        </div>
        <div className="edge-std-right">
          <ul className="edge-std-list">
            {EDGE_STANDARDS.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="edge-std-close">{EDGE_STANDARDS.closing}</p>
        </div>
      </div>
    </section>
  );
}
