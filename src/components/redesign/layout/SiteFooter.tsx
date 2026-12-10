import Link from "next/link";
import Logo from "@/components/logo-component/Logo";
import { CONTACT, FOOTER } from "@/data/redesign/site";

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  if (/^(mailto:|tel:|https?:)/.test(href)) return <a href={href}>{children}</a>;
  return <Link href={href}>{children}</Link>;
}

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="foot-band" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="wrap">
        <div className="foot-hero">
          <div className="foot-lead">
            <h2>
              {FOOTER.headline.before}
              <em>{FOOTER.headline.accent}</em>
            </h2>
            <p className="foot-blurb">{FOOTER.blurb}</p>
          </div>
          <div className="foot-cta">
            <Link className="btn btn--lime" href="/#contact">
              Let’s talk<i className="arr" />
            </Link>
            <a className="foot-mail" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
          </div>
        </div>

        <div className="foot-top">
          <div className="foot-brand">
            <Link className="brand-link" href="/" aria-label="Concepteur Technologies, home">
              <Logo scale={0.4} />
            </Link>
            <p>{CONTACT.address}</p>
          </div>
          {FOOTER.columns.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label + l.href}>
                    <FooterLink href={l.href}>{l.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="foot-bottom">
          <span>{FOOTER.copyright}</span>
          <span className="foot-legal">
            {FOOTER.legal.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </span>
          <a className="to-top" href="#top" aria-label="Back to top" />
        </div>
      </div>
    </footer>
  );
}
