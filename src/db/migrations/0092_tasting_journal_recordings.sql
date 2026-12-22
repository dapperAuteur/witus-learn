CREATE TABLE "tasting_journal_recordings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"user_id" text NOT NULL,
	"entry_id" uuid NOT NULL,
	"kind" text NOT NULL,
	"part_count" integer NOT NULL,
	"duration_seconds" integer,
	"parts" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "tasting_journal_recordings_kind_chk" CHECK ("tasting_journal_recordings"."kind" in ('audio','video')),
	CONSTRAINT "tasting_journal_recordings_part_count_chk" CHECK ("tasting_journal_recordings"."part_count" between 1 and 100)
);
--> statement-breakpoint
ALTER TABLE "tasting_journal_recordings" ADD CONSTRAINT "tasting_journal_recordings_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tasting_journal_recordings" ADD CONSTRAINT "tasting_journal_recordings_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tasting_journal_recordings" ADD CONSTRAINT "tasting_journal_recordings_entry_fk" FOREIGN KEY ("entry_id") REFERENCES "public"."tasting_journal_entries"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "tasting_journal_recordings_entry_idx" ON "tasting_journal_recordings" USING btree ("tenant_id","user_id","entry_id","created_at");