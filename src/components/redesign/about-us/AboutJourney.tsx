import { timelineData } from "@/data/timelineData";

export default function AboutJourney() {
  const sorted = [...timelineData].sort(
    (a, b) => parseInt(b.year) - parseInt(a.year)
  );

  return (
    <section className="section about-journey" id="journey">
      <div className="wrap">
        <div className="head">
          <h2>
            The road to{" "}
            <em>engineering scale.</em>
          </h2>
          <p className="lede">
            A relentless pursuit of technical excellence, evolving from a small
            functional unit into an international hybrid powerhouse.
          </p>
        </div>

        <table className="about-timeline">
          <tbody>
            {sorted.map((item) => {
              const isGoal = "isGoal" in item && item.isGoal;
              return (
                <tr key={item.year} className={isGoal ? "about-timeline-row about-timeline-row--goal" : "about-timeline-row"}>
                  <td className="about-tl-year">
                    {item.year}
                    {isGoal && <span>In progress</span>}
                  </td>
                  <td className="about-tl-title">{item.title}</td>
                  <td className="about-tl-desc">{item.description}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
