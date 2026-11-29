import { boolean, date, index, integer, numeric, pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

/** One row per quote request submitted from the website form. */
export const quotes = pgTable(
  "quotes",
  {
    id: serial("id").primaryKey(),
    reference: varchar("reference", { length: 16 }).notNull().unique(),

    // 1. Contact details
    name: text("name").notNull(),
    company: text("company"),
    email: text("email").notNull(),
    phone: text("phone").notNull(),

    // 2. Shipment details
    service: text("service").notNull(),
    pickup: text("pickup").notNull(),
    delivery: text("delivery").notNull(),
    pallets: integer("pallets"),
    weightKg: numeric("weight_kg", { precision: 10, scale: 2 }),
    preferredDate: date("preferred_date"),
    notes: text("notes"),

    // Consent + request metadata
    consent: boolean("consent").notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),

    // Internal workflow
    status: varchar("status", { length: 20 }).notNull().default("new"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("quotes_created_at_idx").on(t.createdAt), index("quotes_email_idx").on(t.email)],
).enableRLS(); // No policies: blocks Supabase's public Data API. The app connects as `postgres`, which bypasses RLS.

export type Quote = typeof quotes.$inferSelect;
export type NewQuote = typeof quotes.$inferInsert;
