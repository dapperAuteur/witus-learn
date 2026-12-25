// In-app teacher Help Center content (help-documention.md). Plain data — rendered as markdown at
// /help with fuzzy search. This is the "class" that teaches instructors how to use the app; keep it
// current as teacher-facing features ship. Each article is short and task-oriented.

export interface HelpArticle {
  slug: string;
  title: string;
  category: string;
  /** Extra search terms beyond title/category/body. */
  keywords: string[];
  body: string;
}

export const HELP_ARTICLES: HelpArticle[] = [
  {
    slug: "getting-started",
    title: "Getting started as a teacher",
    category: "Basics",
    keywords: ["begin", "start", "teach", "overview", "instructor"],
    body: `# Getting started

Everything you author lives under **Teach** (top menu → Teach, or \`/teach\`).

1. **Create a course**, give it a title and description.
2. **Add lessons**, text, audio, video, slides, quizzes.
3. **Set it up**, category, pricing, visibility.
4. **Publish** when it's ready.

Your course list at \`/teach\` has search, filters, and bulk actions so you can manage many courses at once.`,
  },
  {
    slug: "create-a-course",
    title: "Create a course",
    category: "Courses",
    keywords: ["new course", "add course", "start course"],
    body: `# Create a course

On **/teach**, use the **New course** form (title + optional description) and click **Create course**.
You'll land on the course manager, where you edit settings and add lessons.

To change the title, description, category, pricing, or visibility later, open the course from
**/teach** and edit the **Course settings** panel.`,
  },
  {
    slug: "add-and-edit-lessons",
    title: "Add and edit lessons",
    category: "Courses",
    keywords: ["lesson", "module", "section", "content", "markdown", "media"],
    body: `# Add and edit lessons

In the course manager, use **Lessons** to add and reorder lessons.

- **Text lessons**, write in the editor; it supports markdown (headings, lists, links, tables).
- **Media lessons** (audio / video / slides), upload a file or paste a URL (a file, YouTube/Vimeo,
  or Google Slides). Large files upload in chunks automatically.
- **Free preview**, tick this to let non-enrolled learners see the lesson.

Edit a lesson, make your changes, and click **Save lesson**.`,
  },
  {
    slug: "record-audio-in-app",
    title: "Record lesson audio or video in the app",
    category: "Recording",
    keywords: ["record", "microphone", "camera", "audio", "video", "offline", "upload", "cloudinary"],
    body: `# Record lesson audio or video in the app

Open a course → **Recording script** → the recording checklist. Each lesson has a **🎙 Record
audio** and a **🎥 Record video** button; both modes are first-class, pick per lesson (a lesson
that's mostly a table or a map is often better as audio; a talking-head explainer suits video).

- Recording is **offline-first**: your take is saved on your device immediately and uploads when
  you're back online, nothing is lost if you close the tab or drop your connection. Nothing is
  **published** automatically either; uploading only attaches the file to the lesson.
- **Pause/Resume**, hit **⏸ Pause** to stop for a moment and **▶ Resume** to keep the same take
  going. Record a whole course across several sittings; paused time isn't counted in the length.
- Status shows **recording → saved locally → uploading → uploaded ✓** (or *retry* on failure).
- A take **auto-stops / auto-splits** just under the 100 MB limit into ordered parts. Video fills
  that much faster than audio (roughly 4 to 6 minutes of 720p per part), which is fine: a long
  take just becomes more parts, played back in order.
- A successful upload attaches the audio/video to the lesson (setting its lesson type to match)
  and ticks it **recorded**.
- **⬇ Download** saves the take to your device as a backup, handy if an upload keeps failing.
- Uploaded files get a **readable name** in Cloudinary (\`witus/recordings/<course>/<lesson>\`), so
  you can find them later instead of hunting through random ids.

**Video specifics.** Video records at 720p from the front camera with a live self-view. The
preview is **mirrored so you look natural; the saved file is not mirrored**. Keep the preview (or
the teleprompter text) as close to the lens as you can so your eyes stay on camera. While a video
take records, the app asks the phone to keep the screen awake.

Uploads need Cloudinary configured and an HTTPS URL (the deployed site). If an upload fails, the red
error now shows **Cloudinary's exact reason**, usually the upload preset isn't set to *Unsigned*
(see the operator runbook / user-task 43). Video goes through the **same** upload preset and the
same 100 MB per-asset plan cap as audio; if the preset is restricted to certain formats, the error
will say so.`,
  },
  {
    slug: "recording-scripts-teleprompter",
    title: "Recording scripts & teleprompter",
    category: "Recording",
    keywords: ["script", "teleprompter", "read", "narration", "video", "camera", "mark recorded"],
    body: `# Recording scripts & teleprompter

The **Recording script** page turns your lessons into a clean read-aloud script (regenerated from
the current lesson text each visit). Use **Teleprompter** for a full-screen auto-scroll with speed,
text-size, and mirror controls. Tick lessons off as you record them, progress is saved across
sittings.

**Record while you read:** the teleprompter has a built-in recorder, pick the lesson from the
**Recording to** dropdown in its control bar and hit **🎙 Record audio** or **🎥 Record video**, so
you capture a take without leaving the full-screen script. Space = play/pause the scroll,
↑/↓ = speed, Esc = exit.

**Video in the teleprompter:** choosing 🎥 puts a small **mirrored self-view at the top** of the
screen, right where a phone's front camera sits. Prop the phone in portrait with the lens just
above the scrolling words: reading the script then naturally keeps your eyes near the lens, which
is the whole point of a teleprompter. The self-view is mirrored for you only, the recorded video
isn't flipped.`,
  },
  {
    slug: "download-course-epub-pdf",
    title: "Download a course as an EPUB or PDF",
    category: "Courses",
    keywords: ["epub", "pdf", "download", "e-reader", "kindle", "kobo", "print", "export", "offline"],
    body: `# Download a course as an EPUB or PDF

Anyone who can edit a course (its teacher, the school's admins, and the platform owner) can take it
away as a book. Every course has the option. Open the course under **Teach**, and next to **Recording
script** use **Download EPUB** (for a Kindle via Send to Kindle,
a Kobo, or Apple Books) or **Download PDF** (letter size, readable at 100%, printable).

The book is built from the **published** lessons the moment you click, so it matches what learners see;
draft lessons stay out. Each lesson is a chapter in the EPUB and a section starting on a new page in the
PDF, with the module as the running header. Quiz questions, check-yourself questions and recall cards sit
in the lesson; their answers are collected at the **end of the same lesson**, so a reader can test
themselves before looking. Images become their alt text, and in the PDF a link prints its address, since
paper cannot be clicked.

Teachers who are not admins do not see the buttons. A long course (a hundred lessons or more) takes
about half a minute to render as a PDF; the download starts when it is done.`,
  },
  {
    slug: "set-pricing",
    title: "Set a price (it's here, not in Stripe)",
    category: "Pricing",
    keywords: ["price", "money", "free", "subscription", "stripe", "billing", "monthly", "annual"],
    body: `# Set a price

You set prices **in the app**, not in Stripe. In **Course settings → Pricing**, choose:

- **Free**, **One-time purchase**, or **Subscription** (monthly or annual).
- Enter the amount; the form shows what you keep after estimated fees.

Stripe just executes the price you set here. If you see a **"Stripe isn't configured"** warning,
paid checkout won't work until the Stripe keys are set, don't publish a paid course until then.
Changing the price re-prices the next checkout automatically.`,
  },
  {
    slug: "categories",
    title: "Organize courses with categories",
    category: "Courses",
    keywords: ["category", "categories", "filter", "track", "organize"],
    body: `# Categories

Manage categories at **Admin → Categories** (add, rename, delete). Renaming moves its courses onto
the new label; deleting leaves those courses uncategorized.

Assign a course's category in **Course settings → Category** (pick from your categories or type a new
one). Categories power the catalog filter.`,
  },
  {
    slug: "publish-visibility-holds",
    title: "Publish, drafts, private, and holds",
    category: "Courses",
    keywords: ["publish", "draft", "private", "hold", "visibility", "hide", "unpublish", "age gate", "21", "adults"],
    body: `# Publish, drafts, private, and holds

- **Draft** (unpublished), only you and other editors can see it.
- **Private**, owner/instructor only, even hidden from brand admins.
- **On hold**, a course flagged with a hold reason **can't be published** until you clear the hold
  (use this for content that still needs vetting).
- **Held for a reviewer**, a course whose lessons are marked "Before release" is released from its
  hold on its own page once a qualified reviewer has cleared them: see **Reviewer sign-off**. A held
  course with no marked lessons clears its hold by hand. Releasing also opens the course's **Sources**
  page to learners.

Toggle publish per course from **/teach** (click the status pill), or in bulk by selecting several
courses and choosing **Publish / Unpublish**. The same selection can also switch navigation between
**Linear** and **CYOA** (see **Keep your course's AI features current**).

When you schedule, publish or release a course from its own page under Teach, a warning first lists its
open launch to-dos and how many quizzes do not pass the length check yet; it is never a block.

**Age gate.** In **Course settings**, **Requires age gate** puts a gate in front of the course and its
lessons, and **Minimum age** chooses what a visitor confirms: **18 and older**, or **21 and older** for a
course whose drills have learners buy or taste alcohol or cannabis. A visitor who confirmed 18 on another
course is asked again by a 21 course; confirming 21 covers both. Editors of the course skip the gate.

See also **Vetting a course, and the "Coming soon" page**, for the separate review step that decides
whether learners get the lessons or a coming-soon page.`,
  },
  {
    slug: "vetting-and-coming-soon",
    title: 'Vetting a course, and the "Coming soon" page',
    category: "Courses",
    keywords: [
      "vet",
      "vetted",
      "unvetted",
      "coming soon",
      "review",
      "notify me",
      "bulk",
      "waiting list",
      "leads",
      "interest",
      "demand",
      "bundle",
      "track",
      "csv",
      "export",
      "audit",
      "auditor",
      "review",
      "reviewer",
      "invite",
      "beta",
      "beta student",
      "beta tester",
      "subject matter expert",
      "sme",
      "volunteer",
      "credentials",
      "phone",
    ],
    body: `# Vetting a course

**Vetting is a separate step from publishing.** Publishing says the course exists; vetting says it has
been reviewed against its sources and is ready for learners.

A course that has **not** been vetted shows learners a **"Coming soon" page** instead of the lessons:

- Its landing page stays **public**, and search engines still index it. Visitors read the title, the
  description, and the academic standards it meets, and they can share the link.
- The **content is closed**: no lesson list, no lesson titles, no media, no price, and no enroll button.
- **Anyone already enrolled keeps full access**, and so do you (the instructor) and the platform owner.
  Un-vetting a course never locks out someone who is already studying it, including anyone who paid.
- Visitors can leave an email on the **"Get notified when this course opens"** form.
- Under that, **"Want to help this course open?"** opens a longer form where a visitor can offer to
  **test the course** before it opens or to **vet it as a subject matter expert**. That is a
  request, not access: see *People who put their hand up* below.

There is deliberately **no expected date** on that page. A missed date is worse than no date.

## If you are the instructor: getting your course approved

You cannot mark your own course vetted, and that is deliberate: vetting means *someone else*
reviewed it. Here is the path.

**Before any of it, the sources.** The list of documents a course will cite is approved by the
course's owner before the first lesson is written, and a source added while writing is approved
before the course leaves draft. If someone is building the course for you, you are the one who
approves; see **Sources approval before writing** for what the packet holds and how each source
earns its place.

1. **Finish the course.** Every lesson published, quizzes in place, and the \`## Sources\` block
   filled in on any lesson that makes a factual claim. **An AI tool is never a source:** every fact
   traces to a document a reader can open (a primary record, a book, an article, a dataset, an
   official page), never to "ChatGPT said" or "according to Gemini". AI may help you write; it is
   never the authority cited.
2. **Check it against the guards.** Ask the platform owner to run the content checks (they fail
   the build on a quiz answerable without reading, a broken self-check card, a figure with no
   credit), or watch for their feedback if they run them for you.
3. **Get a second pair of eyes.** On your course manager, **Invite to audit** lets you invite
   someone by email to read the whole course while it is still Coming soon. They can read
   everything and change nothing, and their quiz clicks never touch your course statistics.
4. **Tell the platform owner it is ready.** The banner on your course manager shows how many
   people have already asked to be notified when it opens, which is the most useful thing you can
   send along with the request.
5. **They mark it vetted**, and the lessons open to everyone at once. Nobody loses access at any
   point in this process: people already enrolled keep the full course throughout.

**While you wait**, your course is not invisible. Its landing page stays public and indexable with
the title, description and the standards it meets, plus the notify-me form, so the waiting list
builds before launch.

## Marking courses vetted (platform owner only)

**Finding the queue:** it is in the menu twice, in the site header under **Teach** and in the **Admin**
sidebar. Both entries are called **Courses to vet** and both land on the same list
(\`/teach?status=unvetted\`). Only the platform owner sees either one. The **Courses published** tile
on the Admin home also links there whenever something is waiting.

On **/teach**, tick the courses you want, then choose **Mark vetted** or **Mark unvetted**. Both work
on any number of courses at once. Use the **Vetted** and **Unvetted** filters to find what still needs
review, and the small **🕒 coming soon** tag on a row tells you at a glance.

Marking a course vetted a second time does **not** change the date it was first vetted.

**One course at a time, from its own page.** The **Visibility** box on a course's workspace
(\`/teach/<course>\`) says whether the course is vetted and what going public will show. A vetted course
has a **Mark unvetted…** link there. Use it when a course should go public as a **Coming soon** page
that takes offers to test or review it and is listed on the volunteer review page, instead of opening
every lesson to everyone. Making an unvetted course public asks for an override and a reason, which is
stored with the change.

**Who vetted it, and why.** Every change to a course's vetting is recorded: who made it, in what role,
when, and the reason if one was given. Both **Mark this course vetted** and **Mark unvetted…** have an
optional box for the reason. The Visibility box shows the latest change. A course vetted before
December 25, 2026 says it was vetted on that date and that who did it was not recorded, because the
record started that day.

## Sharing a course for feedback

A course that anyone can already read (public, published, vetted or opened while unvetted, free, not on
hold) has a **Share for feedback** box on its workspace, just under **Visibility**. Copy the link and
send it to whoever you would like to hear from. It opens the course page with a short note asking them
to sign in and use **Suggest a correction, comment, or question** at the foot of any lesson. What they
send lands on your **Feedback** page (\`/teach/feedback\`), like every learner's note.

The link gives nobody extra access, and the course is not listed anywhere new. For a course that is
not vetted yet, the box says so and points you to **Invite someone to review this course** on the
same page: a review invite is what lets someone read an unvetted course.

## Opening a course before its review finishes ("live but unvetted", owner only)

Sometimes a course should open now, review still in progress. Next to the vetting buttons on
**/teach**, **Open while unvetted** flips exactly that: the full course opens to the public, and
every page of it carries a visible "review in progress" notice so nobody mistakes it for a
reviewed course. **Close while unvetted** returns it to the Coming soon page (enrollees keep
access, as always).

Two things the switch never changes: the course still counts as unvetted in your review queue
(the notice is the point, not a workaround), and the **public API keeps withholding its lessons
until it is actually vetted**, because an external site republishing them cannot show your
notice. Once you mark the course vetted, the flag stops meaning anything.

## Who is waiting

Open a course you have not vetted (**/teach → the course**) and the banner at the top says how many
people asked to be told when it opens.

**The list itself lives at Admin → Interest & leads (\`/admin/leads\`).** That page opens on a demand
board: how many distinct people are waiting, counted **by course**, **by learning track**, **by
bundle**, and **by source**, highest first. That is the answer to "what should I vet next". Tap any
line to filter the list below it to exactly those people, or use the **Filter** form to combine a
course, a track, a bundle, and a source. Everything is in the address bar, so you can bookmark a
view, share it, or print it.

- A **track** filter picks up everyone waiting on **any** course in that series.
- A **bundle** filter picks up everyone waiting on **any** course that bundle contains.
- The **source** filter separates "waiting for a course" from an **/explore** pricing enquiry.
- **Download this list as CSV** exports whatever is currently filtered, one row per person, ready to
  paste into an email tool.

Each signup is also mirrored to the WitUS Inbox.

**Vetting a course does not email the people waiting for it.** Nothing is sent automatically, on
purpose: you decide what that message says and when it goes out. Filter to the course, export the
CSV, and send it yourself.

## Inviting someone to review a course before it opens

Open the course at **/teach → the course** and scroll to **"Invite someone to review this course"**.
Enter an email address and send. The invitee gets a link (and you get the same link on screen, so you
can send it yourself if you prefer). When they follow it and sign in **with that address**, they see
the real course instead of the "Coming soon" page.

A reviewer can read **every lesson of that one course**, and nothing else. In particular:

- An invitation that has **not been accepted** yet grants nothing at all.
- A reviewer of one course cannot see any other course, vetted or not.
- Reviewers are **read-only**. They cannot enroll, cannot earn a certificate, and **nothing they do is
  recorded**: no progress, no quiz scores, no recall grades. That is deliberate, so a reviewer
  clicking through a quiz to check its wording never moves the course's statistics or your dashboard
  averages. The pages say so plainly, so nobody thinks they are being graded.
- Once you mark the course **vetted**, the invitation stops mattering: the course is open to its
  normal audience, and the reviewer is an ordinary visitor again.

**Remove** next to a name revokes access, and it takes effect immediately. If someone loses their
link, invite the same address again, that mints a fresh link and replaces the old one.

**Asking a reviewer to sign off lessons.** Some courses mark lessons "Before release" because they
need a qualified person (a rigger, a veterinarian) before anyone learns from them. Under each
reviewer's name, add the **name and credential** they will be credited with. You set it, not them,
and until you do they can read but cannot record a verdict. See **Reviewer sign-off** for the rest.

## People who put their hand up

Inviting a reviewer is one direction. The other is people volunteering, and that panel sits just
above the invite box on the same page: **"People who put their hand up"**.

On the public "Coming soon" page of any course you have not vetted, a visitor can offer one of three
things: **to take the course** when it opens, **to test it** before it opens, or **to vet it as a
subject matter expert**. They give a name and an email address, and optionally a phone number and a
few lines about their background.

**The "Help review a course" page.** Every school has a public page at **/review**, linked from the footer,
that lists the school's own courses waiting for review and says what reviewing involves. Each course on it
links to that course's "Coming soon" page with the form already open and "vet it as a subject matter
expert" picked, so a volunteer's offer reaches this same panel; the page itself stores nothing. A course
held for a particular kind of reviewer (a licensed surveyor, a rigger) also says who is needed. A course
whose hold says not to vet it, such as an older edition waiting to be replaced, is left off. A school's
admin can turn the page and its footer link off under **Admin → Brand settings**.

**Nobody who fills that form in gets any access.** It records a request with your name on it, and
nothing happens until you decide:

- **Approve and invite** on a tester or an expert sends them exactly the read-only review invite
  described above, with all the same limits: one course, read-only, nothing recorded. They still have
  to open the link, so an approval they never act on grants nothing either.
- **Mark reviewed** on someone who only wants to take the course records that you saw it. It grants
  nothing, because there is nothing to grant: they are already on the notify-me list.
- **Decline** closes it. Re-submitting the form does not reopen a declined request.

**Changed your mind about someone you approved?** Deciding again does not take the grant back. Use
**Remove** on the reviewer list just below the panel, which is what actually revokes access, and it
applies on their next click.

Approving somebody never enrolls them. If you want a tester to go through the course as a real
learner, enroll them deliberately, and know that their quiz scores will then count in your
statistics, which is exactly why the review grant does not.

**Phone numbers and backgrounds are shown on that panel and nowhere else.** They are not on the
course page, not in the leads CSV, not in any email, and not in the WitUS Inbox mirror. The form
says so to the person filling it in, so please keep that promise: they are contact details you were
given in confidence, for this one course.

The Inbox does get a notification for every submission, saying who put their hand up, in which
capacity, on which course, and linking back to this panel. It does not carry the phone number or the
background.`,
  },
  {
    slug: "reviewer-sign-off",
    title: "Reviewer sign-off: lessons marked \"Before release\"",
    category: "Courses",
    keywords: [
      "before release",
      "reviewer",
      "qualified reviewer",
      "qr",
      "practitioner",
      "sign off",
      "signoff",
      "verdict",
      "correction",
      "credential",
      "hold",
      "release",
      "audit",
      "applied as written",
      "review packet",
      "pdf",
      "epub",
      "evidence",
      "sources",
      "bibliography",
    ],
    body: `# Reviewer sign-off

Some lessons should not reach a learner on the author's word alone: a rigging load, a hearing-safety
figure, an animal-health rule. Those lessons carry a box at the top that begins **"Before release"**
and says who must act: **a qualified reviewer**, **a practitioner** (or the platform owner's own
demonstration), or **a decision** the course author still has to make.

## If you were invited to review

1. Open your invitation link and sign in with the address it was sent to.
2. Go to **Review lessons** (\`/audit/review\`). It lists every marked lesson in the courses you were
   invited to, where each one stands, and how you will be credited.
3. Open a lesson, read it against its sources, and at the foot of the page choose one verdict:
   **Cleared**, **Cleared with a correction**, or **Not cleared**. Check that every source is a
   document a reader can open and none is an AI tool or a chat transcript ("according to ChatGPT",
   a chatbot in the Sources list): a fact whose only source is an AI is not cleared.
4. A correction is one short note (up to 1,000 characters) **attached to that lesson**. Nobody replies
   to it and nobody is notified; the author applies it. Recording a new verdict replaces your old one.
5. To read offline, press **Download the lessons for your review (PDF)** or **(EPUB)** under the
   course on Review lessons. The file holds only the lessons marked for review, each headed by what you
   are asked to check. You still record each verdict on the lesson's page.

If the verdict form is greyed out, the sentence above it says why: the course's own instructor cannot
review it, your name and credential are not added yet, you are signed in with an address that has no
invitation, the need is one only the platform owner records, or the need names a different reviewer
from the one your invitation is for.

You can record a verdict only after the person who invited you has added your **name and
credential**, because that is what the lesson will show: "Reviewed by {name}, {credential}, on
{date}", with a line saying a review checks the content and is not an endorsement.

**Any change to the lesson's text, even a typo fix, resets its verdict** and asks for a fresh review.
That is deliberate: your name never sits on wording you did not read.

## If you run the course

- On the course's page under **Teach**, add each reviewer's name and credential under **Invite someone
  to review this course**. The platform owner or the school's admin may also add an **evidence link**
  (a license lookup or a professional profile); only they see it, beside the reviewer's credit on the
  sign-off panel, and learners never do.
- The **Reviewer sign-off** panel on the same page lists every need, its state (awaiting, cleared,
  correction to apply, not cleared, changed since review), who cleared it, and any correction.
- **Apply a correction by editing the lesson.** The platform owner can then press **Applied as
  written** once, which keeps the reviewer's badge on the edited text and shows the date it was
  applied. Any later edit resets the verdict like any other.
- **Two different reviewers on one lesson** (a land surveyor and a Native reviewer, say) are signed off
  separately. A need that names a particular reviewer shows it after its kind, for example
  "Qualified reviewer (native reviewer)". Set **Reviews for** on that reviewer's invitation so they
  can record it; each reviewer then clears only their own needs, so one verdict never stands in for
  another's.
- A **decision** marker clears only when the marker is edited out of the course file.
- On **/teach**, a **QR 12/17** chip shows how many qualified-reviewer needs are cleared.
- A held course with no marked lessons says so on the panel: clear its hold by hand.

## Releasing the hold (platform owner)

When every qualified-reviewer and practitioner need is cleared and no decision is left, **Release the
review hold** appears on the sign-off panel. The server checks again before clearing anything, so a
released course never shows a learner a "Before release" box. Releasing does not vet the course: vetting is still its own
step (see **Vetting a course, and the "Coming soon" page**).

The platform owner or the school's admin releases a hold, never the course's own author. Only the
platform owner clears practitioner needs (with their own demonstration), and only an invited reviewer
clears a qualified-reviewer need.

## The course's sources

Every course has a **Sources** page beside its course page, listing every work its lessons cite and,
for each, the lessons that use it and where in the work (a page, a section, a locator). While a course
is held it is open only to its editors and invited reviewers; **releasing the course opens it to
learners**, with nothing else to switch on.

A course built since November 2026 also has a **sources packet**: the list its owner approved before
the first lesson was written, one entry per source with what it is used for and the provenance
checks it passed. Ask the platform owner for it if you want to see what the course rests on before
you read a lesson. What the checks are, and why no AI-text detector is among them, is in **Sources
approval before writing**.`,
  },
  {
    slug: "sources-approval-before-writing",
    title: "Sources approval before writing",
    category: "Courses",
    keywords: [
      "sources",
      "source list",
      "approve sources",
      "sources packet",
      "packet",
      "provenance",
      "ai generated",
      "ai detector",
      "detector",
      "citation",
      "bibliography",
      "before writing",
      "research",
      "evidence",
      "verify",
      "owner",
      "teacher approval",
    ],
    body: `# Sources approval before writing

A course here teaches from documents a reader can open, so the list of documents comes first.
**Before any lesson of a new course is written, the person who owns the course approves the list
of sources it will cite.** If a course is being built for you (by the platform team, a co-author
or an assistant), that person is you. If you are building a course for a school, it is the teacher
the course is for. Nothing is drafted on a source the owner has not seen.

## What you receive

A **sources packet**: one short document, sent as a PDF and an EPUB, with one entry per source:

- the full reference (title, author or publisher, date, link);
- what kind of document it is (a primary record, an official body, a peer-reviewed or edited
  publication, an archive or dataset, a book, a news report);
- what the course will use it for (which lessons, which claims);
- whether a learner will be able to open it (a hosted copy, a link, or a book to obtain);
- a one-line note on where it came from and the date it was opened;
- the checks it passed (the eight below), with a note wherever one needs explaining.

Answer each entry with **approve**, **request a change** (a better edition, a source you trust
more, a source you want left out) or **drop**. Changes come back to you before writing starts. If a
source turns up while the course is being written, it is added to the packet, marked as awaiting
your answer, and the course stays in draft until you have given it.

## How a source earns its place

Every source in a packet is held to the same eight checks. One that fails is marked unverified: it
is replaced, or the claim that needed it is cut.

1. **Kind.** A primary document, an official body, a peer-reviewed or edited publication, an
   archive or a dataset come first. A secondary account is fine when it says where it got the fact.
   An encyclopedia entry or a listicle is a pointer to follow, not a source.
2. **Author.** A named person or institution stands behind it.
3. **Date.** The page or record carries a publication, revision or record date.
4. **Stable link.** It opened on the date noted, at a link, DOI, handle or shelfmark that can be
   opened again. A page that could move is saved to the Wayback Machine first.
5. **Editorial process.** The publisher's about page or masthead was read: who runs it, whether
   anyone edits before publishing, how errors are corrected.
6. **Cross-checked.** Each fact the course leans on was confirmed in a second, independent source,
   named in the note.
7. **No content-farm signals.** No author, no date, generic stock images, every page the same
   length, no sources of its own, a domain registered recently: one is a flag, two or more fail
   the check.
8. **Not an AI.** Not a chatbot transcript or a chat link, not an AI-written summary, and not a
   page whose only source for the fact is an AI. An AI tool is never a source here. Finding a
   source with an AI search tool is fine, and is labeled (see **Sources found with AI, and why no AI is
   ever a source**).

## "How do you test whether a source is AI generated?"

Honestly: **no automated AI-text detector is used.** The largest independent test so far, of 12
public tools and the two systems universities buy (Turnitin and PlagiarismCheck), found the tools
"neither accurate nor reliable", biased toward calling text human-written, and worse still on
paraphrased or translated text (Weber-Wulff et al., 2023). Vanderbilt University switched
Turnitin's detector off on the same evidence: at the vendor's own claimed 1 percent false-positive
rate, about 750 of the 75,000 papers it had submitted in a year would have been wrongly flagged,
and detectors flag non-native English writers more often (Vanderbilt University, 2023). A
detector's score would tell you nothing you could stand behind, in either direction.

What is done instead is the provenance check above, which asks a better question: not "did a
machine write this?" but "who stands behind this, and can it be checked?" A page an AI wrote and
nobody checked fails the author, editorial and content-farm checks. So does a page a person wrote
carelessly, and the course is no worse off for not knowing which.

The tools behind the checks are ordinary ones: the source itself, read in full, never a search
snippet; Crossref for a DOI's real record and Unpaywall for a free copy; library catalogs and
official registers for books and law; the Wayback Machine for a page's history; a WHOIS lookup for
a domain's age; the publisher's own about and corrections pages; and a second independent source
for every fact that matters.

## Where this sits in the process

Brief approved, then sources approved, then writing, then the content guards, then review and
vetting (see **Vetting a course, and the "Coming soon" page** and **Reviewer sign-off**). A
reviewer can ask for the packet: it is the quickest way to see what a course rests on before
reading a lesson.

## References

Vanderbilt University. (2023, August 16). *Guidance on AI detection and why we're disabling
Turnitin's AI detector*. Brightspace.
https://www.vanderbilt.edu/brightspace/2023/08/16/guidance-on-ai-detection-and-why-were-disabling-turnitins-ai-detector/

Weber-Wulff, D., Anohina-Naumeca, A., Bjelobaba, S., Foltýnek, T., Guerrero-Dib, J., Popoola, O.,
Šigut, P., & Waddington, L. (2023). Testing of detection tools for AI-generated text.
*International Journal for Educational Integrity, 19*, Article 26.
https://doi.org/10.1007/s40979-023-00146-z`,
  },
  {
    slug: "sources-found-with-ai",
    title: "Sources found with AI, and why no AI is ever a source",
    category: "Courses",
    keywords: [
      "found with ai",
      "ai",
      "artificial intelligence",
      "chatgpt",
      "claude",
      "ai search",
      "ai sources",
      "no ai sources",
      "label",
      "sources",
      "bibliography",
      "citation",
      "how sources were found",
      "trust",
      "learner",
    ],
    body: `# Sources found with AI, and why no AI is ever a source

Two things are true of the courses here, and they are kept apart on purpose.

## 1. AI tools help find sources, and that is labeled

AI search tools are used to look for sources: to find the report, the court opinion, the archive
record or the book that a lesson needs. When a course records how each of its sources was found,
an entry first found that way carries the label **Found with AI** on the course's **Sources and
bibliography** page. Finding is where the AI's part ends: the source itself is then opened and
read, held to the checks in **Sources approval before writing**, and approved by the course's owner
before a lesson cites it.

Courses built before December 2026 did not record how each source was found. In those courses an
entry with no label may have been found with AI too, and the sources page says so rather than
letting a missing label read as "found by a person".

## 2. No AI tool is ever cited as a source

A fact in a lesson traces to a document, book, article, record or dataset that people wrote or
published. It never traces to a chatbot's answer, a chat link, an AI-written summary, or a page
written by AI (an AI-generated encyclopedia counts). This holds whether or not the source was found
with AI.

Two checks enforce it:

- **When the platform's own courses are built,** the build fails on any lesson that cites an AI
  tool, in the text or in its Sources block. A lesson may still name an AI tool when it is the subject (the AI courses do),
  and may quote a bad citation to show what not to do.
- **When you open a course's sources page,** the same check runs on the lessons as they stand at
  that moment, including lessons a teacher wrote in the app. If it passes, the page says "no AI tool
  is cited as a source in this course's lessons". If it finds a citation that breaks the rule, the
  page says the course is being corrected instead, and the course's editors see which lessons.

## For teachers writing a course

- Use AI to search if it helps, then open and read every source yourself. Cite the source, never
  the tool that found it.
- If you record how you found a source, add \`[Found with AI]\` at the end of its line in the
  lesson's \`## Sources\` block. The label shows on the sources page; it does not change the
  citation or its verification record.
- Never write "(ChatGPT, 2026)", "Source: Gemini", "according to Claude", or a chat link as a
  citation. If the only place a fact appears is an AI's answer, it is not a fact yet: find the
  document, or cut the claim.

See **Sources approval before writing** for the eight checks a source passes before a lesson cites it.`,
  },
  {
    slug: "tours-from-field-log",
    title: "Tours from the field: put a Field Log photo or video into a tour lesson",
    category: "Courses",
    keywords: [
      "tour",
      "virtual tour",
      "360",
      "360 photo",
      "panorama",
      "forthcoming",
      "field log",
      "capture",
      "photo",
      "video",
      "permission",
      "permission note",
      "consent",
      "people in frame",
      "attest",
      "credit",
      "edit credit",
      "check link",
      "use in a lesson",
      "drive",
    ],
    body: `# Tours from the field

Some lessons are **tour lessons**: a virtual tour of a place, written to work before the tour exists. Until
one is added, the lesson says its tour is forthcoming. If you filmed or photographed the place yourself and
logged it in **My Field Log**, you can put that capture into the lesson.

**Who can do this:** the platform owner, the course's own instructor, or the school's admin (on any course
of the school that is not owner-only). The capture has to be in a Field Log project you are on.

## Before you start: the permission note

Each stop (leg) in a Field Log project has a **permission note**: what permission covers filming there, in
your own words. "Public viewpoint, no permission needed" is a perfectly good note; so is "Site manager
agreed by email on October 2." Add it when you create the leg, in the leg's **Use in a lesson** panel, or in
your route import file. **A capture on a leg with no permission note cannot be used.** Do not put anyone's
phone number or email in it.

## 360 photos

When you log a photo, tick **This is a 360 photo** if it is a full 360 picture (the wide 2:1 image a 360
camera saves). For a photo you already logged, tick **360** beside it in the **Captures** list. A 360 photo
opens in the lesson as a view the learner can look around in: drag it, or click it and use the arrow keys,
with plus and minus to zoom. A **View as a flat image** link under it opens the file itself.

The 360 view needs a link to **the image file itself** (one ending in .jpg, for example). A Google Drive link
shows the photo flat, in Drive's own preview. If the site holding the file does not allow other sites to
read it, the lesson shows the photo flat and says so. Nothing is uploaded here either way.

## Adding the tour

1. Open the project in **My Field Log**, go to **Legs**, and open **Use in a lesson** on the stop.
2. Pick the **lesson**. If the stop's notes link to a lesson (a path like /yourname/your-course/lesson/its-slug),
   that one is picked for you. Only empty tour lessons you may fill are listed.
3. Pick the **capture**. Captures that cannot be used are grayed out with the reason. A 360 photo is marked
   **360**.
4. Check the **credit**, which shows under the tour as plain text, for example "Photo by Jordan Lee at
   Fort Benjamin Harrison, Lawrence, Indiana, October 2026." Edit it if someone else on the crew took it
   (up to 400 characters).
5. Confirm the people in the frame by ticking **No identifiable person appears in this capture, or each one
   has consent recorded on it.** Consent in the Field Log is logged for the subject you named; this covers
   anyone else who can be recognized, a passer-by or a child included. Without the tick, the tour is not
   added and you are told why.
6. Press **Confirm**. The tour is on the lesson straight away; nobody has to approve it.

## What can never be used

The server refuses, and tells you why, when:

- the subject **declined** (never published, whatever else is true);
- the capture **involves a minor** and the consent is anything but **written** (a parent or guardian's yes);
- it is not a **photo or video**;
- it has no **https** link to where the file lives (media is link only: nothing is uploaded here);
- the link **cannot be shown** in a lesson: link one file (a Google Drive file, a YouTube or Vimeo video, or
  an image or video file), not a folder, a channel, or an audio file;
- its stop has **no permission note**;
- the people in the frame were **not confirmed** (step 5).

## Checked again on every view

A tour is not approved once and forgotten. **Every time the lesson opens, the same rules run again** against
the capture as it stands. If a subject's consent is changed to declined, the permission note is removed, the
capture's link changes, or the capture is deleted, the tour comes off the lesson at once and the lesson goes
back to saying its tour is forthcoming.

While a tour is showing, the lesson's title drops "(360 tour, forthcoming)" and the opening paragraph that
says the tour is not here yet is hidden, because neither is true any more. The same cleaned title shows in
the course page, offline downloads and course search.

## Seeing, fixing and removing tours

**Teach, Tours** (/teach/tours, linked from the top of **Teach**) lists every tour lesson in your courses:
**Empty**, **Shown, from the field** (with its credit and the link's site), **Hidden** (with the reason), or
**Has its own tour link**. On each tour:

- **Check link** asks the link's site, once, whether it still answers, and shows the answer under the
  button. It names the site the link ended up on when that is a different one: open it to check that it is
  the file and not a sign-in page. Nothing is saved, and nothing is checked on a schedule.
- **Edit credit** fixes the credit in place (up to 400 characters). **Save** puts it on the lesson; **Cancel**
  leaves it as it was.
- **Attestation not recorded** marks a tour added before step 5 existed. It stays on the lesson. Open the
  capture, check who is in it, and press **Attest** to confirm the same sentence.
- **Remove tour** empties the slot again; the capture stays in your Field Log.

Learners cannot send you a tour to add. That would be a request list, which this app does not keep.`,
  },
  {
    slug: "field-log-contact-log",
    title: "Keep track of who you contacted: the contact log and follow-up dates in My Field Log",
    category: "Courses",
    keywords: [
      "field log",
      "contact log",
      "contact",
      "follow up",
      "follow-up",
      "due",
      "reminder",
      "outreach",
      "partner",
      "call",
      "email",
      "visit",
      "next step",
      "offline",
    ],
    body: `# The contact log and follow-up dates

Documenting a place usually starts with reaching the people there: an email, a call, a visit, another call.
Each stop (leg) in a **My Field Log** project has a **contact log** for that, so you can see when you last
reached someone, what you agreed, and when to try again.

## Log a contact

1. Open the project in **My Field Log** and go to **Legs**.
2. On the stop, press **Log a contact**.
3. Choose **How** (email, phone call, visit, video call, at an event, social media, or other) and **When**.
   The date can be today or earlier.
4. Write **What happened**. This is the only box you must fill in.
5. Add a **Next step** and a **Follow up on** date if there is one. **In 3 days**, **In a week** and **In 2
   weeks** fill in the date for you.
6. Press **Save contact**.

The stop then shows your last contact. Open **Contact log** to read every entry, newest first, or to delete one.

## Follow-ups

A follow-up that is due or late is highlighted on its stop. All of a project's open follow-ups are also listed
above the tabs: due ones first, later ones under **Coming up**. Press a stop's name there to go to it. On the
My Field Log page, a project's card says how many follow-ups are due.

- **Done** finishes a follow-up.
- **Move to** sets it a week from today.
- Logging another contact at the stop finishes its earlier follow-ups. To keep them open, untick **This
  finishes the open follow-up** before you save.

**The app does not send reminders.** Follow-ups show when you open My Field Log, so open it on the days you
do your calls.

## With no signal

An entry saved offline is kept on your device, marked "saved offline, not sent yet", and sent when you are back
online. Marking a follow-up done, moving it, and deleting an entry need a connection.

## Who can see it

Everyone on the project can read, add and delete entries. Peer reviewers do not see the contact log, even when
you ask for a review. Nothing you write here is sent to the person you contacted, and this is not a way to message
anyone: you make the contact by email, by phone or in person, then write down what happened.

**Leave out private phone numbers and home addresses.** A business's public number is fine.

**Export JSON** and **Print / PDF** both include the contact log, so check before you share either one.`,
  },
  {
    slug: "my-tasting-journal",
    title: "My Tasting Journal: keep your tasting notes on the grids the Taster courses teach",
    category: "Courses",
    keywords: [
      "tasting journal",
      "journal",
      "taster",
      "tasting notes",
      "tasting",
      "coffee",
      "chocolate",
      "wine",
      "cupping",
      "score",
      "liking",
      "21",
      "age",
      "print",
      "export",
      "json",
    ],
    body: `# My Tasting Journal

On a school that teaches tasting, such as Better Vice Club, a signed-in learner has **My Tasting Journal** in the
account menu, at **/journal**. One entry is one tasting.

## Start an entry

Pick a page: **Anything else**, **Coffee**, **Chocolate** or **Wine**. Each page is the grid its course teaches, in
the order the lesson teaches it, with the lesson's own words about what to notice at each step. Anything else uses
the seven-step grid from *How to Taste Anything*, for honey, apples, olive oil or anything a Taster course does not
cover.

Every entry opens with the same boxes (date, place, product, maker, origin, the price you paid, the course and
flight, a sample code) and closes with "Would I buy it again?", a notes box and an optional link to your own photo.
We keep the link, not the photo. Fill in what you noticed and leave the rest blank: a half-filled entry saves, and
you can come back to it.

## Description first, then the score

Each grid ends the way the courses teach: one sentence of description, and then, kept apart from it, a score from
1 to 9. Coffee's score is the impression of quality, with the cupping form's words at 1, 5 and 9. The others ask how
much you like it, which is a different question from how good it is.

## The wine pages are for readers 21 and older

The Wine page appears only after you confirm you are 21 or older on this school, the same confirmation a 21+ course
asks for. The confirmation is kept in your browser, so on a new browser, or after clearing cookies, you confirm again.
Until then any wine entries you wrote stay saved but hidden.

## Private to you

No page shows your entries to anyone but you: not other learners, not teachers. The journal is notes, not messages.

## Print or download

From the journal, **Print or save as PDF** lays every entry out for your browser's Print, then Save as PDF; an entry's
own page prints just that one. **Download as JSON** gives you every entry in a file you keep.

## For school admins

The journal is off on a new school. Turn it on in **Admin, Settings**, "My Tasting Journal", only where the Taster
courses live, since its pages are their grids.`,
  },
  {
    slug: "quick-recall",
    title: "Add Quick-recall self-test prompts",
    category: "Teaching",
    keywords: ["recall", "quiz", "self test", "reveal", "active recall", "practice"],
    body: `# Quick-recall prompts

In the lesson editor, add **Quick recall prompts**, question/answer pairs. In the lesson, learners
see click-to-reveal cards and self-grade **"I got it / Missed it"** before the quiz.

Inline **Check yourself** cards (a \`:::reveal question ||| answer\` line anywhere in a lesson body)
work the same way: after revealing the answer, a signed-in learner self-grades it too.

Their self-grades roll up into **Recall accuracy** on your course page, your signal for whether it's
sticking in the lesson versus only at quiz time. Learners see their own side of it on
**/dashboard → Check-yourself history**: what they missed, when, how often, and which items are due
for another try.`,
  },
  {
    slug: "ai-tools-embeddings-audit",
    title: "Keep your course's AI features current",
    category: "Teaching",
    keywords: ["embeddings", "index", "reindex", "re-index", "course chat", "chat with sources", "tutor", "cyoa", "crossroads", "audit reveals", "ai", "self-check"],
    body: `# Keep your course's AI features current

At the bottom of your course page (when you're the instructor) you'll find **Instructor tools**. Two
different indexes show there, and they do different jobs:

- **Course chat source index** is what the course chat answers from (every lesson's text and the course's
  sources, embedded with Mistral). Its line says **current**, or **needs indexing** when the course changed
  since it was last indexed. It is rebuilt automatically after course updates are merged, and the platform
  owner can run it on **Admin, Source chat index** (\`/admin/rag\`). Until a course is indexed, the chat
  stays hidden on its page, and until the platform owner turns the chat on for everyone else, only the owner
  sees it at all.
- **CYOA crossroads index** only appears when the course's navigation is **CYOA**. It picks the "where next"
  lessons the lesson player offers in CYOA mode, and nothing else: it does **not** feed the course chat.
  Publishing builds it automatically. If you later edit lessons on an already-published course, a badge
  shows **"N of M lessons new or changed since the last crossroads index"**; click **Re-index crossroads**
  to refresh it (only the new or changed lessons are embedded again). It uses **Mistral** embeddings, the
  same provider as the course chat, so it needs the deployment's Mistral key; when there is none, the tools
  say so and the button is off. A lesson that isn't embedded yet still offers **Continue** and **Unexpected
  path**, just no **Related** picks. On a linear course you can ignore it.
- **Switching several courses at once.** On **/teach**, tick the courses (or **Select all shown**), then
  **Navigation: Set CYOA** or **Set Linear**, and confirm. Courses you can't edit are skipped and listed.
  After a switch to CYOA, the result says how many courses still need crossroads embeddings; switching does
  not build them. Press **Re-index crossroads** on each course, or ask the platform owner to run the
  crossroads backfill, which embeds every CYOA course's missing lessons in one paced run.
- **Audit reveals** asks the AI whether each \`:::reveal\` self-check answer is actually supported by
  its lesson, and lists any that look off. It's an advisory suggestion, so always verify before you
  change a card, but it's a fast way to catch an answer that drifted after you rewrote a lesson.`,
  },
  {
    slug: "course-chat",
    title: "The course chat: questions, follow-ups and linked sources",
    category: "Teaching",
    keywords: ["chat", "course chat", "tutor", "ai tutor", "ask", "chat with the sources", "follow-up", "citations", "sentence coach"],
    body: `# The course chat

Every indexed course page has one **Chat with this course** panel. (Until November 2026 there were two,
"Ask the course tutor" and "Chat with the sources"; they gave the same answers, so they became one.)

- **Ask, then ask a follow-up.** The chat remembers the conversation, so "can you give an example of
  that?" works. **New conversation** starts over.
- **Answers come from the course's own sources.** Each answer cites numbered sources; open **Sources used**
  and click one to read it: a lesson opens at the passage, a source opens its page or the course's Sources
  page. Learners are only ever answered from published lessons.
- **Grounding** is strict by default (if the sources don't cover it, the chat says so) or mixed (sources
  first, labeled general knowledge when they fall short), set per course on **Admin, Course chat**.
- **Who can use it:** only the platform owner, until the owner turns on **Course chat for everyone else**
  on **Admin, Course chat** (off by default). After that, each course's setting there decides: only the
  owner (the default for a course with nothing saved), its editors and enrolled learners, or its editors
  and learners enrolled on a paid course. The brand's **AI tutor** switch in Brand settings turns it off
  for that school's learners.
- **Language courses** also show the **sentence coach** on exercise lessons: a learner writes a sentence and
  gets a verdict, a correction and the rule, from the same sources.

Nothing a learner asks is saved. The platform owner's own conversations are saved for them alone.`,
  },
  {
    slug: "live-sessions",
    title: "Run a live session",
    category: "Live",
    keywords: ["live", "stream", "broadcast", "rtmp", "embed", "webinar"],
    body: `# Live sessions

Schedule a live class from **Admin → Live**: paste your streaming service's **player embed URL**,
set visibility, and optionally attach it to a **course** (it then appears on that course page). Go
live / end / set the saved recording from the same screen. A dedicated **/live** page lists all
sessions for the school.`,
  },
  {
    slug: "cohorts",
    title: "Run a private class with Cohorts",
    category: "Live",
    keywords: ["cohort", "class", "roster", "invite", "home school", "homeschool", "students", "who's here", "presence", "adjust grade", "override", "regrade", "teacher", "co-teacher", "assign", "adult", "18"],
    body: `# Cohorts

**/cohorts** is where a school's teachers run private classes: the home-school use case (a parent
asks you to teach their child + classmates live).

**Who can create a class.** Teachers and admins of the school, who have confirmed they are **18 or
older**. The first time, **/cohorts** asks you to tick "I am 18 or older"; an account that belongs to
a student (a child profile, a kid login, or someone's linked student) can't. Not a teacher here? Ask
an admin to **make you a teacher** (Admin → Teachers), or to create one class and **add you as its
teacher**: it then appears on your /cohorts page and you run it exactly as its creator would.

1. **Create a class**, give it a name (e.g. "Tuesday homeschool group").
2. **Invite students by email** from the class's roster page. Each invite is a one-time link; if
   email delivery isn't configured yet, the link is shown right there to copy and send yourself.
3. Students open the link, sign in (magic link), and land on **/live** already enrolled.
4. The roster shows **● here** next to any student currently present on /live, so you can see who
   showed up in real time. Remove a student from the roster at any time.

**Teachers of a class.** The class page lists its **Teachers**: the people who run it and whom its
families can ask to talk. The class's creator or a school admin can **add a teacher by email** (they
must be a confirmed adult) or remove one; a class always keeps at least one. The creator can take
themselves off the list, for example an admin who set a class up for someone else, and still manage
the class.

You see the classes you created or teach; brand admins/owner can see any class on the school.

## Adjusting a grade (without rewriting it)

On the class report (**/cohorts/[id] → report**), every row has an **Adjust** control: adjust a
quiz score, or mark a course complete (display only, no certificate). A **reason is required**
and stays on record. Nothing is ever edited or deleted: your adjustment is a new entry on top,
the student's real attempt stays underneath, and every report (yours, the family view, the CSV)
shows the adjusted value **with a visible marker and your reason**. The student sees both values
on their own dashboard. A wrong adjustment is fixed by saving a newer one. Course statistics
keep measuring real attempts only.`,
  },
  {
    slug: "school-teachers",
    title: "Make someone a teacher of your school",
    category: "Live",
    keywords: ["teacher", "instructor", "role", "admin", "add teacher", "remove teacher", "homeschool", "adult", "18"],
    body: `# Teachers of your school

**Admin → Teachers** (\`/admin/teachers\`) lists everyone who teaches or administers this school, and
lets a school admin **make someone a teacher**.

A **teacher** of the school can create classes (under **/cohorts**) and write courses (under
**Teach**), on this school only. Making someone a teacher here never changes their role on any other
school.

1. Ask the person to **sign in to this school once**, so they have an account.
2. If the platform requires teachers to be adults (the default), they also tick **"I am 18 or older"**
   once; the Cohorts page offers it. An account that belongs to a student can't be made a teacher.
3. On Admin → Teachers, enter their account email and press **Make a teacher**.

**Remove teacher** takes the role away. Classes they already teach stay theirs; they just can't
create new classes or courses here. Admins are managed separately and can't be removed on this page.

**Everyone, not just teachers:** **Admin → Users** (\`/admin/users\`) lists every member of the school
(learners too) with name, username, email, role, when they joined and their last sign-in, with a search
box. That page is also where you hand a course to a teacher and decide teachers' course requests.

**Just one class?** You don't have to make someone a teacher of the whole school. Create the class
yourself, then on the class page **add them as its teacher**; they run that class and nothing else.`,
  },
  {
    slug: "parent-teacher-contact",
    title: "Contact a teacher or a parent (without messaging)",
    category: "Live",
    keywords: ["contact", "parent", "teacher", "guardian", "ping", "talk", "email", "phone", "reach", "school", "message", "reply", "close", "class rule", "block"],
    body: `# Contact a teacher or a parent

There are **no messages** in this app. Instead, a parent and their child's teacher can see how to
reach each other, or ask to be reached, and then talk by **email or phone**.

**Who.** Only adults already linked through a class: a student's parent (from **/family**) and that
student's teachers (from the class page under **/cohorts**). You confirm once that you are **18 or
older**. Students are never part of it.

**Your preferences** (the **Contact preferences** box on /family or /cohorts). For each side (the
teachers of your children, the parents of your students) choose one:

- **Show my contact details**: they see your account email, plus a phone and a "best time" note if you
  add them (both optional).
- **Ask me to get in touch** (the default): your details stay hidden, but they can ask you to contact
  them, and you see their details with the request.
- **Only through the school**: they can't ask you in the app and are pointed to the school instead.

**Teachers can set a rule for a whole class** from that class's page (**Parent contact for this
class**): for example, "parents in Tuesday Science may only contact me through the school".

On each person's card you can set a **different rule for that one person**, in any combination (for
example: parents may see your details, but one particular parent goes through the school, or a class
is closed to parents except one). **The most specific rule wins**: the one-person rule, then the
class rule, then your default.

**Asking to talk.** Press **Ask ... to get in touch** (or **Let ... know you'd like to talk**) on their
card. They see a count next to **Family** or **Cohorts** in the menu, and your request on your card,
with the student's name, a link to the student's work, and how to reach you. Once you have started
talking, press **We've started talking**. The person you asked can also **Close this request**
themselves, for example after calling you back; it then closes for both of you (you are not told who
closed it). If neither happens within **2 days**, we email them, and replying to that email reaches
you directly. If the request is still open, we remind them on **days 4, 8 and 16**, further apart each
time (checked once a day, so each email arrives within the following day). Ending the request, by
either of you, stops the reminders at once. A request ends on its own after **30 days**, and both
cards show the day it will end. You can ask the same person about the same student again a day later.

Changing your preferences never notifies anyone.`,
  },
  {
    slug: "family",
    title: "Give parents a read-only Family view",
    category: "Live",
    keywords: ["family", "parent", "guardian", "child", "progress", "grades", "attendance", "cohort", "specialization", "credential"],
    body: `# Family

**/family** gives a parent a read-only view of their own child's **course progress**, **grades**
(recall + quiz), **credentials**, and **live-class attendance**, nothing else, and never another
family's child.

1. From a cohort's roster (**/cohorts/[id]**), click **Invite a parent/guardian** next to a student
   and enter the parent's email. It's a one-time link; if email delivery isn't configured yet, the
   link is shown right there to copy and send yourself.
2. The parent opens the link at \`/family/accept/[token]\`, signs in (magic link), and is linked to
   that one child.
3. At **/family** they see that child's enrolled-course progress %, recall accuracy, quiz average,
   earned credentials, and which live-class days they attended. Under credentials it also lists any
   earned **specializations**: a named set of courses (for example a shared research core, a craft
   course, and a subject course) that only appears once the child has completed every course in it.
   A set that has a badge shows its emoji beside the name. It is a record on this site, not an
   external certification, and a parent never sees partial progress toward one, only earned
   specializations. See **Path certificates and set badges** for what the child receives.

A parent only ever sees children they've been explicitly linked to. Kids keep their own accounts
(this is not a shared/managed login), a future release may add managed sub-profiles for children
too young for their own account.`,
  },
  {
    slug: "path-certificates-and-set-badges",
    title: "Path certificates and set badges",
    category: "Teaching",
    keywords: [
      "path certificate", "badge", "specialization", "set of courses", "series", "credential", "certificate",
      "verify", "gamification", "fiber to fabric", "share", "email",
    ],
    body: `# Path certificates and set badges

A **set** is a named group of courses a learner can finish as one thing, for example the series
**From Fiber to Fabric** (Making String, Knot-Tying, Crocheting). Sets are listed on the learner's
**Dashboard** under **Credentials → Specializations**.

## What a learner gets for finishing every course of a set

1. **A path certificate.** A page of its own at \`/verify/path/[token]\` with the set's name, the
   learner's name, the date the last course was finished, and each course with a link to that
   course's own certificate. Anyone with the link can open it; it is not listed in the menu and
   search engines are asked not to index it.
2. **One email**, sent on the day the last course is finished, with the link. For a child's managed
   profile the email goes to the adult who is signed in, as course certificates do.
3. **A badge**, when the set has one. A badge is one emoji and a short name, like the seven progress
   badges. From Fiber to Fabric has 🧶.

A path certificate is a record on this site of courses completed here. It is not an external
certification or a license, and the page and the email both say so.

## Where learners hear about it

- On the **course page** of each course in a set that has a badge: one line saying that finishing
  all of the courses earns the badge and the certificate, with links to the other courses.
- On the **series page** (\`/series/[slug]\`) of a series with a course in such a set: the same line,
  naming and linking every course of the set.
- In the **course certificate email**, when the course they just finished is part of such a set and
  the set is not yet done: "1 of 3 courses toward the badge", and a link to the next course of the
  set they have not finished. The day they finish the last one, the path certificate email says it
  instead.
- On the **Dashboard**, once they have finished one course of the set: the set with "1 of 3 courses",
  a mark beside each finished course, and after the last one **Open your path certificate**.

## Your school's gamification setting decides what shows

**Admin → Settings → Gamification** has three levels.

| Setting | A set with a badge | A set without one |
|---|---|---|
| Off | Not shown anywhere, and no certificate is made | Shown, with its certificate |
| Light (the default) | Shown with its emoji on the Specializations row | Shown, with its certificate |
| Full | The same, and the emoji also joins the **Badges** row | Shown, with its certificate |

## What you cannot do yet

- **Make a set yourself.** Sets are defined in the app's code, so a new one is a request to the
  platform owner. A set needs at least three courses, all published and public on your school.
- **Take a certificate back.** There is no revoke button. A certificate is a record of the day it was
  earned: it still opens if a course in it is later unpublished or archived. It is deleted only with
  the learner's account. If one was awarded by mistake, tell the platform owner: it is corrected by
  hand, after the cause (for example a course marked finished in error) is fixed, or it would be
  awarded again.

A set never changes after someone has earned it. When a course joins a series, the larger set is a
new badge with its own certificate, and the earlier one stands.`,
  },
  {
    slug: "notes-and-annotations",
    title: "Notes, highlights, and class notes",
    category: "Live",
    keywords: ["notes", "annotation", "highlight", "share", "private", "teacher note", "class note", "export", "search notes"],
    body: `# Notes, highlights, and class notes

Every signed-in learner can take notes on a lesson, and a note is **private to its author unless
they explicitly share it**, one note at a time. There is deliberately no "share all my notes"
switch anywhere.

**For learners** (this is what your students see):

- The **My notes** panel at the bottom of every lesson holds their notes for that lesson.
- Selecting any text in the lesson offers **Add note**, which pins the note to that exact passage
  and highlights it. If the lesson text later changes, the note is kept and marked "the text this
  was attached to has changed", never deleted.
- **Share with teacher…** on a note shares that one note with a teacher (an owner of a class
  they belong to). They can unshare at any time, and the note says in words who can see it.
- **Search notes in this course** finds their own notes and highlights, plus any note a teacher
  sent them, across the whole course. Nobody else's notes are searchable, and the box says so.
  **Download my notes (.md)** exports their own with the quoted passages and lesson links.

**For teachers:**

- On any lesson, **Send a note to your class** attaches a note to that lesson for one of your
  classes, or only the students you pick ("individual" and "group" are just narrower audiences).
  It appears in those students' notes panel on that lesson. It is **not** an email or a
  notification, and it never leaves the lesson page.
- Notes students shared with you appear under **Shared with you by students** on the lesson they
  wrote them on. A student can withdraw a share at any time.
- The same search box finds them across the whole course, along with the notes you sent your
  classes, so you do not have to remember which lesson a student was writing on. Each result says
  whose note it is. A withdrawn share disappears from your search the moment it is withdrawn.

**For guardians:** the Family report (/family → report) shows notes a teacher sent their child.
A child's own notes stay private to the child unless the child shares them, and the report says
so.`,
  },
  {
    slug: "in-course-search",
    title: "Search inside a course",
    category: "Courses",
    keywords: ["search", "find", "lesson search", "image search", "captions", "alt text"],
    body: `# Search inside a course

Enrolled learners get a **Search this course** box on the course page, and so do you on your own
courses and anyone you have invited to review one. It finds where the course said something: lesson text, self-check questions and answers,
and image descriptions, the alt text, captions, and credits that every figure in this catalog is
required to carry.

Be precise with students about that last part: it searches the **text attached to** images, not
the pictures themselves, which is why the empty state says so in those words.`,
  },
  {
    slug: "learner-feedback-and-reports",
    title: "See learner feedback and problem reports",
    category: "Feedback",
    keywords: ["feedback", "correction", "comment", "question", "bug", "report", "triage", "inbox", "offline", "queued", "pending"],
    body: `# Learner feedback & problem reports

- **Curriculum feedback** (corrections / comments / questions learners leave on lessons) is at
  **/teach → Curriculum feedback**. Each teacher sees their own courses' feedback.
- **Problem reports** (the site-wide "🐞 Report a problem" button: bug / feedback / idea / other)
  are triaged at **Admin → Problem reports**.
- Both can be read from the command line without copy-paste: \`pnpm feedback:list\` and
  \`pnpm reports:list\`. Feedback on the owner's courses also mirrors to the WitUS Inbox.

## Both work offline

A learner reading a **saved-for-offline** lesson on a plane or a subway is exactly who spots the
typo, the wrong date, or the bug, so neither form needs a connection. With no network, the note is
**held on that device** ("Waiting to send"), and it posts itself the moment the connection is back,
from whatever page they happen to be on. Nothing is silently lost: a held note survives a reload and
a closed tab, is only cleared once the server has actually taken it, and if the server rejects it,
it stays on screen with the reason so the text can be copied out. A learner whose session expired
while offline is asked to sign in, their note is kept, not dropped.

So reports and feedback can arrive **later than they were written**. The timestamp is when the
server received it.`,
  },
  {
    slug: "sharing-and-cross-promotion",
    title: "Sharing, previews, and cross-promotion",
    category: "Growth",
    keywords: ["share", "social", "og", "preview", "cross promotion", "related tools", "links"],
    body: `# Sharing & cross-promotion

- Every school, course, and lesson page has a **Share** button (native share on mobile; Copy /
  X / LinkedIn / Facebook / Email otherwise). Shared links show a page-relevant preview image.
- **Related WitUS tools**, in Course settings, curate up to 3 sibling apps to show as a small
  labeled card on the course page (WitUS-branded sites only).
- **Link usage**, your course manager (**/teach** then the course) shows how often outbound links
  get clicked (counts only). It is not on the public course page.`,
  },
  {
    slug: "cross-course-links",
    title: "When your lesson names another course",
    category: "Growth",
    keywords: ["cross link", "related courses", "mention", "link", "another course", "approval"],
    body: `# When your lesson names another course

Write about another course by name and **nothing links automatically**. A tool finds the mention and
puts it in the school owner's review queue (\`/admin/cross-links\`); once they approve it, a short
**Related courses** list appears under that lesson, pointing at the other course.

## Why it works that way

Whether two courses should link is a judgment call. "The Match" is a course title and also an
ordinary English phrase, so an automatic link would sometimes send a learner somewhere the lesson
never meant. The reviewer sees the sentence your mention sits in and decides from that.

## What it means for you

- **Your lesson text is never edited.** The link is data attached to the lesson, so it can be added
  or withdrawn without touching a word you wrote.
- **Want the link now?** Just write it yourself as an ordinary markdown link. A mention that already
  links is not offered as a candidate.
- **A link only shows if this school hosts the other course**, published, with an instructor profile.
  If it does not, nothing renders. Learners never see a dead end.`,
  },
  {
    slug: "marketing-tools",
    title: "Marketing: promo codes, announcements, and demand",
    category: "Growth",
    keywords: ["marketing", "promo code", "discount", "announce", "campaign", "email", "leads", "demand", "shares"],
    body: `# Marketing tools (/admin/marketing)

One brand-admin page collects every marketing lever that exists today. Everything on it is
scoped to your school only.

## Signals
The top row shows your captured **leads** (with a link to Interest & leads), the courses with
the most people **waiting**, and how often the in-app **Share** buttons were used, by channel.

## Course announcements
See which published courses have not been announced yet, then open the **announcement
manager** to send a batch to the WitUS Outbox as social-post drafts (nothing publishes
automatically; you pick the profiles in the Outbox).

**Compose announcement** drafts a new-course email from the course's real title and
description: pick a course, edit the subject and message, then **copy** them or **open in
your email app**. Nothing sends from inside the app; you send it through your own email tool.
You can also save the draft as a campaign draft.

## Promo codes
Create brand-wide percentage discount codes (mirrored to a Stripe coupon when Stripe is
configured), list active codes, and remove them.

## Sales and promotions
Discounts that need **no code**. See the **Sales and promotions** help article.

## Email campaigns
Compose and save campaign drafts with a live audience count (leads or enrolled learners).
**Sending is intentionally disabled** until the audience, consent, and unsubscribe rules are
decided; until then, send a saved draft through your own email tool.`,
  },
  {
    slug: "sales-and-promotions",
    title: "Sales and promotions (no promo code needed)",
    category: "Growth",
    keywords: [
      "sale",
      "sales",
      "promotion",
      "discount",
      "price",
      "free course",
      "percent off",
      "bundle discount",
      "codeless",
      "strike through",
    ],
    body: `# Sales and promotions (/admin/marketing)

A **sale** is a price cut with **no code to type**. Everyone who opens the course or bundle
page sees the new price, with the old one struck through beside it. A **promo code** is the
other half: a code you give to one person or one list. Both work at the same time, and a code
still discounts a course that is already on sale.

## Starting a sale
In **Sales and promotions**, fill in:

- **Name**, what you would call it out loud ("Back to school"). Learners see it beside the price.
- **Applies to**, one course, one bundle, or everything in your school.
- **Discount**, percent off, dollars off, or **Free**.
- **Starts**, leave blank to start immediately.
- **Ends**, **leave blank to run indefinitely** and stop it yourself with **End now**.

## What learners see
The list price appears struck through in red, and the sale price beside it in green (or
**Free**). Screen readers announce it as "was $19, now $9", so nobody hears the old price as
the real one. Checkout charges the sale price, and a sale that reaches **Free** enrolls the
learner straight away with no card and no payment step.

## Rules worth knowing
- **A sale on one course beats a school-wide sale** on that course, even if the school-wide
  one is bigger. Your specific decision about that course wins.
- Otherwise, when two sales overlap, the **bigger discount** applies.
- A sale **never raises a price** and **never charges for an already-free course**.
- Sales do not apply to **subscription** pricing yet.
- Your **list price is never overwritten**. Ending a sale puts the original price straight
  back, because it was never changed in the first place.

## Ending one
**End now** stops it immediately and prices return to normal. The sale stays in the list,
marked ended, so you can still see what you offered and when.`,
  },
  {
    slug: "streaming-and-multistream",
    title: "Streaming: always-on stream + multistream to socials",
    category: "Live",
    keywords: ["stream", "rtmp", "obs", "viloud", "embed", "multistream", "linkedin", "youtube", "restream"],
    body: `# Streaming

Manage streaming under **/admin/live** (platform owner / brand admin).

## Always-on stream
Paste your provider's embed code (an iframe from Viloud, YouTube, and the like) or a direct https
player URL into **Always-on stream**, then Save. We keep only the player URL (never raw HTML) and
show it on your school's **Live** page whenever no scheduled session is live. If it rejects the
host, the message names it, add trusted hosts in \`src/lib/stream-embed.ts\`.

## Multistream to LinkedIn / YouTube / …
Add each destination's RTMP ingest URL + stream key under **Multistream targets**, then copy them
into OBS's multiple-output so one broadcast fans out to several socials. The app only stores the
config; OBS does the streaming. Stream keys are often single-use, so update them before a broadcast.`,
  },
  {
    slug: "quizzes-rotation-and-images",
    title: "Quizzes: rotating pools, shuffled options, and images",
    category: "Courses",
    keywords: ["quiz", "exam", "rotate", "random", "shuffle", "pool", "image", "alt", "accessibility", "integrity", "length", "balance"],
    body: `# Quizzes & exams

Quizzes are authored in \`quiz_content\` (via seeds today). Beyond the basics you can:

- **Rotate questions**, set \`questionsPerAttempt\` to serve a random subset of a larger pool, so a
  learner sees different questions on each retake. Omit it (or set it to the pool size) to show all.
- **Shuffled options**, every quiz reshuffles each question's option order on every attempt by
  default, so a retake never shows the right answer in the slot it sat in last time. Scoring is by
  identity, so rotation and shuffling never affect correctness. Opt a quiz out only with an explicit
  \`shuffleOptions: false\`, for the rare question whose options must keep a fixed order.
- **Add an image**, a question can carry \`imageUrl\` plus a REQUIRED \`imageAlt\` (screen-reader
  description); it renders above the prompt. Seeding fails if an image has no alt text.

## How your quizzes look to a visitor

Your course page carries a collapsed card under the standards block, **How this course's quizzes are
built**. It counts, from the quizzes themselves each time the page loads: how many quizzes reshuffle
their options, how many quizzes of 8 or more questions pass the length check (the right answer is as
often a long option as a short one, so it cannot be picked out by length), how many questions link
back to the lesson that teaches the answer (a \`sourceLessonSlug\` naming a published lesson in the
same course), and how many explain the answer. A course with no quiz shows nothing. The card also
appears on the Coming-soon page of a course still in review, as counts only.

To raise the numbers, give every question a \`sourceLessonSlug\` and an \`explanation\`, and edit
option text in place so the right answer is as often long as short across a quiz (never reorder
options or edit a prompt; the length guards in \`pnpm lint\` say which questions to fix). The platform
owner sees every course, worst first, at **/admin/quiz-integrity**.

## Quiz checks on your course page under Teach

Open your course under **Teach**. The **Quiz checks** section shows the same sentences the visitor's
card shows, then lists each quiz of 8 or more questions that does not pass the length check yet, each
linking to its lesson in the Lessons list. It reads the course as it is stored, so it checks every quiz
the course holds. Rewrite option text so the right answer is as often long as short; do not reorder
options or edit the question. A course with no quiz says "No quiz in this course yet.", and quizzes
under 8 questions are too short to measure.

When you schedule, publish, release or vet a course with a failing quiz, the warning that lists your
launch to-dos adds "N quizzes do not pass the length check yet." It is a warning, never a block: **Go
ahead** carries on exactly as you asked.`,
  },
  {
    slug: "images-and-quick-recall",
    title: "Lesson images (with alt text) and Quick recall",
    category: "Teaching",
    keywords: ["image", "alt", "accessibility", "screen reader", "recall", "retrieval", "previous lesson"],
    body: `# Images & Quick recall

## Images in lessons
In the lesson editor's toolbar, use **Image**. It asks for a short description (alt text) first,
this is required for screen-reader users, then uploads the image and inserts it. Images are
responsive and lazy-loaded.

## Quick recall
Add **Quick recall** prompts (question/answer pairs) to a lesson. They render at the START of the
lesson as click-to-reveal cards, so learners test themselves on the PREVIOUS lesson before the new
material. Self-grades ("I got it" / "Missed it") feed the **Recall accuracy** panel on your course
dashboard, so you can compare in-lesson recall against quiz results. Inline **Check yourself**
(\`:::reveal\`) cards self-grade the same way, and learners can review everything they missed on
**/dashboard → Check-yourself history**.`,
  },
  {
    slug: "recording-long-lessons",
    title: "Recording long lessons (auto-split parts)",
    category: "Recording",
    keywords: ["record", "audio", "long", "split", "parts", "upload", "cap", "size", "cloudinary"],
    body: `# Long recordings

The in-app recorder saves offline-first and uploads when you're online. If a take runs past the
upload size cap, it now **rolls into a new part automatically** instead of cutting off, a long
lecture becomes several ordered parts that upload in order and play back in sequence for the
learner (with Prev / Next). Nothing is lost if the tab closes mid-record; parts wait in the browser
and drain when you're back online.`,
  },
  {
    slug: "keeping-courses-current",
    title: "Keeping courses & content current (migrate + seed)",
    category: "Operator",
    keywords: ["seed", "seed status", "migrate", "migration", "deploy", "update", "content", "current", "runbook", "operating", "landed"],
    body: `# Keeping courses & content current

Full runbook: **OPERATING.md** in the repo. The essentials:

## The golden rule
Code alone doesn't change what learners see, courses render from the **database**. After a merge to
main, two GitHub workflows do it for you: **Migrate production database** applies new migrations,
then **Seed production courses** re-runs **seed:courses** and the WELL, Neuromatch, LangChain and
BVC Taster seeds, refreshes the course chat's source index for the courses whose files changed, and embeds any new or changed lesson of a CYOA course for
its crossroads (\`pnpm cyoa:index:prod --list\` shows what still needs it). Other seeds are still run by hand,
through one command:

\`\`\`
pnpm seed status --prod     # read-only: which courses differ from their files, and the command for each
pnpm seed <course> --prod   # run the seed that owns that course, then check that it landed
pnpm db:migrate:prod        # only if the automatic migration failed
\`\`\`

Every \`pnpm seed\` run ends by reading the database back and saying **Landed** or **Did not land**.
It will not seed production from a branch other than main.

## When a lesson was edited in the app
A seed never overwrites a lesson someone edited in the app since the last seed. It leaves it as it is
and the course's instructor (and the platform owner) see a warning on **Teach** on every visit. Open
the course's Teach page, compare the app's text with the course file's, and choose **Keep the app
edit** (the warning stays quiet until the course file changes again) or **Take the course file's
version**.

## Which seed owns what
You do not need to remember: \`pnpm seed <course> --prod\` finds the seed that owns a course, and
\`pnpm seed list <course>\` names it (a course on two schools can have two). \`pnpm seed list\` prints
every seed with its courses, says which ones the merge runs, and says which run only from a machine
that holds their files: Speedway's generated text, the Better Vice Club episode CSVs, the health
modules, the FAA files, the language glossaries and the private courses. The old \`pnpm seed:<name>:prod\` commands still work.

Every seed is idempotent (upserts by slug, skipping lessons edited in the app), so re-running is always safe.
No seed deletes a lesson: one cut from its course file is unpublished, so learners keep their progress on it. On a fresh database, run
**seed:tenants first**, then the content seeds.

## Editing without a seed
Lesson text, glossary, sources, and quick-recall prompts can be edited **in-app** on the
**Curriculum** tab at \`/teach/<courseId>\`, those save straight to the database, no seed needed.

## Learner reports
\`pnpm reports:list\` (or \`/admin/reports\`) shows what learners filed via "Report a problem".`,
  },
  {
    slug: "launch-to-do-list",
    title: "The launch to-do list, and the warning before a course goes live",
    category: "Courses",
    keywords: ["launch", "to-do", "todo", "checklist", "schedule", "scheduled", "publish", "release", "blog", "marketing", "follow-up"],
    body: `# The launch to-do list

Every course has a **Launch to-do list** on its page at \`/teach/<course>\`. It holds what has to happen
before and after the course goes live: record the welcome video, tell the department, publish the post
about it on your blog. Everyone who edits the course sees the same list: its teacher, the school's admin
and the platform owner.

## Adding an item
Under **Add to the list**, pick:
- **Task** or **Blog post**. A blog post asks for the **blog's name** (so nobody has to guess where it
  goes), and the post's or the blog's URL if you have it.
- **When** it falls due: **Before it goes live** (from the moment the course is scheduled), **Once it is
  live** (when learners can take it), or **Now**.

## The warning
Whenever someone signals that the course should go live, the open items appear as a warning first, so
the real launch date can be planned around them. That happens when you:
- save settings that **schedule** the course, make it **public** or **members**, **publish** it, or
  **release its hold**;
- press **Release the review hold**;
- (platform owner) **mark the course vetted**.

The warning never blocks you. **Go ahead** does exactly what you asked; **Not yet** goes back.

## Closing an item
**Mark done** asks what was done: a link to the live post, what changed, or why you are not doing it.
An item cannot be closed without that note, because "done" with nothing written down hides whether it
really happened. Items you added can also be removed.

## Items added by Claude
On the platform owner's own courses, some items are written in by Claude (for example the blog post
that announces a course, or a step to re-check once it is released). They show "added by Claude", and
only the platform owner closes them.

## What the platform owner sees
When a course is scheduled or made live with items still open, the platform owner sees it under
**Release follow-ups** in Admin, with a count on the Admin home page. It is a to-do list, not a
message: nobody is notified, and nothing is sent.`,
  },
  {
    slug: "change-course-instructor",
    title: "Change a course's instructor (assign a teacher)",
    category: "Operator",
    keywords: ["instructor", "owner", "byline", "reassign", "assign", "teacher", "can't edit", "cannot edit", "record", "save", "witus-health", "trade-faculty", "permission", "403", "users"],
    body: `# Change a course's instructor

Every course has one **instructor**: the teacher who edits, records and is bylined on it. That teacher can
be **any teacher or admin of the course's school**, or the platform owner. The owner and the teacher do not
have to be the same person (BAM, 2026-11-10): a school's admin hands a course to one of the school's
teachers, and the owner keeps every power on every school.

Only the instructor, the school's admins and the platform owner can edit, record or save a course. Some
courses were seeded under placeholder instructors (\`@witus-health\`, \`@trade-faculty\`, or a \`bam\` seed
id) that may not match the account you log in with, which is why they can feel read-only or "won't save".

## Assign a teacher (from the UI)
Two places, same rule, as an **owner or school admin**:

- **Admin → Users** (\`/admin/users\`) → **Assign a teacher to a course** → pick the teacher and the course
  → **Offer the course to this teacher**. The teacher list is the school's teachers and admins, named by
  name or email.
- Or open the course at \`/teach/<course>\` → **Course settings** → the **Instructor** dropdown → pick the
  person → **Save settings**.

**It is an offer the teacher accepts** (BAM, 2026-11-10). The teacher sees the course under **Courses
offered to you** on their Teach page, and gets an email. Nothing changes until they press **Accept and
teach it**; **Decline** leaves the course with its current teacher. Either way the admin who offered it is
emailed, and the answer (with the teacher's optional note) is listed under **Courses offered to teachers**
on Admin → Users. Offers expire after **14 days**; a new offer for the same course replaces the old one,
and an admin can **Withdraw** an offer before it is answered. Two cases take effect at once: picking
**yourself**, and the **platform owner's** pick in a course's settings.

- Once accepted, the course moves to that teacher's Teach page and its public URL changes to
  \`/their-username/…\`. You keep access as an admin; the previous instructor loses edit access.
- Only a **teacher or admin of this school** can be picked ("isn't a teacher of this school" means make
  them one on Admin → Teachers first). A teacher who has never signed in has no profile yet; ask them to
  sign in once.
- "That teacher already has a course at this URL" → two courses would share a slug; rename this
  course's slug first.
- Every change is logged (who, in what role, from whom to whom, and from which page).

## Seeds keep your assignment
A course that comes from a seed file used to go back to the owner on every re-seed. Since 2026-11-10 a
re-seed leaves the instructor alone when they are a teacher or admin of the school (or the owner); it
only replaces a stale seed account that has no role on the school, and logs that repair.

## Fix them all at once (bulk, owner only)
To make your account the instructor on **every** Learn.WitUS course, run the reassign script
(dry-run first, then \`--apply\`):

\`\`\`
pnpm reassign:instructor
pnpm reassign:instructor --apply
\`\`\`

See **user-task 42** in the repo for prod details.`,
  },
  {
    slug: "school-users-and-course-requests",
    title: "Your school's users, and teachers' course requests",
    category: "Operator",
    keywords: ["users", "members", "email", "username", "role", "last sign-in", "search", "course request", "approve", "decline", "admin"],
    body: `# Your school's users, and course requests

**Admin → Users** (\`/admin/users\`) is the school admin's list of everyone with a role at the school:
**name, username, email, role** (admin, teacher or learner), **when they joined** and their **last
sign-in**. Search by name, username or email. A school admin sees this school's members only.

Below the list:

- **Waiting for a first sign-in**: roles the platform owner granted to an address that has no account
  yet. The role lands the moment that address signs in.
- **Assign a teacher to a course**: pick a teacher (any teacher or admin of the school) and a course.
  This sends the teacher an **offer** they accept on Teach; the course changes teacher when they do.
  See "Change a course's instructor".
- **Courses offered to teachers**: the offers waiting for an answer (with **Withdraw**), and the last
  month's answers with the teacher's note.
- **Course requests**: teachers ask from their Teach page for a **new course** (title, what it covers,
  why, a brief link if they gave one) or to **teach an existing course** of the school (which course,
  who teaches it now, and why).
  - **Approve and create the draft** (a new course): a **private, unpublished** draft course is created
    with that teacher as its instructor. It appears under their **Your courses** on Teach; it goes public
    only through the usual Make public switch after vetting.
  - **Approve and hand them the course** (an existing course): the teacher becomes its instructor at
    once, with the same checks and log as any hand-over; the previous instructor loses edit access.
  - **Decline with note**: the teacher reads your note on Teach (at least 10 characters, so it says
    something they can act on). A note is optional on an approval.
  - A request is decided once. The teacher is emailed either way when the school's mail is set up; the
    school's admins are emailed when a request comes in.

To make someone a teacher in the first place, use **Admin → Teachers**.

## Edit a member's name, username or email
Each member's row has **Edit name, username or email**. Same checks as the person's own Account
settings (a username is 3 to 30 lowercase letters, numbers and single hyphens, not a reserved word, and
not already taken; an email is a full address no other account uses).

- An **email change you make takes effect at once**: the next sign-in link goes to the new address.
  Both the old and the new address get a short notice. The person can change it back from their own
  Account settings.
- A **username change moves that person's course links** (\`/username/course\`) and instructor page.
  Old links stop working.
- Every change is logged: what changed, from what to what, who made it and in what role.
- A school admin can edit learners and teachers **of this school only**. One account signs a person in
  to every school, so someone who also belongs to another school, another admin, and the platform owner
  can be edited only by the platform owner. Your own email changes from **Account settings**, which
  checks the new address first. A child's profile keeps its email and username.

## Asked to delete their account (platform owner)
When someone presses **Ask to delete my account** on their Account settings, the platform owner sees
them under **Asked to delete their account** on this page (from every school) and their member row is
marked. Deletion is done by hand; press **Mark handled** when it is done or settled with the person.`,
  },
  {
    slug: "account-settings",
    title: "Your account: name, username, email, sign out",
    category: "Basics",
    keywords: ["account", "settings", "email", "change email", "username", "display name", "name", "sign out", "delete account", "profile"],
    body: `# Your account settings

Open **Account → Account settings** in the header (\`/account\`). One account signs you in to every
school on this platform, so what you change here applies on all of them.

## Name and username
- **Display name** is how you are shown to teachers, classmates and, if you teach, learners.
- **Username** is 3 to 30 lowercase letters, numbers and single hyphens. If you teach, your course links
  (\`/your-username/course\`) and your instructor page use it, so changing it changes those links and old
  ones stop working. Some words are reserved because the site uses them (for example \`teach\` or
  \`admin\`).

## Change your email
1. Type the new address and press **Send a confirmation link**.
2. Open the email at the **new** address and press **Confirm** on the page it opens. The link works for
   60 minutes.
3. Your account moves to the new address; sign-in links go there from now on. The old address gets a
   short notice that it changed.

Nothing changes until you confirm. You can cancel a waiting change, or send a new link, from the same
page. If the link expired or was already used, ask for a new one. You can ask for a few changes an
hour; after that, wait an hour. A child's profile is managed by their parent, so its email and username
do not change here.

## Sign out
**Sign out** on this page (or in the Account menu) signs you out on this device only.

## Delete your account
Press **Ask to delete my account** and confirm. Deletion is done by the platform's owner, not
instantly, because an account can hold certificates, course work and family links on several schools.
You can withdraw the request until it is handled.`,
  },
  {
    slug: "request-a-course",
    title: "Request a course from your school",
    category: "Teaching",
    keywords: ["request", "propose", "new course", "existing course", "idea", "brief", "approve", "declined", "teacher", "offer", "offered", "accept"],
    body: `# Request a course

A teacher can propose a course and have the school approve it. On **Teach** (\`/teach\`), press
**Request a course** and choose what you are asking for.

**A new course**, then fill in:

1. **Title**.
2. **What it covers**, a sentence or two.
3. **Why this course**, a sentence or two.
4. An optional **link to a brief or outline** you already wrote.

**An existing course in this school**: pick it from the list (each shows who teaches it now) and say
why you want to teach it. If the school approves, you become its instructor.

Press **Send the request**. The school's admins are told, and your request shows under **Your course
requests** on Teach with its status:

- **Waiting for the school**: not decided yet.
- **Approved**: a private draft course was created with you as its instructor. Follow **Open the draft
  course** and start adding lessons. It stays private and unpublished until the school opens it. For an
  existing course, it now reads "you teach this course now" with **Open the course**.
- **Declined**: the school's note explains why. You can send a new request once you have addressed it.

School admins and the platform owner do not need to request: they create courses directly with the
**New course** form.

## Courses offered to you
When a school admin assigns you a course, it shows under **Courses offered to you** at the top of Teach
(and you get an email). Press **Accept and teach it** to become its instructor, or **Decline** to leave
it with its current teacher. You can add a short note either way; the admin is told your answer. An
offer lasts 14 days.`,
  },
  {
    slug: "api-keys-and-embedding",
    title: "Embed your courses in another app (API keys)",
    category: "Operator",
    keywords: ["api", "api key", "embed", "wanderlearn", "integration", "external", "bearer", "token", "iframe", "snippet", "widget", "wordpress"],
    body: `# Embed your courses in another app

If another app's backend wants to read your school's **published** courses (title, description,
category, and lesson list), for example to show them inside its own catalog UI, it can, using a
per-school **API key**. This does not require the other app's users to sign in to Learn.WitUS.

## Create a key
As an **owner or brand admin**, go to **/admin/api-keys** → **Create a key**, give it a name that
says who/what it's for (e.g. "WanderLearn embed"), and click **Create key**. The full key is shown
**once**, right after creation, copy it into the other app's server-side secret storage
immediately. After you leave the page, only a short prefix is shown for identification; the full
key can't be retrieved again.

## What a key can read
- \`GET /api/v1/courses\`, this school's published, public courses.
- \`GET /api/v1/courses/[id]\`, one of those courses plus its published lesson list.

A key only ever sees **your** school's published content, never drafts, never another school's.
Send it as \`Authorization: Bearer <key>\` on every request.

## Revoke a key
If a key is compromised or no longer needed, click **Revoke** next to it on **/admin/api-keys**.
Revoking is immediate and permanent (create a new key if you need to reconnect later).

## The lighter option: paste-anywhere embeds (no key at all)
For a visual embed with no backend integration, use an \`<iframe>\`. **Never put an API key in an
iframe snippet or any client-side HTML**: keys are server-side secrets, and these embeds don't
need one. They only ever show published, public content.

- **Course card (recommended, any site).** Open your course under **/teach** and click **Embed**
  to get a ready-made copy-paste snippet pointing at \`/embed/card/<courseId>\` on your school's
  own domain: a small branded card (title, description, price) linking back to your course page.
  Paste it into any website (WordPress, a co-op site, a blog). A course that isn't vetted yet
  shows its public "Coming soon" face; anything unpublished or non-public shows nothing. Clicks
  from the card back to your course are counted in that course's **Link usage** panel.
- **Course view (for partner apps).** \`/embed/course/<courseId>\` is a chromeless page listing
  the course's published lessons with a "Continue" link out to the full course, the visual
  companion to the API above.`,
  },
  {
    slug: "admin-home-and-brand-settings",
    title: "Your admin home and brand settings",
    category: "Operator",
    keywords: ["admin", "dashboard", "overview", "settings", "flags", "accent", "branding", "paths", "leads", "coming soon", "logo", "favicon", "wordmark", "social card", "theme color"],
    body: `# Your admin home and brand settings

## At a glance (/admin)

The admin landing opens with your school's headline numbers: learners, active enrollments,
courses published (with how many are still unvetted), completions, open problem reports, and
interest and leads. Each number links to the page where you act on it, so "3 open problem
reports" takes you straight to the triage list. The platform owner also sees new curriculum
feedback, media awaiting review, and upcoming live sessions. A tile with an open queue is
outlined in your accent color. The full tool list is right below, and the sidebar still reaches
everything.

## Brand settings (/admin/settings)

Brand admins can change the school themselves, no code change and no support ticket:

- **Name, tagline, accent colors**, with a live preview. Changes apply on the next page load.
- **Identity and images**: everything a school needs to look like itself, each with a preview,
  and each optional (leave a field empty to fall back to the platform default):
  - **Wordmark**: the text in the site header, when you want it different from the full name.
  - **Short name**: the label under the app icon when a learner installs your school as an app.
  - **Theme color**: tints the browser chrome and the installed-app splash screen.
  - **Logo URL**: a square image (512x512 or larger) used as the installed-app icon and in the
    structured data search engines read.
  - **Favicon URL**: the small browser-tab icon.
  - **Default social card URL**: the 1200x630 image shown when your home page is shared on
    social platforms. If you leave it empty, the platform generates a branded card for you.
  - Image fields take **https URLs only**; upload the file to your media host (for example
    Cloudinary) first, then paste the URL and check the preview that appears under the field.
  - The **Saved brand** card at the top of the page shows how the saved logo, wordmark,
    tagline, and accent render together right now.
- **Gamification dose**: off, light (streaks and mastery), or full (adds XP, levels, badges).
- **AI tutor**: turn the course chat and the sentence coach off for learners at this brand (instructors can
  still test them).
- **Age gate**: require an age check (18 and older) before entering the site. A single course can carry
  its own gate at 18 or 21 instead, from its course settings (see **Publish, drafts, private, and holds**).
- **Coming soon**: show a launch holding page instead of the catalog. While it is on, the
  "notify me" form collects signups even if the lead funnel toggle is off.
- **Commodity Map**: the interactive origins map at /explore (needs seeded map data).
- **Learning paths**: puts /paths in the menu; build the tracks at **Admin → Learning paths**.
- **Lead funnel**: accept "notify me" signups; the list lands at **Admin → Interest & leads**.

Every setting applies only to your school. Settings save through your own domain, so nothing
here can read or change another brand.`,
  },
];

export function helpArticleBySlug(slug: string): HelpArticle | undefined {
  return HELP_ARTICLES.find((a) => a.slug === slug);
}
