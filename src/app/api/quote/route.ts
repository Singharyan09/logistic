import { validateQuote, type QuoteInput } from "@/lib/quote";

/**
 * POST /api/quote
 * Validates the request on the server (never trust the client) and returns a reference.
 * TODO: persist to a DB and/or send an email (Resend, Nodemailer, etc.).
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

  const reference = "HX-" + crypto.randomUUID().slice(0, 6).toUpperCase();
  console.log("[quote]", reference, { ...body, receivedAt: new Date().toISOString() });

  return Response.json({ reference }, { status: 201 });
}
