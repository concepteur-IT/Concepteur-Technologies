import Link from "next/link";
import { WHO_JOIN } from "@/data/redesign/whoWeAre";
import { CONTACT } from "@/data/redesign/site";

export default function JoinSection() {
  return (
    <section className="join">
      <div className="wrap join-in">
        <h2>
          {WHO_JOIN.titleBefore}
          <em>{WHO_JOIN.titleAccent}</em>
        </h2>
        <p className="lede">{WHO_JOIN.lede}</p>
        <div className="hero-actions">
          <Link className="btn btn--solid" href="/#contact">
            {WHO_JOIN.primaryCta}
            <i className="arr" />
          </Link>
          <a className="btn btn--line" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
        </div>
      </div>
    </section>
  );
}
