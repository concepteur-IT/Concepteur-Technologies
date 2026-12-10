import Ph from "@/components/redesign/ui/Ph";
import { AI } from "@/data/redesign/home";

export default function AISection() {
  const [a, b, c] = AI.title;
  return (
    <section className="section ai" id="ai">
      <div className="wrap ai-grid">
        <div>
          <h2>
            {a}
            <em>{b}</em>
            {c}
          </h2>
          <p className="lede">{AI.lede}</p>
          <ol className="ai-list">
            {AI.list.map((text, i) => (
              <li key={text}>
                <b>{i + 1}</b>
                {text}
              </li>
            ))}
          </ol>
        </div>
        <div className="ai-art">
          <Ph fill id="ai-main" tone="#3f86ff" alt="Abstract intelligence" sizes="(max-width: 980px) 100vw, 45vw" />
          <p>
            {AI.closingBefore}
            <em>{AI.closingAccent}</em>
            {AI.closingAfter}
          </p>
        </div>
      </div>
    </section>
  );
}
