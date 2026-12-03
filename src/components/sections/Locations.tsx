"use client";

import Link from "next/link";
import { useState } from "react";
import { LOCATIONS } from "@/lib/data";
import { SectionHeading } from "../ui";

export function Locations() {
  const [active, setActive] = useState(0);
  const [dark, setDark] = useState(true);
  const hq = LOCATIONS[0];
  const loc = LOCATIONS[active];
  const controlStyle = dark ? "border-white/20 text-mist" : "border-line bg-white text-navy-900";

  return (
    <section id="locations" className={`section scroll-mt-20 ${dark ? "bg-navy-900 text-mist" : "bg-soft text-ink"}`}>
      <div className="container-x">
        <div className="flex flex-col items-start md:flex-row md:justify-between md:gap-6">
          <button
            type="button"
            role="switch"
            aria-checked={dark}
            onClick={() => setDark(!dark)}
            className={`mb-6 cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold hover:border-accent md:order-last ${controlStyle}`}
          >
            Dark mode <span aria-hidden="true" className="ml-1">{dark ? "On" : "Off"}</span>
          </button>
          <SectionHeading
            dark={dark}
            center={false}
            eyebrow="Locations"
            title="Serving Adelaide, Melbourne, Sydney, Canberra, Brisbane & Perth"
            text="Daily metro services and scheduled interstate linehaul connect every depot."
          />
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <div role="tablist" aria-label="Choose a city" className="mb-8 flex flex-wrap gap-2.5">
              {LOCATIONS.map((l, i) => (
                <button
                  key={l.city}
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => setActive(i)}
                  className={`cursor-pointer rounded-full border px-5 py-2.5 text-sm font-medium transition
                    ${i === active ? "border-accent bg-accent text-navy-950" : `${controlStyle} hover:border-accent`}`}
                >
                  {l.city}
                </button>
              ))}
            </div>

            <div key={loc.city} role="tabpanel" className="animate-fade-up">
              <h3 className={`mb-3 text-3xl font-semibold ${dark ? "text-white" : "text-navy-900"}`}>
                {loc.city}
                {loc.hq && <small className="ml-2 text-sm text-accent">· Head office</small>}
              </h3>
              <ul className="mb-6 list-disc space-y-1 pl-5">
                {loc.depots.map((d) => <li key={d}>{d}</li>)}
              </ul>
              <Link href="/contact#quote" className="btn btn-primary btn-sm">Quote from {loc.city}</Link>
            </div>
          </div>

          <div className="aspect-4/3 overflow-hidden rounded-2xl bg-navy-800">
            <svg viewBox="0 0 560 420" role="img" aria-label="Map of Australia highlighting Western Australia, South Australia, Queensland, New South Wales, Victoria and the Australian Capital Territory" className="size-full">
              <image href="/images/australia-service-map.svg" width="560" height="420" />
              <g aria-hidden="true" transform="translate(21 387)">
                <rect width="12" height="12" rx="2" fill="#a65319" />
                <text x="20" y="11" className="fill-mist text-[13px]">States and territory served</text>
              </g>
              <g stroke="rgb(255 196 135 / .65)" strokeWidth="2" strokeDasharray="6 6" fill="none">
                {LOCATIONS.slice(1).map((l) => (
                  <path key={l.city} d={`M${hq.x} ${hq.y} Q ${(hq.x + l.x) / 2} ${Math.min(hq.y, l.y) - 50} ${l.x} ${l.y}`} />
                ))}
              </g>
              {LOCATIONS.map((l, i) => (
                <g key={l.city} className="cursor-pointer" onClick={() => setActive(i)}>
                  <circle
                    cx={l.x}
                    cy={l.y}
                    r="6"
                    className={i === active ? "fill-white stroke-accent" : "fill-accent stroke-navy-900"}
                    strokeWidth={i === active ? 3 : 1.5}
                  />
                  <text x={l.x + 14} y={l.y + 4} paintOrder="stroke" stroke="#102746" strokeWidth="3" className="fill-white text-[13px] font-semibold">{l.city}</text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
