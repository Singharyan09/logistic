"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      {/* Top bar */}
      <div className="bg-navy-950 text-sm text-[#aebbd0]">
        <div className="container-x flex items-center justify-between gap-4 py-2">
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            <a href={SITE.phoneHref} className="inline-flex items-center gap-1.5 hover:text-white">
              <Icon name="phone" size={16} /> {SITE.phone}
            </a>
            <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Icon name="mail" size={16} /> {SITE.email}
            </a>
            <span className="hidden items-center gap-1.5 md:inline-flex">
              <Icon name="clock" size={16} /> {SITE.hours}
            </span>
          </div>
          <Link href="/contact" className="btn btn-primary btn-sm hidden sm:inline-flex">Let&apos;s Talk</Link>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-50 border-b border-line bg-white transition-shadow ${scrolled ? "shadow-card" : ""}`}
      >
        <div className="container-x flex h-19 items-center justify-between">
          <Logo />

          <nav
            id="main-nav"
            aria-label="Main"
            className={`absolute inset-x-0 top-full flex flex-col border-t border-line bg-white px-5 pb-6 pt-2 shadow-lift transition duration-300
              lg:visible lg:static lg:translate-y-0 lg:flex-row lg:items-center lg:gap-8 lg:border-0 lg:bg-transparent lg:p-0 lg:opacity-100 lg:shadow-none
              ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"}`}
          >
            <ul className="flex flex-col lg:flex-row lg:gap-7">
              {NAV.map((item) => {
                const active = item.href === pathname;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={`group relative block border-b border-line py-3.5 text-[0.95rem] font-medium lg:border-0 lg:py-1
                        ${active ? "text-accent" : "hover:text-accent"}`}
                    >
                      {item.label}
                      <span
                        className={`absolute -bottom-0.5 left-0 hidden h-0.5 bg-accent transition-all lg:block
                          ${active ? "w-full" : "w-0 group-hover:w-full"}`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link href="/contact#quote" onClick={close} className="btn btn-primary mt-4 lg:mt-0">
              Free Quote
            </Link>
          </nav>

          <button
            type="button"
            className="p-1.5 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <span className={`my-1.5 block h-0.5 w-6.5 bg-navy-900 transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`my-1.5 block h-0.5 w-6.5 bg-navy-900 transition ${open ? "opacity-0" : ""}`} />
            <span className={`my-1.5 block h-0.5 w-6.5 bg-navy-900 transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </header>
    </>
  );
}
