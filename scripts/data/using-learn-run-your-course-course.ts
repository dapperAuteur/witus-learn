// "Teach and run your course" (USING-T2), the second Teacher course in the "Using Learn.WitUS"
// series. RESEARCH TIER 1 (product documentation): every lesson body is the help article itself,
// read from src/lib/help-articles.ts at seed time by `helpLesson`, so nothing here can drift from
// the page it teaches.
//
// Brief: plans/future-courses/using-learn-witus/using-learn/2026-09-21-using-learn-paths-brief.md, approved by BAM
// 2026-09-22 (rubric v1.3 gate A8). The brief's row USING-T2 fixes the six articles and their
// order: live-sessions, streaming-and-multistream, learner-feedback-and-reports,
// notes-and-annotations, in-course-search, ai-tools-embeddings-audit.
//
// SECTION 3 (added 2026-11-01): one lesson, `tours-from-field-log`, and its quiz, beyond the brief's
// six. Plans/96 (the Tours from the field PRD, approved by BAM 2026-11-01 in task 386) makes a Run
// Your Course lesson teaching it an acceptance criterion and deletes its WAIVED line in
// tests/using-learn-series.test.ts. The final quiz moves to Section 3, as in the other three-section
// courses of the series, and gains three tour questions (pool 28).
//
// SECTION 3 GROWS (added 2026-12-15): one lesson, `field-log-contact-log`, before the tour lesson,
// because a stop is contacted before it is filmed. BAM, 2026-12-15: "add the contact log lesson to
// Using Learn.WitUS"; it deletes that article's WAIVED line in tests/using-learn-series.test.ts. The
// section is renamed from "Tours from the field" to cover both lessons (sections are rebuilt as
// modules on every seed, and a section's name is not part of a lesson's seed hash). Its quiz gains
// nine contact-log questions (pool 19) and the final gains three (pool 31).
//
// SECTION 4 (added 2026-11-02): one lesson, `reviewer-sign-off`, and its quiz. Plans/97 v2
// acceptance 6 makes a Run Your Course lesson teaching it the condition for deleting its WAIVED line
// in tests/using-learn-series.test.ts. The final quiz moves to Section 4 (it stays the course's
// last lesson); its pool is unchanged.
//
// ASSESSMENT SIZE: the series exception recorded in using-learn-shared.ts (rubric D2, BAM
// 2026-09-22). Each section quiz pools 10 and serves 5; the final pools 25, serves 10, passes at
// 80. Every question carries `explanation` and `sourceLessonSlug`, and every teaching section has
// a quiz.
//
// QUIZ HOUSE STYLE: four options per question kept within a few characters of each other, so
// "always click the longest option" scores at chance and check-longest-option passes by
// construction rather than by an allowlist entry. `correctIndex` is spread across 0..3 in every
// bank (the shared builders also shuffle). Distractors are drawn from real controls in this
// course's own six articles, used for the wrong thing, so each one is specific and definitively
// wrong rather than filler. No em dashes anywhere.
//
// WHAT IS DELIBERATELY NOT ASKED: `in-course-search` says the Search this course box belongs to
// "enrolled learners (and you, on your own courses)", but the course page also renders it for an
// invited auditor (src/app/(tenant)/[username]/[courseSlug]/page.tsx, view.isAuditor). The article
// and the code disagree about the audience, so no question in this file turns on exactly who sees
// the box; the two search questions ask what it matches and where it sits instead.
import type { AuthoredCourse } from "./authored-course";
import { finalQuiz, helpLesson, sectionQuiz } from "./using-learn-shared";

const S1 = "Section 1 · Live and streaming";
const S2 = "Section 2 · What your learners send back";
const S3 = "Section 3 · Your Field Log: contacts and tours";
const S4 = "Section 4 · Reviewer sign-off";

