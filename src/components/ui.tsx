import type { ReactNode } from "react";
import Link from "next/link";
import { Reveal } from "./Reveal";
import { Icon, type IconName } from "./Icon";

export function SectionHeading({
  eyebrow,
  title,
  text,
  center = true,
  dark = false,
}: {
  eyebrow: string;
  title?: ReactNode;
  text?: string;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <Reveal className={`mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      {title && (
        <h2 className={`mb-3 text-3xl font-bold md:text-[2.6rem] ${dark ? "text-white" : ""}`}>{title}</h2>
      )}
      {text && <p className={`text-lg ${dark ? "text-[#9fb0c8]" : "text-muted"}`}>{text}</p>}
    </Reveal>
  );
}

export function PageHero({ crumb, title, text }: { crumb: string; title: string; text: string }) {
  return (
    <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-[#1f4a80] pt-28 pb-22 text-white">
      <div className="container-x">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-[#9fb0c8]">
          <Link href="/" className="hover:text-accent">Home</Link> / {crumb}
        </nav>
        <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl">{title}</h1>
        <p className="max-w-xl text-lg text-mist">{text}</p>
      </div>
    </section>
  );
}

export function CheckList({ items, cols = 2 }: { items: string[]; cols?: 1 | 2 }) {
  return (
    <ul className={`my-6 grid gap-x-6 gap-y-3 ${cols === 2 ? "sm:grid-cols-2" : ""}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 font-medium">
          <span className="mt-0.5 grid size-5.5 flex-none place-items-center rounded-full bg-accent/12 text-accent">
            <Icon name="check" size={12} strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Feature({ icon, title, text }: { icon: IconName; title: string; text: string }) {
  return (
    <Reveal className="flex gap-4">
      <span className="grid size-13 flex-none place-items-center rounded-xl bg-accent text-white">
        <Icon name={icon} size={26} />
      </span>
      <div>
        <h3 className="mb-1 text-lg font-semibold text-white">{title}</h3>
        <p className="text-sm text-[#9fb0c8]">{text}</p>
      </div>
    </Reveal>
  );
}

export function IconCard({ icon, title, text, cta }: { icon: IconName; title: string; text: string; cta?: string }) {
  return (
    <Reveal className="group relative overflow-hidden rounded-2xl border border-line bg-white p-7 transition hover:-translate-y-1 hover:border-transparent hover:shadow-lift">
      <div className="mb-5 grid size-14 place-items-center rounded-xl bg-accent/10 text-accent">
        <Icon name={icon} size={28} />
      </div>
      <h3 className="mb-2 text-lg font-semibold">{title}</h3>
      <p className="mb-4 text-sm text-muted">{text}</p>
      {cta && <Link href="/contact#quote" className="read-more">{cta} →</Link>}
      <span className="absolute bottom-0 left-0 h-0.75 w-0 bg-accent transition-all duration-300 group-hover:w-full" />
    </Reveal>
  );
}

export function CtaBanner({ title, text, cta = "Request a Quote" }: { title: string; text: string; cta?: string }) {
  return (
    <Reveal className="flex flex-wrap items-center justify-between gap-8 rounded-3xl bg-gradient-to-r from-accent to-accent-dark px-7 py-10 text-white md:px-16 md:py-16">
      <div>
        <h2 className="mb-1 text-2xl font-bold text-white md:text-4xl">{title}</h2>
        <p className="text-orange-50">{text}</p>
      </div>
      <Link href="/contact#quote" className="btn btn-dark">{cta} →</Link>
    </Reveal>
  );
}
