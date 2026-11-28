"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Fades children up when they scroll into view. Respects prefers-reduced-motion. */
export function Reveal({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={`${className} transition-[opacity,translate] duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "motion-safe:translate-y-7 motion-safe:opacity-0"
      }`}
    >
      {children}
    </Tag>
  );
}
