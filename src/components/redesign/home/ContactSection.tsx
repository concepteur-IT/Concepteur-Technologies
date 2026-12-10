import Ph from "@/components/redesign/ui/Ph";
import ContactForm from "./ContactForm";
import { CONTACT_SECTION } from "@/data/redesign/home";
import { CONTACT } from "@/data/redesign/site";

export default function ContactSection() {
  const [a, b, c] = CONTACT_SECTION.title;
  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <div>
          <h2>
            {a}
            <em>{b}</em>
            {c}
          </h2>
          <p className="lede">{CONTACT_SECTION.lede}</p>
          <dl>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={CONTACT.phoneHref}>{CONTACT.phoneLabel}</a>
              </dd>
            </div>
            <div>
              <dt>Office</dt>
              <dd>{CONTACT.address}</dd>
            </div>
          </dl>
          <Ph className="contact-img" id="contact-image" ratio="16 / 10" tone="#8cb4ff" alt="Talking with the team" sizes="(max-width: 980px) 100vw, 40vw">
            <i className="bite bite--tr" aria-hidden="true" />
            <i className="bite bite--bl" aria-hidden="true" />
          </Ph>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
