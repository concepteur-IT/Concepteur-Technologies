"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

export type NumberItem = {
  value: string;
  plus?: boolean;
  label: string;
  text: string;
};

/**
 * Numbers that roll like an odometer when the grid scrolls into view; the "+" then pops in.
 * Without JavaScript, or with reduced motion, the plain numbers are shown.
 */
export default function NumbersGrid({
  items,
  className = "",
}: {
  items: NumberItem[];
  className?: string;
}) {
  const gridRef = useRef<HTMLDListElement>(null);
  const [cellWidth, setCellWidth] = useState<number | null>(null); // widest digit, in px
  const [rolling, setRolling] = useState(false);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // every digit cell is as wide as the widest digit, so spinning digits never overlap
    const dt = grid.querySelector("dt");
    if (dt) {
      const probe = document.createElement("span");
      probe.style.cssText = "position:absolute;visibility:hidden;white-space:pre";
      dt.appendChild(probe);
      let widest = 0;
      for (let d = 0; d < 10; d += 1) {
        probe.textContent = String(d);
        widest = Math.max(widest, probe.getBoundingClientRect().width);
      }
      dt.removeChild(probe);
      setCellWidth(widest);
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRolling(true);
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(grid);
    return () => io.disconnect();
  }, []);

  const armed = cellWidth !== null;

  return (
    <dl className={`num-grid ${className}`.trim()} ref={gridRef}>
      {items.map((item, k) => {
        const digits = item.value.split("");
        return (
          <div key={item.label}>
            <dt
              className={`${armed ? "armed" : ""} ${rolling ? "rolling" : ""}`.trim()}
              aria-label={item.plus ? `${item.value}+` : item.value}
            >
              {armed
                ? digits.map((ch, j) => {
                    const wait = k * 0.15 + j * 0.12;
                    const dur = 1.5 + j * 0.35;
                    const strip = {
                      "--n": 10 + parseInt(ch, 10),
                      "--w": `${wait}s`,
                      "--d": `${dur}s`,
                    } as CSSProperties;
                    return (
                      <span
                        key={j}
                        className="od"
                        aria-hidden="true"
                        style={{ width: cellWidth }}
                      >
                        <span className="od-strip" style={strip}>
                          {Array.from({ length: 20 }, (_, i) => (
                            <b key={i}>{i % 10}</b>
                          ))}
                        </span>
                      </span>
                    );
                  })
                : item.value}
              {item.plus && (
                <i
                  aria-hidden="true"
                  style={
                    {
                      "--pw": `${k * 0.15 + digits.length * 0.12 + 1.3}s`,
                    } as CSSProperties
                  }
                >
                  +
                </i>
              )}
            </dt>
            <dd className="l">{item.label}</dd>
            <dd>{item.text}</dd>
          </div>
        );
      })}
    </dl>
  );
}
