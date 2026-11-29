import { after } from "next/server";
import { getDb } from "@/db";
import { quotes } from "@/db/schema";
import { sendQuoteConfirmation } from "@/lib/email";
import { validateQuote, type QuoteInput } from "@/lib/quote";

const newReference = () => "HX-" + crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase();

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const orNull = (v: unknown) => str(v) || null;

/** Postgres unique-violation on the reference column (astronomically rare, but retry if it happens). */
const isDuplicateReference = (err: unknown) =>
  typeof err === "object" && err !== null && "code" in err && (err as { code: string }).code === "23505";

/**
 * POST /api/quote
 * Validates the request on the server (never trust the client), stores it in Postgres and returns a reference.
 * The customer's confirmation email is sent after the response, so the visitor doesn't wait on it.
 */
export async function POST(request: Request) {
  let body: Partial<QuoteInput>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const errors = validateQuote(body);
  if (Object.keys(errors).length) {
    return Response.json({ message: "Please fix the highlighted fields.", errors }, { status: 422 });
  }

  // Whitelist fields explicitly rather than spreading the request body.
  const row = {
    name: str(body.name),
    company: orNull(body.company),
    email: str(body.email).toLowerCase(),
    phone: str(body.phone),
    service: str(body.service),
    pickup: str(body.pickup),
    delivery: str(body.delivery),
    pallets: str(body.pallets) ? Number(str(body.pallets)) : null,
    weightKg: orNull(body.weight),
    preferredDate: orNull(body.date),
    notes: orNull(body.notes),
    consent: true,
    ipAddress: request.headers.get("x-forwarded-for")?.split(",")[0].trim() || null,
    userAgent: request.headers.get("user-agent")?.slice(0, 500) || null,
  };

  try {
    const db = getDb();
    for (let attempt = 0; ; attempt++) {
      const reference = newReference();
      try {
        await db.insert(quotes).values({ ...row, reference });
        after(() => sendQuoteConfirmation({ ...row, reference }));
        return Response.json({ reference }, { status: 201 });
      } catch (err) {
        if (attempt < 2 && isDuplicateReference(err)) continue;
        throw err;
      }
    }
  } catch (err) {
    console.error("[quote] failed to save", err);
    return Response.json(
      { message: "We couldn't save your request right now. Please try again or call us." },
      { status: 500 },
    );
  }
}
