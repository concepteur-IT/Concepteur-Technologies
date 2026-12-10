import Link from "next/link";
import Ph from "@/components/redesign/ui/Ph";
import { WORK } from "@/data/redesign/home";

export default function WorkSection() {
  const [a, b, c] = WORK.title;
  const lead = WORK.lead;
  return (
    <section className="section inds" id="work">
      <div className="wrap">
        <div className="head">
          <h2>
            {a}
            <em>{b}</em>
            {c}
          </h2>
          <p className="lede">{WORK.lede}</p>
        </div>

        <div className="ind-grid">
          {/* The lead client is confidential, so this card opens an email instead of a case study. */}
          <a className="ind ind--lead" href={lead.href}>
            <Ph id={lead.id} ratio="4 / 3" tone={lead.tone} alt={lead.alt} sizes="(max-width: 980px) 100vw, 55vw" />
            <div className="txt">
              <span className="lab">{lead.label}</span>
              <h3>
                {lead.titleBefore}
                <em>{lead.titleAccent}</em>
              </h3>
              <p>{lead.text}</p>
              <span className="more">{lead.more}</span>
            </div>
          </a>

          {WORK.items.map((item) => (
            <Link key={item.id} className="ind" href={item.href}>
              <Ph id={item.id} ratio="4 / 3" tone={item.tone} alt={item.alt} sizes="(max-width: 980px) 100vw, 30vw" />
              <div className="txt">
                <span className="lab">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="more">{item.more}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
