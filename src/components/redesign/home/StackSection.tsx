import type { CSSProperties } from "react";
import { STACK } from "@/data/redesign/home";
import { STACK_ICONS } from "@/data/redesign/stackIcons";

export default function StackSection() {
  const [a, b, c] = STACK.title;
  return (
    <section className="section" id="stack">
      <div className="wrap">
        <div className="head">
          <h2>
            {a}
            <em>{b}</em>
            {c}
          </h2>
          <p className="lede">{STACK.lede}</p>
        </div>
        <div className="stack-grid">
          {STACK.columns.map((col) => (
            <div key={col.title} className="stack-col">
              <h3>{col.title}</h3>
              <p>{col.text}</p>
              <ul>
                {col.items.map((name) => (
                  <li key={name}>
                    {STACK_ICONS[name] && (
                      <i
                        className="ti"
                        aria-hidden="true"
                        style={{ "--ic": STACK_ICONS[name] } as CSSProperties}
                      />
                    )}
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