export const USING_LEARN_RUN_YOUR_COURSE_COURSE: AuthoredCourse = {
  title: "Teach and run your course",
  description:
    "Schedule live sessions, keep an always-on stream running between them, and fan one broadcast out to your socials. Then read everything your learners send back: lesson feedback, problem reports, the notes they share with you, and the searches that show what they were looking for. Then keep track of who you have contacted at each stop in your Field Log, and fill your tour lessons with its photos and video. Last, get the lessons marked \"Before release\" checked by qualified reviewers and release the course.",
  lessons: [
    // ══════════════════════════════════════════════════════════════════════
    // SECTION 1 · Live and streaming
    // ══════════════════════════════════════════════════════════════════════
    helpLesson(
      "live-sessions",
      S1,
      "Open Admin → Live and schedule one session, pasting your streaming service's player embed URL and setting its visibility. Attach it to a course you own, then open that course page and confirm the session is showing there. Finish on /live and check your new session is in the school's list.",
    ),
    helpLesson(
      "streaming-and-multistream",
      S1,
      "Open /admin/live, paste a provider embed code or a direct https player URL into Always-on stream, and Save. If the host is rejected, read the message: it names the host it refused. With no scheduled session live, open your school's Live page and confirm the always-on stream is what plays.",
    ),
    sectionQuiz(S1, 1, [
      {
        prompt: "Which screen does the article say you schedule a live class from?",
        options: [
          "Admin → Live, the school's live session screen",
          "Teach → Curriculum feedback, the lesson queue",
          "Admin → Problem reports, the bug triage list",
          "Family → Report, the guardian summary page",
        ],
        correctIndex: 0,
        explanation:
          "Live classes are scheduled from Admin → Live. Curriculum feedback, Problem reports and the Family report are all real screens, but none of them creates a session.",
        sourceLessonSlug: "live-sessions",
      },
      {
        prompt: "What do you paste in when you schedule a live class?",
        options: [
          "The RTMP ingest URL and its stream key",
          "Your streaming service's player embed URL",
          "The player's raw HTML, stored as pasted",
          "The course page URL of the attached course",
        ],
        correctIndex: 1,
        explanation:
          "A scheduled session takes the player embed URL from your streaming service. RTMP ingest URLs and stream keys belong to multistream targets, not to a session.",
        sourceLessonSlug: "live-sessions",
      },
      {
        prompt: "What does attaching a scheduled session to a course do?",
        options: [
          "It mirrors the session to the WitUS Inbox",
          "It adds the session to the Family report",
          "It shows the session on that course page",
          "It re-indexes that course's lesson embeddings",
        ],
        correctIndex: 2,
        explanation:
          "An attached session appears on the course page. Inbox mirroring is for feedback, the Family report carries teacher notes, and re-indexing is an Instructor tools job.",
        sourceLessonSlug: "live-sessions",
      },
      {
        prompt: "Where do you go live, end a session, and set its saved recording?",
        options: [
          "On the school's /live page, per session",
          "In /admin/live under Multistream targets",
          "From Instructor tools on the course page",
          "On the same screen you scheduled it from",
        ],
        correctIndex: 3,
        explanation:
          "All three controls sit on the scheduling screen itself. /live is the public listing, multistream targets are OBS configuration, and Instructor tools run the AI features.",
        sourceLessonSlug: "live-sessions",
      },
      {
        prompt: "What does the article say the dedicated /live page does?",
        options: [
          "Lists all of the school's live sessions",
          "Holds the always-on stream's embed field",
          "Triages problem reports for the school",
          "Shows notes a teacher sent to the class",
        ],
        correctIndex: 0,
        explanation:
          "The /live page is the school-wide list of sessions. The always-on embed field lives in /admin/live, and the other two are different screens entirely.",
        sourceLessonSlug: "live-sessions",
      },
      {
        prompt: "Who does the article say manages streaming under /admin/live?",
        options: [
          "Any teacher who owns a course in the school",
          "The platform owner or a brand admin",
          "Any enrolled learner in the live session",
          "A guardian reading the Family report",
        ],
        correctIndex: 1,
        explanation:
          "Streaming is a platform owner or brand admin screen. Owning a course does not open it, and learners and guardians never see it.",
        sourceLessonSlug: "streaming-and-multistream",
      },
      {
        prompt: "When you save an always-on embed code, what does the app keep?",
        options: [
          "The raw HTML exactly as you pasted it",
          "The RTMP ingest URL and the stream key",
          "Only the player URL, never the raw HTML",
          "A copy of the broadcast for later replay",
        ],
        correctIndex: 2,
        explanation:
          "The app extracts and stores the player URL and discards the markup. It never stores raw HTML, and it does not record or host the broadcast.",
        sourceLessonSlug: "streaming-and-multistream",
      },
      {
        prompt: "When does your school's Live page show the always-on stream?",
        options: [
          "Only while a scheduled session is live",
          "Only after the saved recording is set",
          "Only when an enrolled learner opens it",
          "Whenever no scheduled session is live",
        ],
        correctIndex: 3,
        explanation:
          "The always-on stream is the fallback: it plays whenever no scheduled session is live, so the Live page is never empty.",
        sourceLessonSlug: "streaming-and-multistream",
      },
      {
        prompt: "In the multistream setup, what actually sends the broadcast out?",
        options: [
          "OBS, using its multiple-output setting",
          "The app, from the stored target configs",
          "The always-on stream on the Live page",
          "The provider embed on the course page",
        ],
        correctIndex: 0,
        explanation:
          "You copy each target into OBS's multiple-output and OBS does the broadcasting. The app only stores the configuration you typed in.",
        sourceLessonSlug: "streaming-and-multistream",
      },
      {
        prompt: "Why does the article tell you to update stream keys before a broadcast?",
        options: [
          "Because the app rotates them on each save",
          "Because they are often single-use keys",
          "Because OBS cannot store them for long",
          "Because the Live page reads them hourly",
        ],
        correctIndex: 1,
        explanation:
          "Destinations often issue a stream key that works once, so a key left over from the last broadcast fails. The app does not rotate anything on your behalf.",
        sourceLessonSlug: "streaming-and-multistream",
      },
    ]),
    // ══════════════════════════════════════════════════════════════════════
    // SECTION 2 · What your learners send back
    // ══════════════════════════════════════════════════════════════════════
    helpLesson(
      "learner-feedback-and-reports",
      S2,
      "Open /teach → Curriculum feedback and read what learners have left on your own courses, then open Admin → Problem reports and triage what the Report a problem button collected. Run the feedback:list and reports:list scripts to read the same two queues from the command line. Check a timestamp and remember it is when the server received the note, not when it was written.",
    ),
    helpLesson(
      "notes-and-annotations",
      S2,
      "Open one of your lessons and use Send a note to your class, once for a whole class and once for just the students you pick. Look at Shared with you by students on that same lesson, then use the search box to find both across the whole course and read whose note each result says it is.",
    ),
    helpLesson(
      "in-course-search",
      S2,
      "Open one of your own courses and use the Search this course box for a phrase you know is in a lesson. Search again for words that appear only in a figure's alt text, caption or credit, so you can watch it find the text attached to an image rather than the picture.",
    ),
    helpLesson(
      "ai-tools-embeddings-audit",
      S2,
      "Scroll to Instructor tools at the bottom of your own course page and read the Course chat source index line. Switch the course to CYOA navigation and run Generate crossroads embeddings. Edit a lesson, come back, and look for the badge counting lessons changed since the last crossroads index, then click Re-index crossroads. Run Audit reveals and check each answer it flags against its lesson before you change the card.",
    ),
    sectionQuiz(S2, 2, [
      {
        prompt: "Where does a teacher read the corrections and questions learners leave on lessons?",
        options: [
          "At /teach, under Curriculum feedback",
          "At Admin → Problem reports, under bugs",
          "In the Family report, under shared notes",
          "In Instructor tools, under Audit reveals",
        ],
        correctIndex: 0,
        explanation:
          "Curriculum feedback sits at /teach and each teacher sees their own courses' feedback. Problem reports are a separate admin queue for the site-wide button.",
        sourceLessonSlug: "learner-feedback-and-reports",
      },
      {
        prompt: "What happens to a problem report written with no network connection?",
        options: [
          "It is discarded and the learner is told",
          "It is held on the device until it sends",
          "It is mailed to the teacher on reconnect",
          "It is saved as a private note on the lesson",
        ],
        correctIndex: 1,
        explanation:
          "The note is held on that device, marked Waiting to send, and posts itself once the connection is back. It survives a reload and a closed tab.",
        sourceLessonSlug: "learner-feedback-and-reports",
      },
      {
        prompt: "What moment does a report's timestamp record?",
        options: [
          "When the learner started writing it",
          "When the device first went offline",
          "When the server received the note",
          "When the teacher first opened it",
        ],
        correctIndex: 2,
        explanation:
          "Because a held note can post hours later, the timestamp is the moment of receipt, not the moment of writing. Read an old queue with that in mind.",
        sourceLessonSlug: "learner-feedback-and-reports",
      },
      {
        prompt: "By default, who can read a note a learner takes on a lesson?",
        options: [
          "The teacher who owns the course",
          "Everyone enrolled in the course",
          "The learner's guardians as well",
          "Only the learner who wrote it",
        ],
        correctIndex: 3,
        explanation:
          "A note is private to its author until that author shares it, one note at a time. There is deliberately no switch that shares a whole set of notes.",
        sourceLessonSlug: "notes-and-annotations",
      },
      {
        prompt: "What happens to a note pinned to a passage when the lesson text changes?",
        options: [
          "It is kept and marked that the text changed",
          "It is deleted along with its highlight",
          "It is moved to the next passage in the lesson",
          "It is re-pinned to the nearest heading",
        ],
        correctIndex: 0,
        explanation:
          "The note survives the edit and says the text it was attached to has changed. Nothing is deleted and nothing is silently re-anchored somewhere else.",
        sourceLessonSlug: "notes-and-annotations",
      },
      {
        prompt: "How does a note you send your class reach your students?",
        options: [
          "As an email to each student's address",
          "In their notes panel on that lesson",
          "As a site notification on next sign-in",
          "As a line in Curriculum feedback for you",
        ],
        correctIndex: 1,
        explanation:
          "A class note appears in those students' notes panel on that lesson and never leaves the lesson page. It is not an email and not a notification.",
        sourceLessonSlug: "notes-and-annotations",
      },
      {
        prompt: "A student withdraws a note they shared with you. What happens in your search?",
        options: [
          "The result stays until you re-run it",
          "The result stays but is marked hidden",
          "The result disappears straight away",
          "The result moves under your class notes",
        ],
        correctIndex: 2,
        explanation:
          "A withdrawn share leaves your search the moment it is withdrawn. Sharing is the student's to reverse at any time.",
        sourceLessonSlug: "notes-and-annotations",
      },
      {
        prompt: "Besides lesson text, what does the Search this course box find?",
        options: [
          "Notes other learners wrote on the lessons",
          "Problem reports filed against the course",
          "Live session recordings from the Live page",
          "Self-check questions and image descriptions",
        ],
        correctIndex: 3,
        explanation:
          "It searches lesson text, self-check questions and answers, and the alt text, captions and credits attached to figures. Notes have their own separate search.",
        sourceLessonSlug: "in-course-search",
      },
      {
        prompt: "When does a course re-index its lesson embeddings on its own?",
        options: [
          "When you publish the course",
          "When a learner opens a lesson",
          "When you save any lesson edit",
          "When the AI key is configured",
        ],
        correctIndex: 0,
        explanation:
          "Publishing re-indexes automatically. Edits made after that are only counted in the badge until you click Re-index crossroads yourself.",
        sourceLessonSlug: "ai-tools-embeddings-audit",
      },
      {
        prompt: "How should you treat what Audit reveals reports?",
        options: [
          "As a fix already applied to the card",
          "As advice to verify before you change",
          "As a blocker that holds publication",
          "As a message sent to your learners",
        ],
        correctIndex: 1,
        explanation:
          "It is an advisory AI suggestion, so verify a flagged answer against its lesson before editing. It changes nothing and blocks nothing on its own.",
        sourceLessonSlug: "ai-tools-embeddings-audit",
      },
    ]),
    // ══════════════════════════════════════════════════════════════════════
    // SECTION 3 · Your Field Log: contacts and tours (tours added 2026-11-01, plans/96 v2,
    // acceptance 9; the contact log added 2026-12-15)
    // ══════════════════════════════════════════════════════════════════════
    helpLesson(
      "field-log-contact-log",
      S3,
      "Open a project in My Field Log (start one from a template if you have none) and go to Legs. On one stop, press Log a contact, write what happened, press In a week and save. Find the follow-up above the tabs under Coming up and press the stop's name to go back to it. Then press Done.",
    ),
    helpLesson(
      "tours-from-field-log",
      S3,
      "Open a project in My Field Log, give one stop a permission note, and log a photo on that stop (tick This is a 360 photo if it is one). Open Use in a lesson on the stop, pick an empty tour lesson in your own course, tick the people-in-frame box and press Confirm. Then open Teach, Tours, press Check link and Edit credit on the new tour, and open the lesson to see it.",
    ),
    sectionQuiz(S3, 3, [
      {
        prompt: "Who may put a Field Log capture into a tour lesson?",
        options: [
          "The owner, its instructor or a school admin",
          "Any learner who is enrolled in the course",
          "Any crew member on the Field Log project",
          "Only a reviewer the instructor has invited",
        ],
        correctIndex: 0,
        explanation:
          "The platform owner, the course's own instructor, or the school's admin on a course that is not owner-only. Being on the Field Log project is needed too, but on its own it is not enough.",
        sourceLessonSlug: "tours-from-field-log",
      },
      {
        prompt: "What must a stop carry before any of its captures can fill a tour?",
        options: [
          "A pin placed on the course's map lesson",
          "A permission note on what covers filming",
          "A signed release uploaded for each person",
          "A visited tick from every crew member",
        ],
        correctIndex: 1,
        explanation:
          "Each leg needs a permission note, such as \"Public viewpoint, no permission needed\". A capture on a leg without one cannot be used, and nothing is uploaded here.",
        sourceLessonSlug: "tours-from-field-log",
      },
      {
        prompt: "A capture involves a minor. Which consent lets it fill a tour?",
        options: [
          "Verbal consent, as long as it was recorded",
          "No identifiable person, ticked by the crew",
          "Written consent from a parent or guardian",
          "On the record, given by the minor themself",
        ],
        correctIndex: 2,
        explanation:
          "A capture involving a minor is refused under every consent status except written: a parent or guardian's yes, in writing.",
        sourceLessonSlug: "tours-from-field-log",
      },
      {
        prompt: "What makes a photo open in the look-around 360 view?",
        options: [
          "Its link opens a Google Drive file page",
          "Its credit line says it is a 360 capture",
          "Its lesson title ends with (360 tour)",
          "It is marked 360 and links the image file",
        ],
        correctIndex: 3,
        explanation:
          "Tick This is a 360 photo (or 360 in the Captures list) and link the image file itself. A Google Drive link shows the photo flat, in Drive's own preview.",
        sourceLessonSlug: "tours-from-field-log",
      },
      {
        prompt: "How does a learner look around a 360 tour without a mouse?",
        options: [
          "Click it and use the arrow keys to turn",
          "Press Space to start it spinning slowly",
          "Use Tab to step between saved viewpoints",
          "Open the transcript and pick a direction",
        ],
        correctIndex: 0,
        explanation:
          "The view works from the keyboard: arrow keys look around, plus and minus zoom. It never spins on its own, and it has no saved viewpoints or transcript.",
        sourceLessonSlug: "tours-from-field-log",
      },
      {
        prompt: "What does ticking the people-in-frame box confirm?",
        options: [
          "That the leg's permission note is complete",
          "Nobody identifiable is in it without consent",
          "That the credit names everyone who appears",
          "That the capture's link is shared publicly",
        ],
        correctIndex: 1,
        explanation:
          "It confirms no identifiable person appears, or each one has consent recorded. Consent is logged for the subject you named, so this covers passers-by and children too.",
        sourceLessonSlug: "tours-from-field-log",
      },
      {
        prompt: "You press Confirm without ticking the people-in-frame box. What happens?",
        options: [
          "The tour is added with a warning label on it",
          "The tour waits for the school admin to agree",
          "The tour is refused, and you are told why",
          "The tour is added but hidden from learners",
        ],
        correctIndex: 2,
        explanation:
          "The server refuses it and shows the sentence to confirm. Nothing is queued for anyone to approve, and nothing is added.",
        sourceLessonSlug: "tours-from-field-log",
      },
      {
        prompt: "What does Check link on Teach, Tours do?",
        options: [
          "Checks every link nightly and emails you",
          "Copies the file here so it cannot break",
          "Swaps a dead link for your newest capture",
          "Asks the link's site once if it answers",
        ],
        correctIndex: 3,
        explanation:
          "It asks once, when you press it, and shows the answer under the button. Nothing is saved, nothing runs on a schedule, and no file is copied.",
        sourceLessonSlug: "tours-from-field-log",
      },
      {
        prompt: "A tour on Teach, Tours says Attestation not recorded. What is true?",
        options: [
          "It is hidden from learners until you attest",
          "It was added before the people-in-frame box",
          "Its subject declined after it was published",
          "Its link has not been checked in a month",
        ],
        correctIndex: 1,
        explanation:
          "The label marks a tour added before the people-in-frame confirmation existed. It stays on the lesson; check the capture and press Attest.",
        sourceLessonSlug: "tours-from-field-log",
      },
      {
        prompt: "A subject's consent is changed to declined after the tour is live. What happens?",
        options: [
          "It comes off the lesson the next time it opens",
          "It stays until the instructor removes it",
          "It stays, since it was approved when added",
          "It is blurred until the subject agrees again",
        ],
        correctIndex: 0,
        explanation:
          "Every view runs the rules again against the capture as it stands, so a declined subject takes the tour off at once and the lesson goes back to saying its tour is forthcoming.",
        sourceLessonSlug: "tours-from-field-log",
      },
      {
        prompt: "Which box must be filled in before Save contact works?",
        options: [
          "The How and When fields",
          "The What happened box",
          "The Next step box",
          "The Follow up on date",
        ],
        correctIndex: 1,
        explanation:
          "What happened is the only box you must fill in. How and When start filled in (email, today), and Next step and Follow up on are optional.",
        sourceLessonSlug: "field-log-contact-log",
      },
      {
        prompt: "You write an entry where there is no signal. What happens to it?",
        options: [
          "It is lost, and you are asked to retype it",
          "It is emailed to the firm once you reconnect",
          "It waits on your device and is sent later",
          "It goes to the Journal tab until you sync",
        ],
        correctIndex: 2,
        explanation:
          "It is kept on your device, marked saved offline, not sent yet, and sent when you are back online. Nothing is ever emailed to the person you contacted.",
        sourceLessonSlug: "field-log-contact-log",
      },
      {
        prompt: "Who can read the contact log on a project's stops?",
        options: [
          "Only you, the person who wrote the entry",
          "Reviewers too, once you ask for a review",
          "Anyone you send the Print / PDF page to",
          "Everyone on the project, but no reviewer",
        ],
        correctIndex: 3,
        explanation:
          "Everyone on the project can read, add and delete entries. Peer reviewers do not see the contact log, even when you ask for a review, and the print page needs a sign-in.",
        sourceLessonSlug: "field-log-contact-log",
      },
      {
        prompt: "What does the app do on the day a follow-up is due?",
        options: [
          "Shows it as due when you open My Field Log",
          "Emails you a reminder at the start of the day",
          "Sends the next step to the person at the stop",
          "Ticks the stop visited so it leaves the list",
        ],
        correctIndex: 0,
        explanation:
          "The app sends no reminders. A due follow-up is highlighted on its stop, listed above the tabs, and counted on the project's card in My Field Log.",
        sourceLessonSlug: "field-log-contact-log",
      },
      {
        prompt: "A stop has an open follow-up and you log a new contact there. What happens to it?",
        options: [
          "It stays open until you press its Done button",
          "It is finished, unless you untick the box",
          "It moves to a week after the new contact",
          "It is deleted with the entry it came from",
        ],
        correctIndex: 1,
        explanation:
          "Logging another contact at the stop finishes its earlier follow-ups, since calling back is usually what the follow-up was for. Untick This finishes the open follow-up to keep it open.",
        sourceLessonSlug: "field-log-contact-log",
      },
      {
        prompt: "What does Move to do on an open follow-up?",
        options: [
          "Moves the entry to another stop",
          "Sets it a week after the contact",
          "Sets it a week from today",
          "Copies it to the next stop's log",
        ],
        correctIndex: 2,
        explanation:
          "Move to sets the follow-up a week from today, and the button shows that date. The entry stays on its own stop.",
        sourceLessonSlug: "field-log-contact-log",
      },
      {
        prompt: "Where do you see every open follow-up in a project at once?",
        options: [
          "In the Journal tab, newest first",
          "On the Reviews tab, by due date",
          "In the Checklist, under Verify",
          "Above the tabs, due ones first",
        ],
        correctIndex: 3,
        explanation:
          "Every open follow-up is listed above the tabs: due ones first, later ones under Coming up. Press a stop's name there to go to it.",
        sourceLessonSlug: "field-log-contact-log",
      },
      {
        prompt: "What should you leave out of a contact log entry?",
        options: [
          "Private phone numbers and home addresses",
          "The day you reached them, and how",
          "What you agreed to do next time",
          "A business's published phone number",
        ],
        correctIndex: 0,
        explanation:
          "Leave out private phone numbers and home addresses. A business's public number is fine, and the day, the method and the next step are what the log is for.",
        sourceLessonSlug: "field-log-contact-log",
      },
      {
        prompt: "Which copies of a project include its contact log?",
        options: [
          "Neither: it stays in the app",
          "Export JSON and Print / PDF",
          "Print / PDF, but not the JSON",
          "Only the copy a reviewer sees",
        ],
        correctIndex: 1,
        explanation:
          "Export JSON and Print / PDF both include the contact log, so check before you share either one. Reviewers do not see it.",
        sourceLessonSlug: "field-log-contact-log",
      },
    ]),
    // ══════════════════════════════════════════════════════════════════════
    // SECTION 4 · Reviewer sign-off (added 2026-11-02, plans/97 v2, acceptance 6)
    // ══════════════════════════════════════════════════════════════════════
    helpLesson(
      "reviewer-sign-off",
      S4,
      "Open Teach and a course whose lessons are marked Before release. Under Invite someone to review this course, invite a reviewer and add the name and credential they will be credited with. Read the Reviewer sign-off panel: which needs are open, which are decisions, and whether Release the review hold is offered yet. Then open the course's Sources page and note who can see it while the course is held.",
    ),
    sectionQuiz(S4, 4, [
      {
        prompt: "When can an invited reviewer record a verdict?",
        options: [
          "Once the inviter adds a name and credential",
          "As soon as the invitation email is opened",
          "After the course is released to learners",
          "Once the reviewer writes their own credit",
        ],
        correctIndex: 0,
        explanation:
          "The verdict credits the reviewer by name and credential, so the person who invited them must add both first. The reviewer never sets their own credit.",
        sourceLessonSlug: "reviewer-sign-off",
      },
      {
        prompt: "A reviewer cleared a lesson, then you fixed a typo in it. What happens?",
        options: [
          "The badge stays, since a typo is minor",
          "The verdict resets and asks for a review",
          "The reviewer is emailed the changed line",
          "The fix waits until the reviewer agrees",
        ],
        correctIndex: 1,
        explanation:
          "Any change to the lesson's text, even a typo fix, resets its verdict. A reviewer's name never sits on wording they did not read, and nobody is notified.",
        sourceLessonSlug: "reviewer-sign-off",
      },
      {
        prompt: "Where does a reviewer's correction go?",
        options: [
          "Into a thread the author answers in",
          "Into an email sent to the instructor",
          "Onto that lesson, for the author to apply",
          "Onto a list of every course's corrections",
        ],
        correctIndex: 2,
        explanation:
          "A correction is one note attached to that lesson. Nobody replies and nobody is notified; the author applies it by editing the lesson.",
        sourceLessonSlug: "reviewer-sign-off",
      },
      {
        prompt: "You teach the course and also hold a review invitation. What do you see?",
        options: [
          "The form, open, since you hold a grant",
          "The form, and your verdict needs a second",
          "No form at all and no reason for it",
          "The form greyed out, with the reason why",
        ],
        correctIndex: 3,
        explanation:
          "The course's own instructor cannot review it. The form stays greyed out and the sentence above it says so, so nobody meets a dead form without a reason.",
        sourceLessonSlug: "reviewer-sign-off",
      },
      {
        prompt: "How does a reviewer read the marked lessons offline?",
        options: [
          "Download the PDF or EPUB on Review lessons",
          "Print each lesson page from the browser",
          "Ask the author to email the course file",
          "Export the whole course from Admin",
        ],
        correctIndex: 0,
        explanation:
          "Review lessons offers Download the lessons for your review as a PDF or an EPUB, holding only the marked lessons, each headed by what to check.",
        sourceLessonSlug: "reviewer-sign-off",
      },
      {
        prompt: "Who can see a reviewer's credential evidence link?",
        options: [
          "Every learner, beside the reviewed badge",
          "The platform owner and the school's admin",
          "The reviewer and the course's instructor",
          "Anyone who opens the course's Sources page",
        ],
        correctIndex: 1,
        explanation:
          "The evidence link is optional and shown only to the platform owner and the school's admin, beside the reviewer's credit on the sign-off panel. Learners never see it.",
        sourceLessonSlug: "reviewer-sign-off",
      },
      {
        prompt: "How does a decision marker clear?",
        options: [
          "A qualified reviewer records it as cleared",
          "The platform owner presses Applied as written",
          "The marker is edited out of the course file",
          "The school admin releases the review hold",
        ],
        correctIndex: 2,
        explanation:
          "A decision is not a review, so no verdict clears it. It clears only when the marker is edited out of the course file.",
        sourceLessonSlug: "reviewer-sign-off",
      },
      {
        prompt: "When does Release the review hold appear?",
        options: [
          "When half of the needs have been cleared",
          "When the first reviewer accepts an invite",
          "When the instructor marks the course ready",
          "When every need is cleared, no decision left",
        ],
        correctIndex: 3,
        explanation:
          "Every qualified-reviewer and practitioner need must be cleared and no decision left. The server checks again before it clears anything.",
        sourceLessonSlug: "reviewer-sign-off",
      },
      {
        prompt: "Who may clear a practitioner need with their own demonstration?",
        options: [
          "The course's own instructor",
          "The platform owner",
          "Any enrolled learner",
          "The school's admin",
        ],
        correctIndex: 1,
        explanation:
          "Only the platform owner clears practitioner needs with their own demonstration, and only an invited reviewer clears a qualified-reviewer need.",
        sourceLessonSlug: "reviewer-sign-off",
      },
      {
        prompt: "While a course is held, who can open its Sources page?",
        options: [
          "Anyone, since sources are always public",
          "Only learners who enrolled before the hold",
          "Its editors and its invited reviewers",
          "Nobody until the course is vetted",
        ],
        correctIndex: 2,
        explanation:
          "A held course's Sources page is open to its editors and invited reviewers. Releasing the course opens it to learners, with nothing else to switch on.",
        sourceLessonSlug: "reviewer-sign-off",
      },
    ]),
    finalQuiz(S4, [
      {
        prompt: "What do you set on a live session besides its player embed URL?",
        options: [
          "Its visibility, and optionally a course",
          "Its RTMP ingest URL and stream key",
          "Its price and its coming-soon hold",
          "Its AI key and its index schedule",
        ],
        correctIndex: 0,
        explanation:
          "Scheduling takes the embed URL, a visibility setting, and an optional course to attach it to. Ingest URLs, pricing and indexing are other screens.",
        sourceLessonSlug: "live-sessions",
      },
      {
        prompt: "A scheduled session attached to a course shows up where?",
        options: [
          "In the course's Instructor tools panel",
          "On that course's own course page",
          "In the Curriculum feedback queue",
          "In the notes panel of every lesson",
        ],
        correctIndex: 1,
        explanation:
          "Attaching puts the session on the course page, which is how enrolled learners find it. Instructor tools hold the AI features, not sessions.",
        sourceLessonSlug: "live-sessions",
      },
      {
        prompt: "What sits on the dedicated /live page?",
        options: [
          "The multistream targets you saved",
          "The always-on stream's embed field",
          "Every live session for the school",
          "The recordings you have not set yet",
        ],
        correctIndex: 2,
        explanation:
          "The /live page lists all of the school's sessions. Targets and the always-on embed field are both configuration screens under /admin/live.",
        sourceLessonSlug: "live-sessions",
      },
      {
        prompt: "Where do you set a session's saved recording once it is over?",
        options: [
          "In Instructor tools on the course page",
          "On the school's public /live page",
          "Under Multistream targets in /admin/live",
          "On the screen you scheduled it from",
        ],
        correctIndex: 3,
        explanation:
          "Go live, end, and set the saved recording are all on the scheduling screen. /live is where learners read the result, not where you edit it.",
        sourceLessonSlug: "live-sessions",
      },
      {
        prompt: "What two things can you paste into Always-on stream?",
        options: [
          "An embed code or a direct https player URL",
          "An RTMP ingest URL or a stream key",
          "A course page link or a lesson link",
          "A saved recording file or its transcript",
        ],
        correctIndex: 0,
        explanation:
          "The field takes your provider's embed code, an iframe from Viloud or YouTube and the like, or a direct https player URL. Only the player URL is stored.",
        sourceLessonSlug: "streaming-and-multistream",
      },
      {
        prompt: "The always-on field rejects your player's host. What does the message tell you?",
        options: [
          "That your AI key has not been configured",
          "Which host it refused, by name",
          "That the session is already live",
          "That the stream key has expired",
        ],
        correctIndex: 1,
        explanation:
          "The rejection names the host, which is what you need in order to add it to the trusted hosts in src/lib/stream-embed.ts.",
        sourceLessonSlug: "streaming-and-multistream",
      },
      {
        prompt: "What goes into a multistream target?",
        options: [
          "A player embed URL and a visibility",
          "A course slug and an instructor name",
          "An RTMP ingest URL and a stream key",
          "A trusted host and a saved recording",
        ],
        correctIndex: 2,
        explanation:
          "Each destination is an RTMP ingest URL plus its stream key. The embed URL and visibility belong to a scheduled session instead.",
        sourceLessonSlug: "streaming-and-multistream",
      },
      {
        prompt: "What part of a multistream does the app itself do?",
        options: [
          "It fans one broadcast out to the socials",
          "It rotates each destination's stream key",
          "It records the broadcast for the course",
          "It stores the configuration you enter",
        ],
        correctIndex: 3,
        explanation:
          "The app only stores the targets. OBS reads them into its multiple-output and does the fanning out, and nothing here records the broadcast.",
        sourceLessonSlug: "streaming-and-multistream",
      },
      {
        prompt: "Which roles does the article put in charge of /admin/live?",
        options: [
          "Platform owner and brand admin",
          "Course instructor and cohort lead",
          "Enrolled learner and their guardian",
          "Any teacher added to the school",
        ],
        correctIndex: 0,
        explanation:
          "Streaming configuration is a platform owner or brand admin screen, which is why it lives under /admin rather than /teach.",
        sourceLessonSlug: "streaming-and-multistream",
      },
      {
        prompt: "Where are problem reports triaged?",
        options: [
          "At /teach, under Curriculum feedback",
          "At Admin → Problem reports",
          "In the WitUS Inbox, by the owner",
          "In Instructor tools, under Audit",
        ],
        correctIndex: 1,
        explanation:
          "The site-wide Report a problem button feeds Admin → Problem reports. Curriculum feedback is the separate per-teacher queue for lesson comments.",
        sourceLessonSlug: "learner-feedback-and-reports",
      },
      {
        prompt: "What kinds does the Report a problem button offer?",
        options: [
          "Correction, comment, or question",
          "Outage, billing, or account issue",
          "Bug, feedback, idea, or other",
          "Typo, wrong date, or broken link",
        ],
        correctIndex: 2,
        explanation:
          "The button takes bug, feedback, idea or other. Corrections, comments and questions are the curriculum feedback learners leave on a lesson.",
        sourceLessonSlug: "learner-feedback-and-reports",
      },
      {
        prompt: "Which pair of scripts reads the two queues from the command line?",
        options: [
          "teach:list and admin:list",
          "notes:list and search:list",
          "live:list and stream:list",
          "feedback:list and reports:list",
        ],
        correctIndex: 3,
        explanation:
          "feedback:list prints curriculum feedback and reports:list prints problem reports, so neither queue needs copy and paste out of a dashboard.",
        sourceLessonSlug: "learner-feedback-and-reports",
      },
      {
        prompt: "Which feedback also mirrors to the WitUS Inbox?",
        options: [
          "Feedback left on the owner's courses",
          "Every problem report filed that week",
          "Notes students share with a teacher",
          "Search misses on the course page",
        ],
        correctIndex: 0,
        explanation:
          "Only feedback on the owner's own courses is mirrored to the Inbox. Shared notes never leave the lesson page they were written on.",
        sourceLessonSlug: "learner-feedback-and-reports",
      },
      {
        prompt: "The server rejects a note that was held offline. What does the learner see?",
        options: [
          "A retry that runs quietly in the background",
          "The note kept, with the reason why",
          "An empty box and a fresh draft",
          "A copy mailed to the teacher instead",
        ],
        correctIndex: 1,
        explanation:
          "A rejected note stays on screen with the server's reason, so the text can be copied out. Nothing is lost quietly.",
        sourceLessonSlug: "learner-feedback-and-reports",
      },
      {
        prompt: "A learner's session expired while they were offline. What happens to their note?",
        options: [
          "It is dropped and has to be retyped",
          "It is posted under a guest account",
          "It is kept; they are asked to sign in",
          "It is mailed to the school's admin",
        ],
        correctIndex: 2,
        explanation:
          "The note is kept and the learner is asked to sign in again. An expired session is never a reason to drop what they wrote.",
        sourceLessonSlug: "learner-feedback-and-reports",
      },
      {
        prompt: "What does Add note do after you select text in a lesson?",
        options: [
          "It sends the passage to your teacher",
          "It copies the passage into a downloaded file",
          "It flags the passage as a correction",
          "It pins the note there and highlights it",
        ],
        correctIndex: 3,
        explanation:
          "Add note anchors the note to that exact passage and highlights it. Sharing with a teacher and downloading notes are separate controls.",
        sourceLessonSlug: "notes-and-annotations",
      },
      {
        prompt: "What does a learner's Search notes in this course cover?",
        options: [
          "Their own notes plus notes sent to them",
          "Every note written in the course by anyone",
          "Their own notes on the current lesson only",
          "Their notes and their classmates' highlights",
        ],
        correctIndex: 0,
        explanation:
          "It finds their own notes and highlights plus any note a teacher sent them, across the whole course. Nobody else's notes are searchable.",
        sourceLessonSlug: "notes-and-annotations",
      },
      {
        prompt: "What does Download my notes (.md) put in the file?",
        options: [
          "Every note shared with them by a teacher",
          "Their own notes, passages and lesson links",
          "The full lesson text around each highlight",
          "A class summary their guardian can read",
        ],
        correctIndex: 1,
        explanation:
          "The export is the learner's own notes with the quoted passages and links back to the lessons they came from.",
        sourceLessonSlug: "notes-and-annotations",
      },
      {
        prompt: "Where do notes students shared with you appear?",
        options: [
          "In the Curriculum feedback queue",
          "In a digest mailed to you nightly",
          "On the lesson they wrote them on",
          "In the Family report for that class",
        ],
        correctIndex: 2,
        explanation:
          "Shared notes show under Shared with you by students on the lesson they were written on, and the course search finds them too.",
        sourceLessonSlug: "notes-and-annotations",
      },
      {
        prompt: "What does the Family report show a guardian about notes?",
        options: [
          "Every note their child wrote this term",
          "Any note their child shared with a peer",
          "The highlights their child made in class",
          "The notes a teacher sent their child",
        ],
        correctIndex: 3,
        explanation:
          "The report shows notes a teacher sent the child. The child's own notes stay private unless the child shares them, and the report says so.",
        sourceLessonSlug: "notes-and-annotations",
      },
      {
        prompt: "What are the individual and group options on a class note?",
        options: [
          "Narrower audiences for the same note",
          "Separate note types with their own panel",
          "Sharing levels a student picks instead",
          "Grading modes for the teacher's reply",
        ],
        correctIndex: 0,
        explanation:
          "Individual and group are just smaller audiences for the note you attach to a lesson, not different kinds of note.",
        sourceLessonSlug: "notes-and-annotations",
      },
      {
        prompt: "What does the course search actually match on a figure?",
        options: [
          "The picture itself, by visual similarity search",
          "The text attached to it, such as alt text",
          "The file name the figure was uploaded as",
          "The lesson heading the figure sits under",
        ],
        correctIndex: 1,
        explanation:
          "It matches the alt text, captions and credits every figure carries, not the pictures themselves. The empty state says so in those words.",
        sourceLessonSlug: "in-course-search",
      },
      {
        prompt: "Where does the Search this course box sit?",
        options: [
          "At the bottom of every lesson page",
          "In the Instructor tools panel",
          "On the course page itself",
          "In the /teach dashboard header",
        ],
        correctIndex: 2,
        explanation:
          "The box is on the course page. The notes panel is what sits at the bottom of a lesson, and Instructor tools are a separate panel again.",
        sourceLessonSlug: "in-course-search",
      },
      {
        prompt: "What do a course's lesson embeddings power?",
        options: [
          "The course search box on the course page",
          "The offline queue that holds a note",
          "The multistream fan-out to your socials",
          "Only the CYOA crossroads between lessons",
        ],
        correctIndex: 3,
        explanation:
          "Lesson embeddings only pick the CYOA crossroads, and they need an AI key. The course chat answers from its own source index, and the course search box is a separate feature.",
        sourceLessonSlug: "ai-tools-embeddings-audit",
      },
      {
        prompt: "Where does the Instructor tools panel appear?",
        options: [
          "At the bottom of your own course page",
          "In /admin/live beside the stream field",
          "At the top of each lesson you wrote",
          "In /teach beside Curriculum feedback",
        ],
        correctIndex: 0,
        explanation:
          "Instructor tools sit at the bottom of the course page when you are its instructor, which is where the re-index badge shows up too.",
        sourceLessonSlug: "ai-tools-embeddings-audit",
      },
      {
        prompt: "Where do you fix a misspelled credit on a live tour?",
        options: [
          "In the lesson editor's body text field",
          "With Edit credit on Teach, Tours",
          "In the stop's permission note field",
          "In the course page's Instructor tools",
        ],
        correctIndex: 1,
        explanation:
          "Edit credit on Teach, Tours fixes it in place, up to 400 characters. The permission note and the lesson body are different fields, and Instructor tools has no credit control.",
        sourceLessonSlug: "tours-from-field-log",
      },
      {
        prompt: "A 360 photo is linked from Google Drive. How does the lesson show it?",
        options: [
          "As a 360 view learners can look around",
          "Not at all: Drive links are refused",
          "Flat, in Google Drive's own preview",
          "As a download link with no picture",
        ],
        correctIndex: 2,
        explanation:
          "A Drive link shows the photo flat in Drive's own preview. The 360 view needs a link to the image file itself. Drive file links are allowed; folders are not.",
        sourceLessonSlug: "tours-from-field-log",
      },
      {
        prompt: "What does Remove tour on Teach, Tours do to the capture?",
        options: [
          "Deletes it from the Field Log project",
          "Marks its subject as having declined",
          "Moves it to another empty tour slot",
          "Nothing: it stays in your Field Log",
        ],
        correctIndex: 3,
        explanation:
          "Remove tour empties the lesson's slot again. The capture stays in your Field Log, untouched.",
        sourceLessonSlug: "tours-from-field-log",
      },
      {
        prompt: "Does Save contact send your note to the person you contacted?",
        options: [
          "Yes, by email, from the school's address",
          "Yes, once they join the Field Log project",
          "Only when the entry's How is set to Email",
          "No: it is your own record, sent to nobody",
        ],
        correctIndex: 3,
        explanation:
          "Nothing is sent to anyone. You reach people by email, phone or in person, then write down what happened. The log is not a way to message anyone.",
        sourceLessonSlug: "field-log-contact-log",
      },
      {
        prompt: "What date can you give When on a contact log entry?",
        options: [
          "Today or any earlier day",
          "Any day, past or future",
          "Only today's date",
          "A day in the last week",
        ],
        correctIndex: 0,
        explanation:
          "When is the day the contact happened, so it can be today or earlier. The day to try again goes in Follow up on.",
        sourceLessonSlug: "field-log-contact-log",
      },
      {
        prompt: "A follow-up was due yesterday. Where do you see it?",
        options: [
          "In an email sent to you the next morning",
          "On its stop, above the tabs, on the card",
          "Only under Coming up in the follow-ups",
          "Nowhere: a missed follow-up closes itself",
        ],
        correctIndex: 1,
        explanation:
          "A late follow-up shows as due on its stop, in the list above the tabs, and in the count on the project's card. Coming up holds the later ones, and nothing closes by itself.",
        sourceLessonSlug: "field-log-contact-log",
      },
    ]),
  ],
};
