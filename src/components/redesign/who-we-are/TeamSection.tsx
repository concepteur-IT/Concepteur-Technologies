import type { CSSProperties } from "react";
import Portrait from "./Portrait";
import { MEMBERS, WHO_TEAM } from "@/data/redesign/whoWeAre";

export default function TeamSection() {
  const [a, b] = WHO_TEAM.title;
  return (
    <section
      className="section section--paper"
      id="team"
      style={{ "--accent": "var(--coral)" } as CSSProperties}
    >
      <div className="wrap">
        <div className="head">
          <h2>
            {a}
            <em>{b}</em>
          </h2>
          <p className="lede">{WHO_TEAM.lede}</p>
        </div>
        <ul className="members">
          {MEMBERS.map((p) => (
            <li key={p.slug} className="member" style={{ "--tone": p.tone } as CSSProperties}>
              <Portrait person={p} />
              <h3>{p.name}</h3>
              <p>{p.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
