import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact Us | Get a Free Freight Quote",
  description: "Request a free freight or storage quote. We reply within 24 hours.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        title="Get in touch"
        text="Need a quote, have a question, or want to discuss a regular contract? We're here to help."
      />

      <section className="section">
        <div className="container-x">
          <Contact />
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container-x">
          <SectionHeading eyebrow="Find us" title="Our head office" />
          <Reveal className="h-95 overflow-hidden rounded-2xl shadow-card">
            <iframe
              title="Office location map"
              loading="lazy"
              className="size-full border-0"
              src="https://www.openstreetmap.org/export/embed.html?bbox=138.52%2C-34.87%2C138.60%2C-34.82&layer=mapnik"
            />
          </Reveal>
        </div>
      </section>

      <Faq title="Common questions" soft={false} />
    </>
  );
}
