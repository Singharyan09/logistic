"use client";

import { useState, type SubmitEvent, type InputHTMLAttributes } from "react";
import { SERVICES, validateQuote, type QuoteErrors, type QuoteInput } from "@/lib/quote";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done"; ref: string } | { kind: "error"; message: string };

const inputCls =
  "w-full rounded-lg border bg-soft px-3.5 py-3 text-[0.95rem] text-ink transition outline-none focus:bg-white focus:border-accent focus:ring-4 focus:ring-accent/12";

function readForm(form: HTMLFormElement): Partial<QuoteInput> {
  const fd = new FormData(form);
  const data = Object.fromEntries([...fd.entries()].map(([k, v]) => [k, String(v)]));
  return { ...data, consent: fd.get("consent") === "on" };
}

export function QuoteForm() {
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const revalidateField = (form: HTMLFormElement, name: keyof QuoteInput) => {
    if (!errors[name]) return; // only re-check fields already flagged
    const next = validateQuote(readForm(form));
    setErrors((prev) => ({ ...prev, [name]: next[name] }));
  };

  async function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = readForm(form);
    const found = validateQuote(data);
    setErrors(found);
    if (Object.keys(found).length) {
      form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        if (json.errors) setErrors(json.errors);
        setStatus({ kind: "error", message: json.message ?? "Something went wrong. Please try again." });
        return;
      }
      form.reset();
      setStatus({ kind: "done", ref: json.reference });
    } catch {
      setStatus({ kind: "error", message: "Network error. Please check your connection and try again." });
    }
  }

  if (status.kind === "done") {
    return (
      <div id="quote" role="status" className="scroll-mt-28 animate-fade-up rounded-2xl bg-white px-6 py-12 text-center shadow-lift">
        <div className="mx-auto mb-4 grid size-17.5 place-items-center rounded-full bg-green-600/12 text-3xl text-green-600">✓</div>
        <h3 className="mb-2 text-2xl font-semibold">Thanks! Your request is in.</h3>
        <p className="mb-6 text-muted">
          Reference <strong className="text-navy-900">{status.ref}</strong>. A member of our team will be in touch within 24 hours.
        </p>
        <button className="btn btn-outline" onClick={() => setStatus({ kind: "idle" })}>Send another request</button>
      </div>
    );
  }

  const field = (
    name: keyof QuoteInput,
    label: string,
    props: InputHTMLAttributes<HTMLInputElement> = {},
    required = true,
  ) => (
    <div>
      <label htmlFor={`f-${name}`} className="mb-1.5 block text-sm font-medium text-navy-800">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      <input
        id={`f-${name}`}
        name={name}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `e-${name}` : undefined}
        className={`${inputCls} ${errors[name] ? "border-red-600" : "border-line"}`}
        onBlur={(e) => revalidateField(e.currentTarget.form!, name)}
        onChange={(e) => revalidateField(e.currentTarget.form!, name)}
        {...props}
      />
      {errors[name] && <p id={`e-${name}`} className="mt-1 text-xs text-red-600">{errors[name]}</p>}
    </div>
  );

  return (
    <form
      id="quote"
      noValidate
      onSubmit={onSubmit}
      className="scroll-mt-28 rounded-2xl bg-white p-6 shadow-lift md:p-10"
    >
      <fieldset className="mb-6">
        <legend className="mb-4 font-display font-semibold text-navy-900">1. Your details</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          {field("name", "Full name", { autoComplete: "name" })}
          {field("company", "Company", { autoComplete: "organization" }, false)}
          {field("email", "Email", { type: "email", autoComplete: "email" })}
          {field("phone", "Phone", { type: "tel", autoComplete: "tel" })}
        </div>
      </fieldset>

      <fieldset className="mb-6">
        <legend className="mb-4 font-display font-semibold text-navy-900">2. Shipment details</legend>
        <div className="mb-4">
          <label htmlFor="f-service" className="mb-1.5 block text-sm font-medium text-navy-800">
            Service required <span className="text-accent">*</span>
          </label>
          <select
            id="f-service"
            name="service"
            defaultValue=""
            aria-invalid={!!errors.service}
            className={`${inputCls} ${errors.service ? "border-red-600" : "border-line"}`}
            onChange={(e) => revalidateField(e.currentTarget.form!, "service")}
          >
            <option value="">Select a service</option>
            {SERVICES.map((s) => <option key={s}>{s}</option>)}
          </select>
          {errors.service && <p className="mt-1 text-xs text-red-600">{errors.service}</p>}
        </div>
        <div className="mb-4 grid gap-4 sm:grid-cols-2">
          {field("pickup", "Pickup suburb", { placeholder: "e.g. Wingfield SA" })}
          {field("delivery", "Delivery suburb", { placeholder: "e.g. Laverton VIC" })}
        </div>
        <div className="mb-4 grid gap-4 sm:grid-cols-3">
          {field("pallets", "Pallets", { type: "number", min: 0 }, false)}
          {field("weight", "Weight (kg)", { type: "number", min: 0 }, false)}
          {field("date", "Preferred date", { type: "date" }, false)}
        </div>
        <label htmlFor="f-notes" className="mb-1.5 block text-sm font-medium text-navy-800">Additional information</label>
        <textarea
          id="f-notes"
          name="notes"
          rows={4}
          placeholder="Dimensions, temperature needs, tailgate required, etc."
          className={`${inputCls} border-line`}
        />
      </fieldset>

      <label className="mb-1 flex items-start gap-2.5 text-sm text-muted">
        <input
          type="checkbox"
          name="consent"
          aria-invalid={!!errors.consent}
          className="mt-1 accent-accent"
          onChange={(e) => revalidateField(e.currentTarget.form!, "consent")}
        />
        I agree to the privacy policy and consent to being contacted about this quote.
      </label>
      {errors.consent && <p className="mb-4 text-xs text-red-600">{errors.consent}</p>}

      {status.kind === "error" && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{status.message}</p>
      )}

      <button type="submit" disabled={status.kind === "sending"} className="btn btn-primary mt-5 disabled:opacity-60">
        {status.kind === "sending" ? "Sending…" : "Request my quote →"}
      </button>
    </form>
  );
}
