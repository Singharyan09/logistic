import type { Metadata } from "next";
import Link from "next/link";
import { Fleet } from "@/components/sections/Fleet";
import { Storage } from "@/components/sections/Storage";
import { Reveal } from "@/components/Reveal";
import { CheckList, Feature, PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services: Fleet, Storage & Technology",
  description: "Crane trucks, tautliners, refrigerated transport, vans and secure storage, backed by real-time tracking and proof of delivery.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        title="Our Fleet & Services"
        text="Everything you need to move and store freight, from a single pallet to a full interstate convoy."
      />

      <Fleet eyebrow="Fleet" title="Vehicles for every job" />

      <section id="technology" className="section scroll-mt-20 bg-navy-900">
        <div className="container-x">
          <SectionHeading dark eyebrow="Technology & support" title="Visibility from pickup to proof of delivery" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <Feature icon="pin" title="Real-time tracking" text="Live GPS location and ETA for every consignment." />
            <Feature icon="camera" title="Proof of delivery" text="Photo and e-signature captured at drop-off." />
            <Feature icon="dashboard" title="Client dashboard" text="Bookings, invoices and reports in one portal." />
            <Feature icon="headset" title="24/7 dispatch" text="A real person on the line, day or night." />
          </div>
        </div>
      </section>

      <Storage title="Storage solutions" />

      <section className="section bg-soft">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Why choose us</span>
            <h2 className="text-3xl font-bold md:text-[2.6rem]">Freight done properly</h2>
            <CheckList
              cols={1}
              items={[
                "Experienced, inducted and licensed drivers",
                "Modern fleet serviced in-house",
                "Transparent, fixed pricing with no surprise fees",
                "On-time delivery with live ETAs",
                "Goods-in-transit insurance on every load",
              ]}
            />
          </Reveal>
          <Reveal className="rounded-3xl bg-gradient-to-br from-accent to-accent-dark p-10 text-white md:p-14">
            <h2 className="mb-2 text-3xl font-bold text-white">Ready to optimise your logistics?</h2>
            <p className="mb-6 text-orange-50">Tell us your volumes and lanes. We&apos;ll build a plan around them.</p>
            <Link href="/contact#quote" className="btn btn-dark">Request a Quote →</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
