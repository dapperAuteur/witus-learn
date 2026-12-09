import { z } from "zod";

// The WitUS Inbox's own limits on a submission, copied from its schema so a submission this app
// accepts is never one the Inbox throws away. Source: witus-inbox app/api/ingest/route.ts
// (`IngestPayload`, read on GitHub main 2026-12-09):
//
//   form_type:       z.string().min(1).max(120)
//   submitter_email: z.string().email().max(255).optional()
//   submitter_name:  z.string().min(1).max(255).optional()
//
// The Inbox answers 400 to the WHOLE submission when any field fails, and sendToInbox only logs
// the status, so a bad field silently loses the mirror. The case that actually happened: Better
// Auth creates a magic-link account with `name: ""` (no name is asked for at sign-up), so every
// problem report or lesson correction from a learner who never set a name was sent with
// submitter_name "" and dropped. Both apps use zod 4, so `z.string().email()` is the same check.
//
// Pure and server-agnostic (no "server-only") so it can be unit-tested; ecosystem-webhook.ts
// applies it to every submission.

export const INBOX_FORM_TYPE_MAX = 120;
export const INBOX_EMAIL_MAX = 255;
export const INBOX_NAME_MAX = 255;

const inboxEmail = z.string().email().max(INBOX_EMAIL_MAX);

export interface InboxSubmission {
  /** kebab identifier for which form fired, e.g. "learn-witus-lead". Stable across UI versions. */
  form_type: string;
  submitter_email?: string;
  submitter_name?: string;
  priority?: "normal" | "high";
  /** Raw form fields; keep keys snake_case for the triage UI. */
  payload: Record<string, unknown>;
}

/**
 * Shape a submission to the Inbox's limits. A blank name is left out (the Inbox treats a missing
 * name as fine and an empty one as invalid); a long name is cut to the limit; an address the Inbox
 * would reject is left out of `submitter_email` (the routes that need it also carry it in
 * `payload`, which the Inbox does not validate). Nothing else changes.
 */
export function toInboxContract(submission: InboxSubmission): InboxSubmission {
  const name = submission.submitter_name?.trim();
  const email = submission.submitter_email?.trim();
  const shaped: InboxSubmission = {
    ...submission,
    form_type: submission.form_type.slice(0, INBOX_FORM_TYPE_MAX),
  };
  if (name) shaped.submitter_name = name.slice(0, INBOX_NAME_MAX);
  else delete shaped.submitter_name;
  if (email && inboxEmail.safeParse(email).success) shaped.submitter_email = email;
  else delete shaped.submitter_email;
  return shaped;
}
