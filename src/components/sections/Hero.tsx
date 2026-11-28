import Image from "next/image";
import Link from "next/link";
import { Icon } from "../Icon";

const BADGES = ["GPS-tracked fleet", "Fully insured", "24-hour quote turnaround"];

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[86vh] items-center overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-[#1f4a80] text-white">
      {/* Background photo under a navy overlay that keeps the text readable. */}
      <Image src="/images/hero.webp" alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(7_22_48/0.94)_0%,rgb(7_22_48/0.78)_50%,rgb(7_22_48/0.35)_100%)]"
      />

      <div className="container-x py-20">
        <div className="max-w-2xl">
          <span className="eyebrow">Transport · Storage · Freight management</span>
          <h1 className="mb-6 text-[2.4rem] font-bold text-white sm:text-5xl lg:text-[4rem]">
            End-to-End Freight Solutions <span className="text-accent">Across Australia</span>
          </h1>
          <p className="mb-8 max-w-xl text-lg text-[#d5deea]">
            From tautliners and crane trucks to refrigerated vans and warehouse storage, we move your freight safely, on time, every time.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact#quote" className="btn btn-primary">Get a Free Quote →</Link>
            <Link href="/services" className="btn btn-ghost">Our Services</Link>
          </div>
          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-[#c3cfdf]">
            {BADGES.map((b) => (
              <li key={b} className="inline-flex items-center gap-2">
                <Icon name="check" size={18} strokeWidth={2.4} className="text-accent" /> {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
