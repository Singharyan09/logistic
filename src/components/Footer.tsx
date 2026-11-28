import Link from "next/link";
import { INDUSTRIES } from "@/lib/data";
import { SITE } from "@/lib/site";
import { Logo } from "./Logo";

const SOCIALS = [
  { label: "LinkedIn", d: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.7 4.8 6.1V21h-4v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21H9z" },
  { label: "Facebook", d: "M14 9h3V5h-3c-2.8 0-4 1.8-4 4.5V11H7v4h3v8h4v-8h3l1-4h-4V9.5c0-.4.3-.5 1-.5z" },
  { label: "Instagram", d: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm5.5-9.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 2c-2.7 0-3 0-4.1.1C4.3 2.2 2.2 4.3 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.1 3.6 2.2 5.7 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.6-.1 5.7-2.2 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.1-3.6-2.2-5.7-5.8-5.8C15 2 14.7 2 12 2z" },
  { label: "YouTube", d: "M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15.1V8.9l5.7 3.1z" },
];

const SERVICE_LINKS = [
  { href: "/services#fleet", label: "Our Fleet" },
  { href: "/services#storage", label: "Storage Solutions" },
  { href: "/services#technology", label: "Technology" },
  { href: "/services#fleet", label: "Refrigerated Transport" },
  { href: "/services#storage", label: "Warehousing" },
];

export function Footer() {
  return (
    <footer className="bg-navy-950 pt-20 text-[0.93rem] text-[#9fb0c8]">
      <div className="container-x grid gap-10 pb-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4">End-to-end freight, fleet and storage solutions across Australia. Moving your business forward, on time.</p>
          <div className="mt-5 flex gap-2.5">
            {SOCIALS.map((s) => (
              <a key={s.label} href="#" aria-label={s.label} className="grid size-9.5 place-items-center rounded-full bg-white/7 transition hover:bg-accent hover:text-white">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={s.d} /></svg>
              </a>
            ))}
          </div>
        </div>

        <FooterCol title="Services">
          {SERVICE_LINKS.map((l) => <li key={l.label}><Link href={l.href} className="hover:text-accent">{l.label}</Link></li>)}
        </FooterCol>

        <FooterCol title="Industries">
          {INDUSTRIES.map((i) => <li key={i.name}><Link href="/#industries" className="hover:text-accent">{i.name}</Link></li>)}
        </FooterCol>

        <FooterCol title="Contact">
          <li><a href={SITE.phoneHref} className="hover:text-accent">{SITE.phone}</a></li>
          <li><a href={`mailto:${SITE.email}`} className="hover:text-accent">{SITE.email}</a></li>
          <li>{SITE.address}</li>
          <li>{SITE.hours}</li>
          <li><Link href="/contact#quote" className="btn btn-primary btn-sm mt-2">Get a Quote</Link></li>
        </FooterCol>
      </div>

      <div className="border-t border-white/8">
        <div className="container-x flex flex-wrap justify-between gap-4 py-5 text-sm">
          <span>© {SITE.copyrightYear} {SITE.legalName}. Practice project, not a real company.</span>
          <nav className="flex gap-6" aria-label="Legal">
            <a href="#" className="hover:text-accent">Privacy Policy</a>
            <a href="#" className="hover:text-accent">Terms &amp; Conditions</a>
            <Link href="/credits" className="hover:text-accent">Photo credits</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-5 text-base font-semibold text-white">{title}</h4>
      <ul className="grid gap-2.5">{children}</ul>
    </div>
  );
}
