import Ph from "@/components/redesign/ui/Ph";

const values = [
  {
    accent: "01",
    title: "Innovation",
    description:
      "Pushing boundaries with cutting-edge solutions that transform industries.",
    tone: "#deff4d",
  },
  {
    accent: "02",
    title: "Integrity",
    description:
      "Building trust through transparency, reliability, and ethical practices.",
    tone: "#c7b9ff",
  },
  {
    accent: "03",
    title: "Excellence",
    description: "Delivering exceptional quality in every project we undertake.",
    tone: "#1be1f2",
  },
  {
    accent: "04",
    title: "Collaboration",
    description:
      "Working together with clients to achieve extraordinary results.",
    tone: "#ff4d5f",
  },
];

export default function AboutMission() {
  return (
    <section className="section section--paper section--rule about-mission" id="mission">
      <div className="wrap">
        {/* Two-column mission statement */}
        <div className="head">
          <h2>
            Building systems for{" "}
            <em>sustainable growth.</em>
          </h2>
          <p className="lede">
            At Concepteur Technology, we believe innovation is about building
            the right systems — not just new ones. Our mission is to deliver
            technological solutions that address today's challenges while
            preparing organisations for sustainable growth.
          </p>
        </div>

        {/* Body copy */}
        <div className="about-mission-body">
          <p>
            We approach every project with architectural clarity and disciplined
            execution. From system design to deployment, each decision is guided
            by scalability, performance, and long-term impact.
          </p>
        </div>

        {/* Values grid */}
        <ul className="about-values">
          {values.map((v) => (
            <li
              key={v.title}
              className="about-value"
              style={{ "--vt": v.tone } as React.CSSProperties}
            >
              <span className="about-value-num">{v.accent}</span>
              <h3>{v.title}</h3>
              <p>{v.description}</p>
            </li>
          ))}
        </ul>

        {/* Band image */}
        <Ph
          band
          id="about-mission-band"
          tone="#0c62fb"
          alt="Engineering team deep in architectural planning — structured thinking drives every solution"
          sizes="100vw"
        >
          <div className="ph-in">
            <strong>Image prompt</strong>
            <span>
              Wide editorial: four engineers and a product designer around a
              conference table with laptops, sticky notes and printed
              architecture diagrams. Bright modern office, natural light from
              large windows. Engaged conversation — real collaborative work, no
              staged poses.
            </span>
          </div>
        </Ph>
      </div>
    </section>
  );
}
