import type { Metadata } from "next";
import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Track a Shipment",
  description: "Look up a Haulix consignment by tracking number.",
};

const demoReference = "DEMO-1024";
const demoEvents = [
  { status: "In transit", location: "Adelaide to Melbourne", time: "12 November, 8:30 am" },
  { status: "Collected", location: "Adelaide", time: "12 November, 7:15 am" },
  { status: "Booked", location: "Adelaide", time: "11 November, 3:45 pm" },
];

const trackingQuestions = [
  {
    question: "Where do I find my tracking number?",
    answer: "Check your booking confirmation or consignment note. If someone else booked the shipment, ask them for the tracking number.",
  },
  {
    question: "Why hasn’t my shipment status changed?",
    answer: "Updates can be spaced apart while freight travels between depots.",
  },
];

type TrackingPageProps = {
  searchParams: Promise<{ reference?: string | string[] }>;
};

export default function TrackPage({ searchParams }: TrackingPageProps) {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-950">
        <Image src="/images/hero.webp" alt="" fill sizes="100vw" preload className="-z-20 object-cover object-center" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy-950/80 lg:bg-gradient-to-r lg:from-navy-950 lg:via-navy-950/85 lg:to-navy-950/45" />
        <div className="container-x grid items-center gap-8 py-12 lg:grid-cols-[1fr_26rem] lg:gap-16 lg:py-24">
          <div>
            <nav aria-label="Breadcrumb" className="mb-5 text-sm text-mist">
              <Link href="/" className="hover:text-white">Home</Link> / Track
            </nav>
            <h1 className="max-w-xl text-4xl font-bold text-white sm:text-5xl lg:text-6xl">Track your freight</h1>
            <p className="mt-4 max-w-md text-lg text-mist">Check your shipment status and see its latest movement between depots.</p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-lift sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-navy-900">
                <Icon name="box" size={22} />
              </span>
              <h2 className="text-xl font-bold">Find your shipment</h2>
            </div>
            <Form action="/track#tracking-result">
              <label htmlFor="tracking-number" className="mb-2 block text-sm font-semibold">Tracking number</label>
              <Suspense fallback={<TrackingInput pending />}>
                <TrackingInputFromQuery searchParams={searchParams} />
              </Suspense>
              <button type="submit" className="btn btn-primary mt-4 w-full">Track shipment</button>
            </Form>
            <p id="tracking-help" className="mt-4 text-sm text-muted">
              Live tracking is currently unavailable.{" "}
              <Link href={`/track?reference=${demoReference}#tracking-result`} className="font-semibold text-navy-900 underline">
                Try a sample shipment
              </Link>
            </p>
          </div>
        </div>
      </section>

      <div id="tracking-result" aria-live="polite" className="scroll-mt-24 bg-soft">
        <Suspense fallback={null}>
          <TrackingResult searchParams={searchParams} />
        </Suspense>
      </div>

      <section className="section bg-soft" aria-labelledby="tracking-help-title">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <h2 id="tracking-help-title" className="text-3xl font-bold">Tracking help</h2>
          </div>
          <div className="divide-y divide-line rounded-2xl border border-line bg-white px-5 sm:px-7">
            {trackingQuestions.map(({ question, answer }) => (
              <details key={question} className="py-4">
                <summary className="cursor-pointer font-semibold">{question}</summary>
                <p className="mt-2 text-sm text-muted">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

async function TrackingInputFromQuery({ searchParams }: TrackingPageProps) {
  const { reference } = await searchParams;
  return <TrackingInput trackingNumber={normalizeReference(reference)} />;
}

function normalizeReference(reference: string | string[] | undefined) {
  return typeof reference === "string" ? reference.trim().toUpperCase() : "";
}

function TrackingInput({ trackingNumber = "", pending = false }: { trackingNumber?: string; pending?: boolean }) {
  return (
    <input
      key={trackingNumber}
      id="tracking-number"
      name="reference"
      required
      readOnly={pending}
      maxLength={64}
      autoCapitalize="characters"
      spellCheck={false}
      defaultValue={trackingNumber.slice(0, 64)}
      placeholder={pending ? "Loading tracking form…" : "Enter your consignment number"}
      aria-describedby="tracking-help"
      className="w-full rounded-lg border border-line px-4 py-3 focus:border-accent focus:outline-none"
    />
  );
}

async function TrackingResult({ searchParams }: TrackingPageProps) {
  const { reference } = await searchParams;
  if (reference === undefined) return null;

  const trackingNumber = normalizeReference(reference);
  const isDemo = trackingNumber === demoReference;

  return (
    <div className="container-x py-10">
      {isDemo ? (
        <section className="overflow-hidden rounded-2xl border border-line bg-white shadow-card" aria-labelledby="tracking-status">
          <div className="grid gap-6 border-b border-line p-6 sm:grid-cols-2 sm:p-8">
            <div>
              <p className="text-sm font-semibold text-muted">Sample shipment · {demoReference}</p>
              <h2 id="tracking-status" className="mt-2 text-3xl font-bold">{demoEvents[0].status}</h2>
            </div>
            <div className="sm:text-right">
              <p className="text-sm text-muted">Origin → Destination</p>
              <p className="mt-2 font-semibold">Adelaide → Melbourne</p>
            </div>
          </div>
          <div className="p-6 sm:p-8">
            <h3 className="mb-5 text-xl font-bold">Tracking history</h3>
            <ol className="ml-2 border-l border-line">
              {demoEvents.map((event, index) => (
                <li key={event.status} className="relative pb-5 pl-6 last:pb-0">
                  <span aria-hidden="true" className={`absolute -left-1.5 top-1.5 size-3 rounded-full ${index === 0 ? "bg-accent" : "bg-line"}`} />
                  <p className="font-semibold">{event.status}</p>
                  <p className="text-sm text-muted">{event.location} · {event.time}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : (
        <p className="rounded-xl border border-line bg-white p-5 text-navy-900">
          {trackingNumber ? "No sample shipment matches that tracking number." : "Enter a tracking number to continue."}
        </p>
      )}
    </div>
  );
}
