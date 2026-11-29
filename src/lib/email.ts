import { Resend } from "resend";
import { SITE } from "@/lib/site";

export type QuoteConfirmation = {
  reference: string;
  name: string;
  email: string;
  service: string;
  pickup: string;
  delivery: string;
  pallets: number | null;
  weightKg: string | null;
  preferredDate: string | null;
  notes: string | null;
};

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const formatDate = (ymd: string) =>
  new Date(`${ymd}T00:00:00Z`).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Builds the subject, HTML and plain-text bodies of the customer confirmation. */
export function buildQuoteConfirmation(q: QuoteConfirmation) {
  const firstName = q.name.split(/\s+/)[0];
  const rows: [string, string][] = [
    ["Reference", q.reference],
    ["Service", q.service],
    ["Pickup", q.pickup],
    ["Delivery", q.delivery],
    ...(q.pallets != null ? [["Pallets", String(q.pallets)] as [string, string]] : []),
    ...(q.weightKg ? [["Weight", `${Number(q.weightKg)} kg`] as [string, string]] : []),
    ...(q.preferredDate ? [["Preferred date", formatDate(q.preferredDate)] as [string, string]] : []),
    ...(q.notes ? [["Notes", q.notes] as [string, string]] : []),
  ];

  const text = [
    `Hi ${firstName},`,
    "",
    `Thanks for requesting a quote from ${SITE.legalName}. We've received your request and a member of our team will be in touch within 24 hours.`,
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    `Need to change something? Reply to this email or call us on ${SITE.phone} (${SITE.hours}).`,
    "",
    `${SITE.legalName}`,
    SITE.address,
  ].join("\n");

  const html = `<!doctype html>
<html><body style="margin:0;background:#f4f6f9;font-family:Arial,Helvetica,sans-serif;color:#1a2433">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:12px;overflow:hidden">
        <tr><td style="background:#0b1f3a;padding:24px 32px;color:#ffffff;font-size:20px;font-weight:bold">${escapeHtml(SITE.legalName)}</td></tr>
        <tr><td style="padding:32px">
          <p style="margin:0 0 16px;font-size:16px">Hi ${escapeHtml(firstName)},</p>
          <p style="margin:0 0 24px;font-size:15px;line-height:1.6">Thanks for requesting a quote. We've received your request and a member of our team will be in touch <strong>within 24 hours</strong>.</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e3e8ef;border-radius:8px;font-size:14px">
            ${rows
              .map(
                ([k, v], i) =>
                  `<tr><td style="padding:10px 14px;color:#5b6777;width:140px;vertical-align:top;${i ? "border-top:1px solid #e3e8ef;" : ""}">${escapeHtml(k)}</td><td style="padding:10px 14px;${i ? "border-top:1px solid #e3e8ef;" : ""}${k === "Reference" ? "font-weight:bold;" : ""}white-space:pre-line">${escapeHtml(v)}</td></tr>`,
              )
              .join("")}
          </table>
          <p style="margin:24px 0 0;font-size:14px;line-height:1.6;color:#5b6777">Need to change something? Reply to this email or call us on <a href="${SITE.phoneHref}" style="color:#0b1f3a">${escapeHtml(SITE.phone)}</a> (${escapeHtml(SITE.hours)}).</p>
        </td></tr>
        <tr><td style="padding:20px 32px;background:#f4f6f9;font-size:12px;color:#8a94a3">${escapeHtml(SITE.legalName)} · ${escapeHtml(SITE.address)}</td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;

  return { subject: `We've received your quote request (${q.reference})`, html, text };
}

/**
 * Sends the customer a confirmation of their quote request.
 * Never throws: the quote is already saved, so an email failure is logged rather than surfaced to the visitor.
 */
export async function sendQuoteConfirmation(q: QuoteConfirmation): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) {
    console.warn("[email] RESEND_API_KEY or EMAIL_FROM not set; skipping confirmation for", q.reference);
    return;
  }

  const { subject, html, text } = buildQuoteConfirmation(q);
  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send(
      {
        from,
        to: q.email,
        replyTo: process.env.EMAIL_REPLY_TO || SITE.email,
        subject,
        html,
        text,
      },
      { idempotencyKey: `quote-confirmation/${q.reference}` },
    );
    if (error) console.error("[email] Resend rejected confirmation for", q.reference, error);
  } catch (err) {
    console.error("[email] failed to send confirmation for", q.reference, err);
  }
}
