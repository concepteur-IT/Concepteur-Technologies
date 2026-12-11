import Ph from "@/components/redesign/ui/Ph";

const items = [
  "Horizontal scalability",
  "Database efficiency",
  "Infrastructure cost control",
  "Security resilience",
  "Future feature expansion",
];

export default function ScaleSection() {
  return (
    <section className="section edge-scale" id="scale">
      <div className="wrap edge-scale-in">
        <div className="edge-scale-left">
          <h2>
            Built for <em>scale</em> —<br />
            not just delivery
          </h2>
          <div className="edge-scale-body">
            <p>We do not build short-term projects. We engineer scalable digital systems.</p>
            <p className="edge-scale-sub">Every product is evaluated for:</p>
            <ul className="edge-scale-list">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="edge-scale-right">
          <Ph
            id="edge-scale-ph"
            ratio="4 / 3"
            tone="#000a25"
            alt="Infrastructure and scale architecture"
            sizes="(max-width: 980px) 100vw, 44vw"
          >
            <div className="ph-in">
              <strong>Image prompt</strong>
              <span>Wide editorial: a DevOps engineer reviewing a cloud monitoring dashboard — green status indicators, deployment pipeline visualizations, infrastructure diagrams on large screens, bright modern office. No blue or lime clothing.</span>
            </div>
          </Ph>
          <div className="edge-scale-callout">
            <p>AI helps accelerate workflows. Engineering ensures long-term stability.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
