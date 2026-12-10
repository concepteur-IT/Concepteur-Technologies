import NumbersGrid from "@/components/redesign/home/NumbersGrid";
import { WHO_STORY } from "@/data/redesign/whoWeAre";

export default function StorySection() {
  const [a, b, c] = WHO_STORY.title;
  return (
    <section className="numbers" id="story">
      <div className="wrap">
        <h2>
          {a}
          <em>{b}</em>
          {c}
        </h2>
        <NumbersGrid className="who-num" items={WHO_STORY.items} />
      </div>
    </section>
  );
}
