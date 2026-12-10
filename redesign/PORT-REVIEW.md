# Port review: old site text vs redesign

Default in the port = NEW text. Tell me the ids you want switched back to OLD.
New copy lives in `src/data/redesign/*.ts`.

## A. Text conflicts (same place, different words)
| id | where | OLD | NEW |
|---|---|---|---|
| C1 | Hero lede | We design and engineer scalable systems, from intelligent automation to robust backend and cloud infrastructure, built for real-world performance, not just prototypes. | We design and engineer intelligent automation, backend platforms and cloud infrastructure for businesses that need software to perform in production, not just in a demo. |
| C2 | Hero button | Get in touch (/contact) | Start a project (/#contact) + See our work |
| C3 | Capabilities lede | We deploy multi-disciplinary teams to architect, design, and engineer systems that scale. From AI automation to cloud infrastructure, here is what we do best. | From AI automation to cloud infrastructure, one team that architects, designs and builds. |
| C4 | Capability card titles | AI & Automation, Web Platforms, Cloud & DevOps, E-Commerce, UI/UX Design | AI and automation, Web platforms, Cloud and DevOps, E-commerce, UI and UX design |
| C5 | Capability card descriptions (8) | e.g. AI: We design AI-powered systems that automate workflows, extract insights, and enhance decision-making. | Shortened, e.g. AI-powered systems that automate workflows, extract insight and support better decisions. (see `CAPABILITIES` in home.ts; old text in ServicesIntroSectionV3.tsx) |
| C6 | Stats text | Delivered across web, mobile, AI, and enterprise platforms globally. / ...across multiple industries. | Across web, mobile, AI and enterprise platforms globally. / Trusted by startups and established businesses. |
| C7 | Stats numbers | 46+ / 23+ in statsData.ts | 47+ / 24+ (your change). statsData.ts is NOT updated yet |
| C8 | About paragraph | Concepteur is a technology company... Guided by disciplined engineering, our team approaches every project with rigour... | Concepteur is a technology company... Founded in 2019 as Ampit and rebranded in 2025, we are a team of 12+... |
| C9 | AI lede / closing | Our AI Adoption solutions help organizations: / ...measurable value, not where it creates noise (dash) | Our AI adoption work helps organizations: / comma instead of dash |
| C10 | Process steps (7) | DISCOVER: We understand your business, goals, and challenges. (etc.) | Discover: Your business, goals and challenges. (all 7 shortened) |
| C11 | Stack column titles | Agentic AI & Engineering, Data & Core Infrastructure, Platforms & CMS Hubs | ...and..., Platforms and CMS |
| C12 | Stack column text (4) | e.g. Engineering autonomous agents, predictive workflows, and deeply integrated LLM architectures natively built for scale. | Autonomous agents, predictive workflows and LLM architectures. |
| C13 | Stack footer line | Our engineering teams master a diverse and continuously evolving stack. Tell us about your specific technical requirements. | A mature, continuously evolving stack. If yours is not listed, ask: we adapt to what the project needs. |
| C14 | Testimonials (3) | Full quotes (Keysale ends "We're not going anywhere, looking forward to continuing this partnership.") | Shortened quotes |
| C15 | FAQ answers (5) | Longer versions (questions are identical) | Shortened |
| C16 | Contact heading | Let's build something meaningful and scalable. / Share your idea, goals, or technical scope. | Let's build together. / Tell us about your next big project. The team will reply with next steps. |
| C17 | Footer headline | Ready to engineer the future? + "architectural-grade digital solutions" blurb | Transforming ideas into digital reality. (blurb dropped) |
| C18 | Footer capability names | Web Engineering, Mobile Ecosystems, E-Commerce Layouts | Web platforms, Mobile apps, E-commerce |
| C19 | Header | Items: About Us, Capabilities, Solutions, Case Studies, Our Edge; button "Contact" (/contact) | Capabilities, Solutions, Case studies, Our edge, Who we are (About us inside it); button "Let's talk" (/#contact) |
| C20 | Menu top links | Capabilities and Case Studies open /capabilities and /case-studies | They scroll to home sections (#capabilities, #work) |
| C21 | Who we are lede/culture | "designers, and strategists"; "healthy, focused, and collaborative"; Title Case value names; optimize; "...to ensure our team is always at the bleeding edge." | no Oxford commas; sentence case; optimise; "...so the team stays at the leading edge." |
| C22 | Client name | Flipkart Academy on the live case-study page/data | Learning Academy (confidential) on home only |

## B. Removed in the new design
- Hero: three bullets (Production-ready systems / Scalable architecture / End-to-end delivery)
- Old process wheel in hero (replaced by the Process section)
- Services: feature chips (Machine Learning, NLP, Kubernetes ...) and "Explore Capability" link
- About: second paragraph ("Our practice spans...") and the "About" link
- Stack: per-technology descriptions, the "Found your stack?" box and "Ready to turn your vision into reality?" text, Python under Data
- Testimonials: heading and intro paragraph, the "visit site" link on each client
- FAQ and other small labels ("ABOUT", "CLIENTS", "F.A.Q", "INITIATE")
- Who we are: "15+ Teams" badge, "+ Many More" tile, Arpan Das (your request)

## C. Added in the new design
- Typewriter line, hero tiles (47+ stat tile), client strip
- Numbers band, "Systems in production" case-study section, People section, Process heading and lede
- 12+ team stat, Learning Academy mail card
- Who we are: story numbers (2019 / 2025 / 12+), Leadership section, team lede, values 05 and 06 (my wording), join CTA
- Contact: attach files; phone and full address in the section
- Team photos exist in the old data; new page shows initials

## D. Behaviour and technical notes
- Attachments: /api/contact now accepts multipart (5 files, 10 MB each, allowed types). Vercel limits request bodies to about 4.5 MB.
- reCAPTCHA missing now shows an inline message instead of an alert.
- Header/footer switch by route: only `/` and `/who-we-are` use the new chrome.
- Old home and who-we-are components are untouched but unused.
- Odometer fixed for Chrome/Edge (also applied to the prototype).
