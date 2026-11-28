import { SITE } from "@/lib/site";
import { Icon, type IconName } from "../Icon";
import { Reveal } from "../Reveal";
import { QuoteForm } from "./QuoteForm";

const ITEMS: { icon: IconName; label: string; value: string; href?: string }[] = [
  { icon: "pin", label: "Head office", value: SITE.address },
  { icon: "phone", label: "Phone", value: SITE.phone, href: SITE.phoneHref },
  { icon: "mail", label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: "clock", label: "Office hours", value: SITE.hours },
];

export function Contact() {
  return (
    <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.4fr]">
      <Reveal as="div" className="rounded-2xl bg-navy-900 p-7 text-mist md:p-10">
        <h3 className="mb-2 text-2xl font-semibold text-white">Let&apos;s talk freight</h3>
        <p className="mb-7">Tell us what you&apos;re moving and we&apos;ll come back with a clear, fixed quote. We reply within 24 hours.</p>
        <ul className="space-y-5">
          {ITEMS.map((it) => (
            <li key={it.label} className="flex gap-4">
              <span className="grid size-11.5 flex-none place-items-center rounded-xl bg-white/8 text-accent">
                <Icon name={it.icon} size={18} />
              </span>
              <div>
                <strong className="block text-[0.95rem] text-white">{it.label}</strong>
                {it.href ? <a href={it.href} className="hover:text-accent">{it.value}</a> : it.value}
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-7 rounded-xl border border-accent/35 bg-accent/12 p-5">
          <strong className="text-accent">Urgent freight?</strong>
          <br />
          Our after-hours dispatch line runs 24/7 for existing customers. Call {SITE.phone} and select option 2.
        </div>
      </Reveal>

      <QuoteForm />
    </div>
  );
}
