import Ph from "@/components/redesign/ui/Ph";

const items = [
  "Codebase restructuring",
  "Database optimization",
  "Infrastructure migration",
  "API-first re-architecture",
  "Security reinforcement",
];

export default function LegacyModernSection() {
  return (
    <section className="section section--rule sol-chapter sol-chapter--alt" id="legacy-modernization">
      <div className="wrap sol-chapter-in">
        <div className="sol-chapter-label">
          <span className="sol-num">04</span>
          <h2>
            Legacy <em>Modernization</em>
          </h2>
          <p className="lede">
            Outdated systems create risk, cost, and performance bottlenecks.
          </p>
        </div>

        <div className="sol-chapter-body">
          <div className="sol-items">
            <p className="sol-items-label">Our modernization approach includes:</p>
            <ol className="sol-list">
              {items.map((item, i) => (
                <li key={item}>
                  <span className="sol-list-num">0{i + 1}</span>
                  <span className="sol-list-text">{item}</span>
                </li>
              ))}
            </ol>
          </div>

          <Ph
            id="sol-legacy"
            tone="#000a25"
            ratio="4 / 3"
            alt="Infrastructure modernization: migrating legacy systems to modern architecture"
            sizes="(max-width: 980px) 100vw, 44vw"
          >
            <div className="ph-in">
              <strong>Image prompt</strong>
              <span>
                Editorial: a backend engineer at a desk with a large screen
                showing a code refactor diff — old code on the left, new
                clean architecture on the right. Dark theme IDE, cool studio
                lighting. No background clutter.
              </span>
            </div>
          </Ph>
        </div>
      </div>
    </section>
  );
}
