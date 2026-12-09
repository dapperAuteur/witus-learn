CREATE TABLE "rebuild_roadmap_notes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"row_key" text NOT NULL,
	"note" text NOT NULL,
	"updated_by" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "rebuild_roadmap_notes_row_key_unique" UNIQUE("row_key")
);
--> statement-breakpoint
ALTER TABLE "rebuild_roadmap_notes" ADD CONSTRAINT "rebuild_roadmap_notes_updated_by_users_id_fk" FOREIGN KEY ("updated_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;