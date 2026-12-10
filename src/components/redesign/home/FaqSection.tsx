import Link from "next/link";
import type { CSSProperties } from "react";
import { FAQ } from "@/data/redesign/home";

export default function FaqSection() {
  const [a, b, c] = FAQ.title;
  return (
    <section
      className="section"
      id="faq"
      style={{ "--accent": "var(--cobalt)" } as CSSProperties}
    >
      <div className="wrap faq-wrap">
        <div>
          <h2>
            {a}
            <em>{b}</em>
            {c}
          </h2>
          <Link className="btn btn--line" href="/#contact">
            {FAQ.cta}
            <i className="arr" />
          </Link>
        </div>
        <div className="faq">
          {FAQ.items.map((item, i) => (
            <details key={item.q} open={i === 0}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
