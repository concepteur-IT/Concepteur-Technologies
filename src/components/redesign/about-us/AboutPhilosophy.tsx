import Ph from "@/components/redesign/ui/Ph";

const standards = [
  {
    number: "01",
    title: "Zero Compromise",
    desc: "We do not tolerate technical debt. Every line of code is written with intent and designed for long-term scalability.",
  },
  {
    number: "02",
    title: "Architectural Rigor",
    desc: "Aesthetics must be supported by foundational engineering. Good design is invisible and failure-resistant.",
  },
  {
    number: "03",
    title: "Absolute Precision",
    desc: "From the pixel grids to server load balancing, precision drives our digital outcomes.",
  },
];

export default function AboutPhilosophy() {
  return (
    <section className="section about-philosophy" id="philosophy">
      <div className="wrap about-philosophy-in">
        {/* Left: image + statement */}
        <div className="about-philosophy-left">
          <Ph
            id="about-philosophy-ph"
            ratio="4 / 5"
            tone="#c7b9ff"
            alt="Engineer reviewing clean code at a large display — precision in every line"
            sizes="(max-width: 980px) 100vw, 44vw"
          >
            <div className="ph-in">
              <strong>Image prompt</strong>
              <span>
                Portrait-ish editorial: a senior engineer at a large ultrawide
                monitor reviewing clean, well-structured code. Dark IDE, blue
                accent colours from the screen. Focused, confident expression.
                Low ambient light. No stock-photo props.
              </span>
            </div>
          </Ph>
          <div className="about-philosophy-pull">
            <p>
              We don't build websites.
              <br />
              <em>We build systems.</em>
            </p>
          </div>
        </div>

        {/* Right: standards list */}
        <div className="about-philosophy-right">
          <p className="about-philosophy-label">Engineering Standards</p>
          <h2>
            Standards that are{" "}
            <em>enforced,</em> not aspirational.
          </h2>
          <ul className="about-standards">
            {standards.map((s) => (
              <li key={s.number} className="about-standard">
                <span className="about-standard-num">{s.number}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
