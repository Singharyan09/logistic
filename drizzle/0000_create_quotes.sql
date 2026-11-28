CREATE TABLE "quotes" (
	"id" serial PRIMARY KEY NOT NULL,
	"reference" varchar(16) NOT NULL,
	"name" text NOT NULL,
	"company" text,
	"email" text NOT NULL,
	"phone" text NOT NULL,
	"service" text NOT NULL,
	"pickup" text NOT NULL,
	"delivery" text NOT NULL,
	"pallets" integer,
	"weight_kg" numeric(10, 2),
	"preferred_date" date,
	"notes" text,
	"consent" boolean NOT NULL,
	"ip_address" text,
	"user_agent" text,
	"status" varchar(20) DEFAULT 'new' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "quotes_reference_unique" UNIQUE("reference")
);
--> statement-breakpoint
CREATE INDEX "quotes_created_at_idx" ON "quotes" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "quotes_email_idx" ON "quotes" USING btree ("email");