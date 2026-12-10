import Ph from "@/components/redesign/ui/Ph";
import NumbersGrid from "./NumbersGrid";
import { NUMBERS } from "@/data/redesign/home";

export default function NumbersSection() {
  const [a, b, c] = NUMBERS.title;
  return (
    <section className="numbers">
      <div className="wrap">
        <h2>
          {a}
          <em>{b}</em>
          {c}
        </h2>
        <NumbersGrid items={NUMBERS.items} />
        <Ph band id="numbers-band" ratio="21 / 9" tone="#7fadff" alt="Engineering floor" sizes="100vw" />
      </div>
    </section>
  );
}
