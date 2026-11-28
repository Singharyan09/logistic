import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui";
import { CREDITS } from "@/lib/credits";

export const metadata: Metadata = {
  title: "Photo Credits",
  description: "Attribution for the openly licensed photos used on this site.",
};

export default function CreditsPage() {
  return (
    <>
      <PageHero
        crumb="Photo credits"
        title="Photo credits"
        text="Every photo on this site is openly licensed. Thank you to the photographers who shared their work."
      />
      <section className="section">
        <div className="container-x">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CREDITS.map((c) => (
              <li key={c.file} className="overflow-hidden rounded-2xl border border-line bg-white">
                <div className="relative aspect-16/10 bg-soft">
                  <Image src={`/images/${c.file}`} alt={c.title} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="p-5 text-sm">
                  <p className="mb-1 font-semibold text-navy-900">
                    <a href={c.source} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                      “{c.title}”
                    </a>
                  </p>
                  <p className="text-muted">
                    by {c.creator}, licensed under{" "}
                    <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer license" className="text-accent hover:underline">
                      {c.license}
                    </a>
                    . Resized and cropped.
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
