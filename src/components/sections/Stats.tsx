"use client";

import { useEffect, useRef, useState } from "react";

type Stat = { value: number; label: string };

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  // Render the real value on the server so the page never shows "0+".
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min((now - start) / 1600, 1);
          setDisplay(Math.floor(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString("en-AU")}
    </span>
  );
}

export function Stats({ items }: { items: Stat[] }) {
  return (
    <section className="relative z-10 -mt-18">
      <div className="container-x">
        <dl className="grid grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-lift lg:grid-cols-4">
          {items.map((s, i) => (
            <div
              key={s.label}
              className={`border-line px-6 py-9 text-center
                ${i % 2 === 0 ? "border-r" : ""} ${i === 1 ? "lg:border-r" : ""} ${i < 2 ? "border-b lg:border-b-0" : ""}`}
            >
              <dd className="font-display text-[2.6rem] leading-none font-bold text-navy-900">
                <Counter value={s.value} />
                <span className="text-accent">+</span>
              </dd>
              <dt className="mt-2 text-sm text-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
