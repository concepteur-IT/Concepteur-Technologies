import Link from "next/link";
import type { CSSProperties } from "react";
import Ph from "@/components/redesign/ui/Ph";
import { CAPABILITIES } from "@/data/redesign/home";

export default function CapabilitiesSection() {
  const [a, b, c] = CAPABILITIES.title;
  return (
    <section
      className="section"
      id="capabilities"
      style={{ "--accent": "var(--cobalt)" } as CSSProperties}
    >
      <div className="wrap">
        <div className="head">
          <h2>
            {a}
            <em>{b}</em>
            {c}
          </h2>
          <p className="lede">{CAPABILITIES.lede}</p>
        </div>

        <div className="cards">
          {CAPABILITIES.cards.map((card) => (
            <Link key={card.id} className={`card c${card.n}`} href={card.href}>
              <Ph id={card.id} ratio="3 / 2" tone={card.tone} alt={card.alt} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" />
              <div className="body">
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <span className="more">Explore</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
