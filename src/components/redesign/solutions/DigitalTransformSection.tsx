import Ph from "@/components/redesign/ui/Ph";

const items = [
  "Re-architecting legacy infrastructure",
  "Migrating to scalable cloud environments",
  "Enhancing performance and reliability",
  "Redesigning data pipelines",
  "Improving system interoperability",
];

export default function DigitalTransformSection() {
  return (
    <section className="section section--paper section--rule sol-chapter" id="digital-transformation">
      <div className="wrap sol-chapter-in">
        <div className="sol-chapter-label">
          <span className="sol-num">01</span>
          <h2>
            Digital{" "}
            <em>Transformation</em>
          </h2>
          <p className="lede">
            Modern systems require more than visual redesign. They require
            structural reinvention.
          </p>
        </div>

        <div className="sol-chapter-body">
          <Ph
            id="sol-transform"
            tone="#0c62fb"
            ratio="4 / 3"
            alt="Engineers migrating infrastructure to scalable cloud architecture"
            sizes="(max-width: 980px) 100vw, 44vw"
          >
            <div className="ph-in">
              <strong>Image prompt</strong>
              <span>
                Editorial: a software architect drawing a system migration
                diagram on a glass whiteboard — cloud icons, arrows, server
                stacks. Bright modern office, cobalt accent lighting. No
                decorative items.
              </span>
            </div>
          </Ph>

          <div className="sol-items">
            <p className="sol-items-label">Our solutions focus on:</p>
            <ol className="sol-list">
              {items.map((item, i) => (
                <li key={item}>
                  <span className="sol-list-num">0{i + 1}</span>
                  <span className="sol-list-text">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
