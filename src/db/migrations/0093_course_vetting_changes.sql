-- The vetting record, and the decision that prompted it (BAM, 2026-12-25).
--
-- 1. course_vetting_changes: one row per change to courses.vetted_at, with who, in what role, when and why. From here
--    on the course PATCH and the Better Vice Club seeder write it in the same transaction as the change. Nothing
--    recorded who stamped the four courses vetted on 2026-08-18; that is why it exists.
-- 2. Those stamps cleared. BAM, 2026-12-25, on the three courses still vetted: "mark unvetted, need to be rebuilt
--    under new criteria" (Monodrama I, the fourth, he had already unvetted by hand). Keyed by school slug and course
--    slug, and only where a stamp is present, so a re-run, or a database without these courses, changes nothing.
--    Each cleared stamp gets a record (actor_role 'migration', as in 0083) keeping the old date, so it can be put
--    back. Unvetting closes a course's lessons to strangers; people already enrolled keep access.
CREATE TABLE "course_vetting_changes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"course_id" uuid NOT NULL,
	"actor_user_id" text,
	"actor_role" text NOT NULL,
	"from_vetted_at" timestamp with time zone,
	"to_vetted_at" timestamp with time zone,
	"reason" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "course_vetting_changes" ADD CONSTRAINT "course_vetting_changes_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "course_vetting_changes" ADD CONSTRAINT "course_vetting_changes_course_id_courses_id_fk" FOREIGN KEY ("course_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "course_vetting_changes" ADD CONSTRAINT "course_vetting_changes_actor_user_id_users_id_fk" FOREIGN KEY ("actor_user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "course_vetting_changes_course_idx" ON "course_vetting_changes" USING btree ("course_id","created_at");
--> statement-breakpoint
WITH targets AS (
	SELECT c.id, c.tenant_id, c.vetted_at AS old_vetted_at
	FROM courses c
	JOIN tenants t ON t.id = c.tenant_id
	WHERE c.vetted_at IS NOT NULL
		AND (
			(t.slug = 'learn-witus' AND c.slug IN ('ai-literacy', 'state-civics-in'))
			OR (t.slug = 'acme-academy' AND c.slug = 'demo-indiana-civics')
		)
),
cleared AS (
	UPDATE courses c
	SET vetted_at = NULL, updated_at = now()
	FROM targets
	WHERE c.id = targets.id
	RETURNING c.id
)
INSERT INTO course_vetting_changes (tenant_id, course_id, actor_user_id, actor_role, from_vetted_at, to_vetted_at, reason)
SELECT targets.tenant_id, targets.id, NULL, 'migration', targets.old_vetted_at, NULL,
	'BAM, 2026-12-25: a pre-method course, to be rebuilt under the current course method before it is vetted (migration 0093).'
FROM targets
JOIN cleared ON cleared.id = targets.id;
