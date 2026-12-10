"use client";

import { useEffect, useState } from "react";

type Props = {
  lines: [string, string][];
  /** pause after a line is finished, before the next one types */
  holdMs?: number;
  /** delay between characters */
  speedMs?: number;
};

/** "We build <word><ending>" typed character by character; holds, then moves to the next line. */
export default function TypedLine({ lines, holdMs = 1000, speedMs = 42 }: Props) {
  const [word, setWord] = useState(lines[0][0]);
  const [tail, setTail] = useState(lines[0][1]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    let index = 0;

    const type = (text: string, set: (v: string) => void, done: () => void) => {
      let n = 0;
      const step = () => {
        if (cancelled) return;
        n += 1;
        set(text.slice(0, n));
        if (n < text.length) timer = setTimeout(step, speedMs);
        else done();
      };
      step();
    };

    const cycle = () => {
      if (cancelled) return;
      setWord("");
      setTail("");
      const [w, t] = lines[index];
      type(w, setWord, () =>
        type(t, setTail, () => {
          timer = setTimeout(() => {
            index = (index + 1) % lines.length;
            cycle();
          }, holdMs);
        }),
      );
    };

    cycle();
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [lines, holdMs, speedMs]);

  return (
    <div className="hv hv-4 on">
      <span>We build </span>
      <b className="rot">{word}</b>
      <span className="tail">{tail}</span>
    </div>
  );
}
