import Ph from "@/components/redesign/ui/Ph";

const items = [
  "Identify high-impact automation opportunities",
  "Integrate AI into existing workflows",
  "Deploy intelligent agents and recommendation systems",
  "Implement OCR and data intelligence pipelines",
  "Build AI-driven decision support systems",
];

export default function AiAdoptionSection() {
  return (
    <section className="section section--rule sol-chapter sol-chapter--alt" id="ai-adoption">
      <div className="wrap sol-chapter-in">
        <div className="sol-chapter-label">
          <span className="sol-num">02</span>
          <h2>
            AI <em>Adoption</em>
          </h2>
          <p className="lede">
            Artificial Intelligence must be implemented responsibly and
            strategically.
          </p>
        </div>

        <div className="sol-chapter-body">
          <div className="sol-items">
            <p className="sol-items-label">Our AI Adoption solutions help organizations:</p>
            <ol className="sol-list">
              {items.map((item, i) => (
                <li key={item}>
                  <span className="sol-list-num">0{i + 1}</span>
                  <span className="sol-list-text">{item}</span>
                </li>
              ))}
            </ol>
            <p className="sol-pull">
              AI is integrated where it creates measurable value —
              not where it creates noise.
            </p>
          </div>

          <Ph
            id="sol-ai"
            tone="#c7b9ff"
            ratio="4 / 3"
            alt="AI workflow integration across enterprise systems"
            sizes="(max-width: 980px) 100vw, 44vw"
          >
            <div className="ph-in">
              <strong>Image prompt</strong>
              <span>
                Editorial: a data scientist reviewing an AI pipeline on a
                large curved monitor — neural network visualisations, model
                outputs, clean workspace. Lavender and cobalt ambient tones.
                Side lighting. No clutter.
              </span>
            </div>
          </Ph>
        </div>
      </div>
    </section>
  );
}
