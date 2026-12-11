import Ph from "@/components/redesign/ui/Ph";

const items = [
  "Reduce repetitive manual tasks",
  "Improve data accuracy",
  "Accelerate processing cycles",
  "Integrate cross-platform workflows",
  "Enable real-time system coordination",
];

export default function ProcessAutoSection() {
  return (
    <section className="section section--paper section--rule sol-chapter" id="process-automation">
      <div className="wrap sol-chapter-in">
        <div className="sol-chapter-label">
          <span className="sol-num">03</span>
          <h2>
            Process <em>Automation</em>
          </h2>
          <p className="lede">
            Operational inefficiency limits scalability.
          </p>
        </div>

        <div className="sol-chapter-body">
          <Ph
            id="sol-automation"
            tone="#deff4d"
            ratio="4 / 3"
            alt="Automated workflow pipeline running across integrated systems"
            sizes="(max-width: 980px) 100vw, 44vw"
          >
            <div className="ph-in">
              <strong>Image prompt</strong>
              <span>
                Editorial overhead: a developer's desk with multiple screens
                showing automated workflow dashboards — green status
                indicators, timeline graphs, pipeline diagrams. Warm natural
                light from one side. Clean, minimal.
              </span>
            </div>
          </Ph>

          <div className="sol-items">
            <p className="sol-items-label">Process Automation</p>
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
