CREATE TABLE "tasting_journal_entries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"user_id" text NOT NULL,
	"subject" text NOT NULL,
	"values" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"photo_url" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "tasting_journal_entries_subject_chk" CHECK ("tasting_journal_entries"."subject" in ('anything','coffee','chocolate','wine'))
);
--> statement-breakpoint
ALTER TABLE "tasting_journal_entries" ADD CONSTRAINT "tasting_journal_entries_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tasting_journal_entries" ADD CONSTRAINT "tasting_journal_entries_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "tasting_journal_entries_tenant_user_idx" ON "tasting_journal_entries" USING btree ("tenant_id","user_id","created_at");--> statement-breakpoint
-- Turn "My Tasting Journal" on for Better Vice Club, the school that hosts the Taster courses (plan 107
-- section 4; BAM 2026-12-18: "build the in-app journal for every signed-in learner"). Every other school
-- keeps it off until its admin turns it on. Merges into the existing flags, so no other flag changes.
UPDATE "tenants" SET "flags" = COALESCE("flags", '{}'::jsonb) || '{"tastersJournal": true}'::jsonb WHERE "slug" = 'better-vice-club';
