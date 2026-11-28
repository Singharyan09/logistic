import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Stats } from "@/components/sections/Stats";
import { CheckList, CtaBanner, Feature, IconCard, PageHero, SectionHeading } from "@/components/ui";
import { STATS } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description: "Our story, mission and values. A family-run logistics company that grew from one truck in Adelaide to six cities.",
};

const TIMELINE = [
  { year: "2011", title: "First tautliner on the road", text: "Metro deliveries across Adelaide." },
  { year: "2015", title: "Melbourne depot opens", text: "Daily Adelaide–Melbourne linehaul begins." },
  { year: "2019", title: "Cold chain & warehousing", text: "12,000 m² warehouse and refrigerated fleet added." },
  { year: "2024", title: "National network", text: "Sydney, Brisbane, Canberra and Perth connected." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        title="A logistics partner you can rely on"
        text="Fifteen years, one simple promise: your freight arrives when we say it will."
      />
      <Stats items={STATS.about} />

      <section className="section">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-gradient-to-br from-navy-800 to-[#2b5c9a] shadow-lift">
              <Image src="/images/about-warehouse.webp" alt="Warehouse aisle with pallet racking" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="absolute right-4 -bottom-6 rounded-2xl bg-accent px-6 py-5 font-display text-white shadow-lift lg:-right-5">
              <strong className="block text-4xl leading-none">98.7%</strong>On-time rate
            </div>
          </Reveal>
          <Reveal>
            <span className="eyebrow">Our mission</span>
            <h2 className="mb-4 text-3xl font-bold md:text-[2.6rem]">Make freight the easy part of your business</h2>
            <p className="text-muted">
              We combine a modern fleet, secure storage and honest communication so our clients can focus on what they do best.
              Freight forwarding, warehousing, inventory management and last-mile delivery, all handled by one team.
            </p>
            <CheckList items={["Customised logistics plans", "On-time delivery promise", "Fixed, transparent pricing", "Dedicated account managers"]} />
            <Link href="/contact#quote" className="btn btn-primary">Book a consultation →</Link>
          </Reveal>
        </div>
      </section>

      <section className="section bg-navy-900">
        <div className="container-x">
          <SectionHeading dark eyebrow="Why choose us" title="Four reasons clients stay with us" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <Feature icon="users" title="Experienced team" text="Drivers and dispatchers with decades of combined experience." />
            <Feature icon="chip" title="Smart technology" text="Route optimisation, temperature monitoring and live tracking." />
            <Feature icon="map" title="National coverage" text="Six depots linked by daily and weekly linehaul." />
            <Feature icon="headset" title="Real support" text="Talk to a person, not a ticket system. 24/7 dispatch." />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid items-start gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Our story</span>
            <h2 className="mb-4 text-3xl font-bold md:text-[2.6rem]">From one truck to six cities</h2>
            <p className="text-muted">
              What started as a single owner-driver doing Adelaide metro runs has grown into a national operation. We still answer
              the phone the same way we did on day one.
            </p>
          </Reveal>
          <Reveal as="div">
            <ol className="ml-2 border-l-2 border-line pl-8">
              {TIMELINE.map((t) => (
                <li key={t.year} className="relative mb-8 last:mb-0">
                  <span className="absolute top-1 -left-10 size-3.5 rounded-full bg-accent ring-4 ring-accent/20" />
                  <strong className="font-display text-accent">{t.year}</strong>
                  <h4 className="my-1 font-semibold">{t.title}</h4>
                  <p className="text-muted">{t.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container-x">
          <SectionHeading eyebrow="Our values" title="What we stand for" />
          <div className="grid gap-7 md:grid-cols-3">
            <IconCard icon="shield" title="Trust & integrity" text="We quote honestly and do what we say." />
            <IconCard icon="heart" title="Customer first" text="Every decision starts with what's best for your freight." />
            <IconCard icon="users" title="Community focused" text="Local jobs, local suppliers, safer roads." />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <CtaBanner title="Ready to move?" text="Let's talk about your freight today." cta="Let's Talk" />
        </div>
      </section>
    </>
  );
}
