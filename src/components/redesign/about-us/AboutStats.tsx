"use client";

import { useEffect, useRef, useState } from "react";
import { statsData } from "@/data/statsData";

type Stat = { value: number; suffix: string; label: string; description: string };

function useOdometer(value: number, armed: boolean, delay: number) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!armed) return;
    const id = setTimeout(() => {
      let start: number | null = null;
      const dur = 1800;
      const step = (ts: number) => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / dur, 1);
        const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
        setDisplay(Math.round(eased * value));
        if (p < 1) requestAnimationFrame(step);
        else setDisplay(value);
      };
      requestAnimationFrame(step);
    }, delay);
    return () => clearTimeout(id);
  }, [armed, value, delay]);
  return display;
}

function StatItem({ stat, armed, index }: { stat: Stat; armed: boolean; index: number }) {
  const count = useOdometer(stat.value, armed, index * 180);
  return (
    <div className="about-stat">
      <dt>
        {count}
        <i>{stat.suffix}</i>
      </dt>
      <dd>
        <strong>{stat.label}</strong>
        {stat.description}
      </dd>
    </div>
  );
}

export default function AboutStats() {
  const ref = useRef<HTMLElement | null>(null);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setArmed(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="about-stats" ref={ref}>
      <div className="wrap">
        <dl className="about-stat-grid">
          {statsData.map((s, i) => (
            <StatItem key={s.label} stat={s} armed={armed} index={i} />
          ))}
          <div className="about-stat about-stat--text">
            <dt>100<i>%</i></dt>
            <dd><strong>Project success rate</strong>Across every engagement, delivered on time and on spec.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
