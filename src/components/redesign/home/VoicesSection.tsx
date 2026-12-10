import { VOICES } from "@/data/redesign/home";

export default function VoicesSection() {
  const lead = VOICES.lead;
  return (
    <section className="section voices" id="clients">
      <div className="wrap voice-grid">
        <figure className="voice-lead">
          <blockquote>
            {lead.quoteBefore}
            <em>{lead.quoteAccent}</em>
            {lead.quoteAfter}
          </blockquote>
          <figcaption className="who">
            <span className="av">{lead.initials}</span>
            <div>
              <strong>{lead.name}</strong>
              <span>{lead.company}</span>
            </div>
          </figcaption>
        </figure>
        <div className="voice-side">
          {VOICES.side.map((v) => (
            <figure key={v.name}>
              <blockquote>{v.quote}</blockquote>
              <figcaption className="who">
                <span className="av">{v.initials}</span>
                <div>
                  <strong>{v.name}</strong>
                  <span>{v.company}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
