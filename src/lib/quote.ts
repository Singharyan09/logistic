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
  return e;
}
