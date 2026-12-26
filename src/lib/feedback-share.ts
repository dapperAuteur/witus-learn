// Share for feedback (BAM, 2026-12-25: "I'd like to share vetted courses with others to get more feedback. make
// that an option"; the private-link form, not a public listing, decision 5). PURE (no db, no next/headers).
//
// The owner copies a link to the course page with ?feedback=1 and sends it to whoever they choose. The page then
// shows a short note saying where feedback goes: the "Suggest a correction" box at the foot of every lesson
// (CurriculumFeedback, signed-in readers), which lands on /teach/feedback. The link grants nothing: it is offered
// only for a course whose lessons a stranger can already open, so the note can never point at a locked door. An
// unvetted course uses review invites instead (the course auditors panel), which do grant reading access.
// Nothing here collects messages between people (the no-inbox rule): it points at the content feedback that exists.
import type { Course } from "@/db/schema";
import { isClosedCourse } from "@/lib/course-visibility";
import { isFreeCourse } from "@/lib/gating";
import { isVettingLocked } from "@/lib/vetting";

export const FEEDBACK_PARAM = "feedback";

type ShareableCourse = Pick<
  Course,
  "visibility" | "isPublished" | "publishHoldReason" | "vettedAt" | "allowUnvettedPublic" | "archivedAt" | "ownerOnly" | "priceType" | "price"
>;

/**
 * Why a course cannot be shared for feedback yet, or null when it can. Each reason names what to do instead, in
 * the order an owner would fix them.
 */
export function feedbackShareBlocker(course: ShareableCourse): string | null {
  if (course.archivedAt) return "This edition is archived, so there is nothing to ask feedback on.";
  if (course.ownerOnly) return "It is owner only, so nobody else can open it.";
  if (course.visibility !== "public" || !course.isPublished) return "It is not public yet, so a shared reader would find nothing.";
  if (isClosedCourse(course)) return "It is on hold, so a shared reader would find nothing.";
  if (isVettingLocked(course))
    return "It is not vetted, so a shared reader would see only the Coming soon page. A review invite lets someone read every lesson.";
  if (!isFreeCourse(course)) return "It is a paid course, so a shared reader could open only its free preview lessons.";
  return null;
}

/** The link to send: the course page, marked so it shows the feedback note. */
export function feedbackSharePath(coursePath: string): string {
  return `${coursePath}${coursePath.includes("?") ? "&" : "?"}${FEEDBACK_PARAM}=1`;
}

/** Did the visitor arrive by a feedback link? Accepts the Next.js searchParams value shape. */
export function arrivedForFeedback(value: string | string[] | undefined): boolean {
  return (Array.isArray(value) ? value[0] : value) === "1";
}
