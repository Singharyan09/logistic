"use client";

import { useEffect, useState } from "react";

export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed right-5 bottom-5 z-40 size-12 cursor-pointer rounded-full bg-accent text-xl text-white shadow-lift transition-all
        ${show ? "visible translate-y-0 opacity-100" : "invisible translate-y-2.5 opacity-0"}`}
    >
      ↑
    </button>
  );
}
