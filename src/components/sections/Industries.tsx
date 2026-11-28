import Image from "next/image";
import Link from "next/link";
import { INDUSTRIES } from "@/lib/data";
import { Icon } from "../Icon";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../ui";

export function Industries() {
  return (
    <section id="industries" className="section scroll-mt-20 bg-soft">
      <div className="container-x">
        <SectionHeading
          eyebrow="Industries we serve"
          title="Logistics built for your sector"
          text="Every industry moves differently. We tailor vehicles, handling and scheduling to match."
        />
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind) => (
            <Reveal key={ind.name}>
              <Link
                href="/contact#quote"
                style={{ backgroundImage: `linear-gradient(135deg, ${ind.from}, ${ind.to})` }}
                className="group relative flex aspect-4/3 items-end overflow-hidden rounded-2xl text-white shadow-card"
              >
                <Image
                  src={ind.image}
                  alt={`${ind.name} logistics`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/45 to-navy-950/10 transition duration-300 group-hover:from-accent/90 group-hover:via-accent/30 group-hover:to-navy-950/20" />
                <span className="absolute top-5 right-5 grid size-13 place-items-center rounded-xl bg-white/15 backdrop-blur">
                  <Icon name={ind.icon} size={26} />
                </span>
                <div className="relative p-6">
                  <h3 className="mb-1 text-xl font-semibold text-white">{ind.name}</h3>
                  <p className="mb-2 text-sm text-[#dbe3ee]">{ind.desc}</p>
                  <span className="read-more text-white">Read more →</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
