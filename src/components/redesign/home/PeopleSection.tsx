import Link from "next/link";
import Ph from "@/components/redesign/ui/Ph";
import { PEOPLE } from "@/data/redesign/home";

export default function PeopleSection() {
  const [a, b, c] = PEOPLE.title;
  return (
    <section className="section section--paper" id="people">
      <div className="wrap people">
        <div>
          <h2>
            {a}
            <em>{b}</em>
            {c}
          </h2>
          <p className="lede" style={{ margin: "22px 0 24px" }}>
            {PEOPLE.text}
          </p>
          <Link className="btn btn--line" href="/who-we-are">
            {PEOPLE.cta}
            <i className="arr" />
          </Link>
        </div>
        <Ph id="team-photo" ratio="16 / 10" tone="#d8e4ff" alt="The Concepteur team" sizes="(max-width: 980px) 100vw, 50vw" />
      </div>
    </section>
  );
}
