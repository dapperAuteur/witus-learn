CREATE TABLE "project_leg_contacts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"project_id" uuid NOT NULL,
	"leg_id" uuid NOT NULL,
	"user_id" text NOT NULL,
	"method" text NOT NULL,
	"contacted_on" date NOT NULL,
	"note" text NOT NULL,
	"next_step" text,
	"follow_up_on" date,
	"follow_up_done_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "project_leg_contacts_method_chk" CHECK ("project_leg_contacts"."method" in ('email','phone','visit','video-call','event','social','other')),
	CONSTRAINT "project_leg_contacts_note_chk" CHECK (char_length("project_leg_contacts"."note") between 1 and 2000),
	CONSTRAINT "project_leg_contacts_next_step_chk" CHECK ("project_leg_contacts"."next_step" is null or char_length("project_leg_contacts"."next_step") <= 300)
);
--> statement-breakpoint
ALTER TABLE "project_leg_contacts" ADD CONSTRAINT "project_leg_contacts_project_id_documentation_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."documentation_projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "project_leg_contacts" ADD CONSTRAINT "project_leg_contacts_leg_id_project_legs_id_fk" FOREIGN KEY ("leg_id") REFERENCES "public"."project_legs"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "project_leg_contacts" ADD CONSTRAINT "project_leg_contacts_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "project_leg_contacts_project_idx" ON "project_leg_contacts" USING btree ("project_id");--> statement-breakpoint
CREATE INDEX "project_leg_contacts_leg_idx" ON "project_leg_contacts" USING btree ("leg_id");