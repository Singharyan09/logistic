"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FLEET, FLEET_FILTERS, type FleetCategory } from "@/lib/data";
import { Icon } from "../Icon";
import { SectionHeading } from "../ui";

const TAG: Record<FleetCategory, string> = { trucks: "Truck", cold: "Cold chain", vans: "Van" };

export function Fleet({ title = "The right vehicle for every load", eyebrow = "Our fleet" }: { title?: string; eyebrow?: string }) {
  const [filter, setFilter] = useState<FleetCategory | "all">("all");
  const vehicles = filter === "all" ? FLEET : FLEET.filter((v) => v.cat === filter);

  return (
    <section id="fleet" className="section scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          text="From 1-tonne vans to prime movers, every vehicle is maintained in-house and tracked in real time."
        />

        <div role="tablist" aria-label="Filter vehicles" className="mb-9 flex flex-wrap justify-center gap-2.5">
          {FLEET_FILTERS.map((f) => (
            <button
              key={f.value}
              role="tab"
              aria-selected={filter === f.value}
              onClick={() => setFilter(f.value)}
              className={`cursor-pointer rounded-full border px-5 py-2.5 text-sm font-medium transition
                ${filter === f.value ? "border-navy-900 bg-navy-900 text-white" : "border-line bg-white text-navy-900 hover:border-accent hover:text-accent"}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {vehicles.map((v) => (
            <article
              key={v.name}
              className="flex animate-fade-up flex-col overflow-hidden rounded-2xl bg-white shadow-card transition hover:-translate-y-1.5 hover:shadow-lift"
            >
              <div
                className="group/media relative aspect-16/10 overflow-hidden"
                style={{ backgroundImage: `linear-gradient(135deg, ${v.from}, ${v.to})` }}
              >
                <Image
                  src={v.image}
                  alt={`${v.name} truck`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover/media:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-transparent to-navy-950/25" />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-accent px-3 py-1 text-[0.7rem] font-semibold tracking-wide text-white uppercase">
                  {TAG[v.cat]}
                </span>
                <span className="absolute right-3.5 bottom-3.5 grid size-10 place-items-center rounded-lg bg-white/15 text-white backdrop-blur">
                  <Icon name={v.icon} size={22} />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="mb-1.5 text-lg font-semibold">{v.name}</h3>
                <p className="mb-4 flex-1 text-sm text-muted">{v.desc}</p>
                <ul className="mb-4 flex flex-wrap gap-1.5">
                  {v.specs.map((s) => (
                    <li key={s} className="rounded-md bg-soft px-2.5 py-1 text-xs font-medium text-navy-800">{s}</li>
                  ))}
                </ul>
                <Link href="/contact#quote" className="read-more">Book this vehicle →</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
