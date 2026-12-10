import type { CSSProperties } from "react";
import Ph from "@/components/redesign/ui/Ph";
import { WHO_CULTURE } from "@/data/redesign/whoWeAre";

export default function CultureSection() {
  const [a, b] = WHO_CULTURE.title;
  return (
    <section
      className="section"
      id="culture"
      style={{ "--accent": "var(--cobalt)" } as CSSProperties}
    >
      <div className="wrap culture">
        <div className="culture-side">
          <h2>
            {a}
            <em>{b}</em>
          </h2>
          <p className="lede" style={{ margin: "22px 0 32px" }}>
            {WHO_CULTURE.lede}
          </p>
          <Ph id="who-culture" ratio="4 / 5" tone="#e7ddff" alt="Two colleagues in a focused code review" sizes="(max-width: 980px) 100vw, 40vw" />
        </div>
        <div className="values">
          {WHO_CULTURE.values.map((v, i) => (
            <article key={v.title} className="value" style={{ "--tone": v.tone } as CSSProperties}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
