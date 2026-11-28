/** Shared between the client form and the /api/quote route handler. */

export const SERVICES = [
  "Tautliner",
  "Crane Truck",
  "Refrigerated Transport",
  "Flatbed / Oversize",
  "Van Delivery",
  "Interstate Linehaul",
  "Warehouse Storage",
  "Short-Term Storage",
] as const;

export type QuoteInput = {
  name: string;
  company?: string;
  email: string;
  phone: string;
  service: string;
  pickup: string;
  delivery: string;
  pallets?: string;
  weight?: string;
  date?: string;
  notes?: string;
  consent?: boolean;
};

export type QuoteErrors = Partial<Record<keyof QuoteInput, string>>;

export function validateQuote(input: Partial<QuoteInput>): QuoteErrors {
  const e: QuoteErrors = {};
  const s = (v: unknown) => (typeof v === "string" ? v.trim() : "");

  if (s(input.name).length < 2) e.name = "Please enter your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s(input.email))) e.email = "Enter a valid email";
  if (!/^[\d\s+()-]{8,}$/.test(s(input.phone))) e.phone = "Enter a valid phone number";
  if (!SERVICES.includes(s(input.service) as (typeof SERVICES)[number])) e.service = "Choose a service";
  if (s(input.pickup).length < 2) e.pickup = "Enter a pickup suburb";
  if (s(input.delivery).length < 2) e.delivery = "Enter a delivery suburb";
  if (input.consent !== true) e.consent = "Please accept the privacy policy";

  // Optional fields: only check when provided
  const pallets = s(input.pallets);
  if (pallets && !/^\d{1,5}$/.test(pallets)) e.pallets = "Enter a whole number";
  const weight = s(input.weight);
  if (weight && !/^\d{1,8}(\.\d{1,2})?$/.test(weight)) e.weight = "Enter a weight in kg";
  const date = s(input.date);
  // Round-trip check rejects dates like 2026-02-31 that Date.parse silently rolls over
  if (date && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !isRealDate(date))) {
    e.date = "Enter a valid date";
  }

  // Length caps (also protect the database from oversized payloads)
  const limits: [keyof QuoteInput, number][] = [
    ["name", 120], ["company", 120], ["email", 254], ["phone", 30],
    ["pickup", 120], ["delivery", 120], ["notes", 2000],
  ];
  for (const [k, max] of limits) if (!e[k] && s(input[k]).length > max) e[k] = `Must be ${max} characters or fewer`;
  return e;
}

function isRealDate(ymd: string) {
  const d = new Date(ymd);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === ymd;
}
