import { PARTNERS } from "@/lib/data";
import { Icon } from "../Icon";

export function Partners() {
  // Rendered twice so the -50% translate loops seamlessly.
  const row = [...PARTNERS, ...PARTNERS];
  return (
    <section className="pt-24 pb-10" aria-label="Trusted partners">
      <div className="container-x">
        <p className="eyebrow mb-8 block text-center">Trusted partners</p>
        <div className="group overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <ul className="flex w-max gap-16 motion-safe:animate-marquee group-hover:[animation-play-state:paused]">
            {row.map((p, i) => (
              <li
                key={i}
                aria-hidden={i >= PARTNERS.length}
                className="flex items-center gap-2 font-display text-[1.35rem] font-bold whitespace-nowrap text-[#9aa6b6] transition hover:text-navy-900"
              >
                <Icon name="box" size={26} /> {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
