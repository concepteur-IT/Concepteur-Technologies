import Ph from "@/components/redesign/ui/Ph";
import { EDGE_FOUNDATION } from "@/data/redesign/ourEdge";

export default function FoundationSection() {
  const [a, b, c] = EDGE_FOUNDATION.title;
  return (
    <section className="section section--paper section--rule" id="foundation">
      <div className="wrap">
        <div className="head">
          <h2>
            {a}
            <em>{b}</em>
            {c}
          </h2>
          <p className="lede">{EDGE_FOUNDATION.lede}</p>
        </div>

        <ul className="edge-foundation-grid">
          {EDGE_FOUNDATION.items.map((item) => (
            <li key={item.label} className="edge-foundation-item">
              <h3>{item.label}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>

        <Ph
          band
          id="edge-foundation-band"
          tone="#000a25"
          alt="Architecture diagram on a whiteboard — system design before development begins"
          sizes="100vw"
        >
          <div className="ph-in">
            <strong>Image prompt</strong>
            <span>Overhead or wide shot of a large whiteboard covered in a system architecture diagram: boxes, arrows, database icons. Dark studio room, single overhead light. No people — the work itself as the subject.</span>
          </div>
        </Ph>
      </div>
    </section>
  );
}
