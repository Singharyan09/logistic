"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { TESTIMONIALS } from "@/lib/data";
import { SectionHeading } from "../ui";

const slideWidth = (track: HTMLElement) =>
  (track.firstElementChild as HTMLElement | null)?.offsetWidth || 1;

const maxIndex = (track: HTMLElement) =>
  Math.round((track.scrollWidth - track.clientWidth) / slideWidth(track));

/** Scroll-snap carousel: native swipe on touch, buttons + dots + autoplay on top. */
export function Testimonials() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [pages, setPages] = useState(TESTIMONIALS.length); // reachable positions; depends on slides per view

  const goTo = useCallback((i: number) => {
    const t = trackRef.current;
    if (!t) return;
    const max = maxIndex(t);
    const next = i > max ? 0 : i < 0 ? max : i;
    t.scrollTo({ left: next * slideWidth(t), behavior: "smooth" });
  }, []);

  // Keep dots in sync with manual swipes/scrolls.
  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    const onScroll = () => setIndex(Math.round(t.scrollLeft / slideWidth(t)));
    const ro = new ResizeObserver(() => setPages(maxIndex(t) + 1));
    ro.observe(t);
    t.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      t.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => goTo(index + 1), 5000);
    return () => clearInterval(id);
  }, [index, paused, goTo]);

  return (
    <section className="section bg-soft" aria-roledescription="carousel" aria-label="Client testimonials">
      <div className="container-x">
        <SectionHeading eyebrow="Testimonials" title="What our clients say" />

        <ul
          ref={trackRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="-mx-3.5 flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {TESTIMONIALS.map((t) => (
            <li key={t.name} className="shrink-0 basis-full snap-start px-3.5 sm:basis-1/2 lg:basis-1/3">
              <figure className="h-full rounded-2xl bg-white p-8 shadow-card">
                <div className="mb-3 tracking-widest text-[#ffb400]" aria-label="5 out of 5 stars">★★★★★</div>
                <blockquote className="mb-6">“{t.text}”</blockquote>
                <figcaption className="flex items-center gap-3">
                  <span className="grid size-11.5 place-items-center rounded-full bg-navy-800 font-semibold text-white">
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                  <span>
                    <strong className="block text-navy-900">{t.name}</strong>
                    <small className="text-muted">{t.role}</small>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex items-center justify-center gap-4">
          <CarouselButton label="Previous" onClick={() => goTo(index - 1)}>←</CarouselButton>
          <div className="flex gap-2">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
                onClick={() => goTo(i)}
                className={`h-2.25 cursor-pointer rounded-full transition-all ${i === index ? "w-6.5 bg-accent" : "w-2.25 bg-[#c8d0db]"}`}
              />
            ))}
          </div>
          <CarouselButton label="Next" onClick={() => goTo(index + 1)}>→</CarouselButton>
        </div>
      </div>
    </section>
  );
}

function CarouselButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      aria-label={label}
      onClick={onClick}
      className="size-11 cursor-pointer rounded-full border border-line bg-white text-lg transition hover:border-accent hover:bg-accent hover:text-white"
    >
      {children}
    </button>
  );
}
