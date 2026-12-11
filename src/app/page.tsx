import Image from "next/image";
import Link from "next/link";
import { LocationsRedirect } from "@/components/LocationsRedirect";
import { Reveal } from "@/components/Reveal";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Fleet } from "@/components/sections/Fleet";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Locations } from "@/components/sections/Locations";
import { Partners } from "@/components/sections/Partners";
import { Stats } from "@/components/sections/Stats";
import { Storage } from "@/components/sections/Storage";
import { Testimonials } from "@/components/sections/Testimonials";
import { CheckList, CtaBanner, SectionHeading } from "@/components/ui";
import { STATS } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <LocationsRedirect />
      <Hero />
      <Stats items={STATS.home} />

      {/* About teaser */}
      <section className="section">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-gradient-to-br from-navy-800 to-[#2b5c9a] shadow-lift">
              <Image src="/images/about-fleet.webp" alt="Row of parked delivery trucks" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="absolute right-4 -bottom-6 rounded-2xl bg-accent px-6 py-5 font-display text-white shadow-lift lg:-right-5">
              <strong className="block text-4xl leading-none">15+</strong>Years on the road
            </div>
          </Reveal>
          <Reveal>
            <span className="eyebrow">About Haulix</span>
            <h2 className="mb-4 text-3xl font-bold md:text-[2.6rem]">Your trusted partner in transport &amp; logistics</h2>
            <p className="text-muted">
              We started with a single tautliner in Adelaide. Today we run a modern, GPS-tracked fleet and secure storage yards
              across six cities, helping businesses of every size move freight without the headaches.
            </p>
            <CheckList
              items={[
                "Metro & interstate transport",
                "Warehousing & distribution",
                "Cold-chain logistics",
                "Crane & oversize loads",
                "Taxi trucks & couriers",
                "Labour hire & manpower",
              ]}
            />
            <Link href="/about" className="btn btn-outline">More about us →</Link>
          </Reveal>
        </div>
      </section>

      <Industries />
      <Fleet />
      <Locations />
      <Storage />

      <div className="container-x">
        <CtaBanner
          title="Need flexible freight transport?"
          text="Our tautliners deliver speed and versatility. Get a fixed price in under 24 hours."
        />
      </div>

      <Partners />
      <Testimonials />

      <section id="contact" className="section scroll-mt-20">
        <div className="container-x">
          <SectionHeading eyebrow="Get a quote" title="Ready to move your freight?" />
          <Contact />
        </div>
      </section>

      <Faq />
    </>
  );
}
