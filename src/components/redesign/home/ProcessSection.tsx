import type { CSSProperties } from "react";
import Ph from "@/components/redesign/ui/Ph";
import { PROCESS } from "@/data/redesign/home";

export default function ProcessSection() {
  const [a, b, c] = PROCESS.title;
  return (
    <section
      className="section"
      id="process"
      style={{ "--accent": "var(--coral)" } as CSSProperties}
    >
      <div className="wrap">
        <div className="head">
          <h2>
            {a}
            <em>{b}</em>
            {c}
          </h2>
          <p className="lede">{PROCESS.lede}</p>
        </div>
        <Ph band id="process-band" ratio="21 / 9" tone="#ffd0d5" alt="Planning session" sizes="100vw" />
        <ol className="steps">
          {PROCESS.steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
