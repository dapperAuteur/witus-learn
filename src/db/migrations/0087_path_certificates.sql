CREATE TABLE "path_certificates" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"user_id" text NOT NULL,
	"specialization_slug" text NOT NULL,
	"title" text NOT NULL,
	"badge_icon" text,
	"badge_label" text,
	"courses" jsonb NOT NULL,
	"earned_at" timestamp with time zone NOT NULL,
	"verification_token" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "path_certificates_verification_token_unique" UNIQUE("verification_token"),
	CONSTRAINT "path_certificates_tenant_user_spec_uq" UNIQUE("tenant_id","user_id","specialization_slug")
);
--> statement-breakpoint
ALTER TABLE "path_certificates" ADD CONSTRAINT "path_certificates_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "path_certificates" ADD CONSTRAINT "path_certificates_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "path_certificates_tenant_user_idx" ON "path_certificates" USING btree ("tenant_id","user_id");