import type { CSSProperties } from "react";
import Portrait from "./Portrait";
import { LEADERS, WHO_LEADERSHIP } from "@/data/redesign/whoWeAre";

export default function LeadershipSection() {
  const [a, b] = WHO_LEADERSHIP.title;
  return (
    <section
      className="section"
      id="leadership"
      style={{ "--accent": "var(--cobalt)" } as CSSProperties}
    >
      <div className="wrap">
        <div className="head">
          <h2>
            {a}
            <em>{b}</em>
          </h2>
          <p className="lede">{WHO_LEADERSHIP.lede}</p>
        </div>
        <div className="leaders">
          {LEADERS.map((p) => (
            <article key={p.slug} className="leader" style={{ "--tone": p.tone } as CSSProperties}>
              <Portrait person={p} />
              <h3>{p.name}</h3>
              <p>{p.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
