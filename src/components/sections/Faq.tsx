"use client";

import { useId, useState } from "react";
import { FAQS } from "@/lib/data";
import { SectionHeading } from "../ui";

export function Faq({ title = "Have questions?", soft = true }: { title?: string; soft?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();

  return (
    <section className={`section ${soft ? "bg-soft" : ""}`}>
      <div className="container-x">
        <SectionHeading eyebrow="FAQ" title={title} />
        <div className="mx-auto max-w-3xl space-y-3.5">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`overflow-hidden rounded-xl border bg-white transition ${isOpen ? "border-accent/40" : "border-line"}`}>
                <h3>
                  <button
                    aria-expanded={isOpen}
                    aria-controls={`${id}-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5.5 py-5 text-left font-display font-semibold text-navy-900"
                  >
                    {f.q}
                    <span className={`text-2xl leading-none text-accent transition-transform ${isOpen ? "rotate-45" : ""}`}>+</span>
                  </button>
                </h3>
                <div
                  id={`${id}-${i}`}
                  role="region"
                  className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5.5 pb-5 text-muted">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
