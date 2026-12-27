// The internal roadmap, committed so it renders in-app at /admin/roadmap (platform
// owner). Keep it current as work lands ,  see the CLAUDE.md docs-maintenance rule.
// Status keys: ✅ done · 🔧 in branch · 🟡 next · ⚪ backlog · ❓ needs decision.

export const ROADMAP = `# Learn.WitUS, Roadmap

## Platform
- ✅ **"Help review a course", a volunteer reviewer page on every school** (\`feat/review-page\`, no migration; plan
  107 section 2; live 2026-12-20, main d522bf29). BAM, 2026-12-17: "start the reviewer page". \`/review\` lists the school's own courses waiting for
  review, says what reviewing involves (one course, read-only, nothing recorded) and links each course to its Coming
  soon page with the offer form open and "vet it" picked, so offers land on the instructor's existing panel and the page
  stores nothing. Courses held for a particular reviewer say who is needed, in public wording rather than the hold's
  own text; an edition whose hold says not to vet it is left off. In both footers and the sitemap, with its own social
  card; a school's admin can turn it off under Brand settings. Tenant-scoped, with an isolation test.
- ✅ **The Taster's Journal ebook** (\`feat/tasters-journal-ebook\`, no migration; plan 107 section 4; on main 2026-12-20, d522bf29; BAM's read is task 479). BAM,
  2026-12-17: "start the ... tasting ebook". A fill-in journal at US half letter, ready to print as the branded book
  for live tastings: how to use it, the grid for each subject, a calibration log and two weeks of smell training from
  How to Taste Anything, a page for each Taster flight, and eight blank two-page entries each for Anything else, Coffee
  and Chocolate. Wine is a separate insert for readers 21 and older. Every box comes from one module that the in-app
  journal will also render, and a test pins each grid to the lesson it is copied from. Built by \`pnpm journal:build\`.
- ✅ **My Tasting Journal in the app** (\`feat/tasters-journal-app\`, migration 0091; plan 107 section 4; live on bettervice.club 2026-12-20, main d522bf29, migration run). BAM,
  2026-12-18: "build the in-app journal for every signed-in learner with Wine shown only to readers past the 21+ age."
  At /journal, from the account menu: one private entry per tasting on the same boxes as the book (Anything else,
  Coffee, Chocolate, and Wine only after the visitor confirms 21 on the school), with a print page for Save as PDF and
  a JSON export. On where a school turns it on (Better Vice Club by the migration). Private to each learner on each
  school, with an isolation test. Next: a Learner lesson in Using Learn.WitUS that teaches it.
- ✅ **Recording tastings, audio or video, for the owner only** (\`feat/owner-tasting-recordings\`, plan 108, migration
  0092; on main 2026-12-22, 751a2539; recording works from the 2026-12-25 deploy, 2a7b3435, the first with the new
  Cloudinary key). BAM, 2026-12-21: "I'd like to be able to document tastings (audio or video) only I, admin, should
  have that feature"; 2026-12-22: "yes to all six". A Recordings panel on the owner's own journal entries, reached from
  a Record this tasting link at the top of each entry, audio by default, any number of takes. Files are private
  Cloudinary files that play only through links the app signs; deleting a recording or its entry deletes the files.
- ✅ **A record of every vetting change, and Share for feedback** (\`feat/vetting-record-and-share-link\`, migration
  0093; live 2026-12-26, main 3f603417, migration run). BAM, 2026-12-25: record who vetted or unvetted a course, when and why ("yes"), and "share vetted courses with
  others to get more feedback. make that an option" (the private link, "yes"). Each change to a course's vetting keeps
  who, role, the stamp before and after and an optional reason; the course's Visibility box shows the latest. The
  migration also clears the three stamps left from 2026-08-18 ("mark unvetted, need to be rebuilt under new
  criteria"), each with a record. A course anyone can already read gets a Share for feedback link that points readers
  at the lesson feedback box; an unvetted course is pointed at review invites.
- ✅ **A contact log with follow-up dates in My Field Log** (\`feat/field-log-contact-log\`, migration 0090; live
  2026-12-15, main 3760e28b). BAM, 2026-12-15: "yes, build the contact log with follow-up dates." Each stop records how
  someone was reached, the day, what happened, a next step and a follow-up date. Open follow-ups show above the tabs and
  as a count on the project's card; logging another contact finishes the earlier ones unless unticked; entries written
  offline are queued and stored once. It is the crew's private record, not messaging: no recipient, no read state, hidden
  from peer reviewers, and a test pins the table's columns. Follow-on (\`feat/contact-log-docs-and-polish\`, no
  migration; live 2026-12-15, main aa42e13c): help article "Keep track of who you contacted", keyboard focus returns to
  the button after saving, and the gray text across My Field Log is readable in dark mode.
- ✅ **The contact log is taught in "Teach and run your course"** (\`feat/using-learn-contact-log-lesson\`, no migration;
  live 2026-12-15, main 79a67f51). BAM, 2026-12-15: "add the contact log lesson to Using Learn.WitUS". A lesson built from
  the help article joins Section 3, renamed "Your Field Log: contacts and tours", before the tour lesson; nine questions
  join the section quiz (pool 19) and three the final (pool 31). Its waiver in the series test is deleted. The merge's seed
  run added it, and \`pnpm seed status --prod\` read it back.
- ✅ **A minimum age per course, 18 or 21** (\`feat/per-course-age-gate\`, migration 0089; live 2026-12-14, main
  751ac316). BAM, 2026-12-14: "age gate
  to per course". The only gate said "18 or older" while the series page badged every gated course "21+", and one consent
  cookie let an 18-year-old into the Wine Taster. \`courses.age_gate_min_age\` now sets what the gate asks; the cookie
  keeps the highest age confirmed, so a 21 course asks again of someone who confirmed 18; the badge shows the real age;
  course settings carry a Minimum age choice. The Wine Taster gates at 21, the history episodes and the school-wide gate
  at 18.
- ✅ **A merge also seeds the BVC Tasters** (\`feat/ci-seeds-tasters\`, no migration; plans/106 question 4; live
  2026-12-14, main bfe4bae2, its runs green). BAM, 2026-12-14: "yes add the tasters too". The Taster seeder reads only tracked files, so the workflow runs it with the
  three below.
- ✅ **A merge also seeds WELL, Neuromatch and LangChain** (\`feat/ci-seeds-tracked-seeders\`, no migration; plans/106
  step 4; live 2026-12-14, main 92f0d4b1, its first run green). BAM, 2026-12-14: "yes build step 4". The "Seed production courses" workflow runs these three after
  \`seed:courses\`, since everything they read is in git, and re-indexes the courses they changed. A new import walker
  (\`scripts/lib/seed-inputs.ts\`) lets the catalog test prove that, and keeps the catalog's "needs files on this
  machine" note true for every seeder (it caught Languages reading \`content/language/\` without saying so).
- ✅ **One seed command, a read-only status check, and no seed deletes a lesson** (plans/106 steps 1 to 3; live
  2026-12-14, main 9fb16bb8, task 456). BAM, 2026-12-13: "how can we cleanup the seed commands and make it simpler?"
  \`pnpm seed list\` says which seed owns a course, \`pnpm seed status --prod\` compares every course file with production
  in a read-only transaction, \`pnpm seed <course> --prod\` runs the owning seed and reads back whether it landed (and
  refuses off main), and \`pnpm seed behind --prod\` runs every hand-run seed with a course behind. A lesson cut from
  its file is now unpublished instead of deleted, so progress survives. Its first run found five courses behind their
  files (seeded) and five orphaned lessons (unpublished, task 457).
- 🔧 **Sources found with AI are labeled, and each course says whether it cites AI** (\`feat/sources-found-with-ai\`, no
  migration). BAM, 2026-12-09: "label sources found using ai and communicate that no ai sources were used. make this
  clear to all users." A \`[Found with AI]\` tag on a lesson's Sources line shows as a **Found with AI** label on the
  course's sources page (the tag never changes the citation's registry key). The page opens with "How these sources were
  found" and ends with a line computed on load by the same matcher and reviewed allowlist as \`pnpm check:no-ai-sources\`
  (moved to \`src/lib\`): "no AI tool is cited" only when the course's published lessons pass, otherwise "this course is
  being corrected", with the lessons listed for its editors. The course page shows the one-line rule beside its sources
  link; new help article "Sources found with AI, and why no AI is ever a source". The matcher now keeps a Sources block
  open across blank lines. Speedway's two AI-encyclopedia citations (Episodes 3 and 5) are filed as research checks.
  Rule in CLAUDE.md, "Found-with-AI rule".
- 🔧 **Owner link to Stream.WitUS's library cards page** (\`feat/admin-link-stream-library-cards\`, no migration). BAM,
  2026-12-09: "research how to get more library cards in places free and easy when not living in the area and libraries
  with reciprocity offers and apps like libby for movies, music, and other media, put in stream wit us admin and put link
  to it in learn for me, to help find and track content for streamwitus". The research and the page live in stream-witus
  (its admin, \`/dashboard/admin/library-cards\`: 39 entries, Indiana first, each read on the institution's own page or
  marked REPORTED, with a per-entry Want it / Applied / Have it / Expired status for the owner). Learn's admin nav gains
  one owner-only item that opens it in a new tab, the first external item the nav has, so \`AdminNavItem.external\` is
  new and the sidebar and the landing grid render such an item as a plain link with an "opens in a new tab" label.
- ✅ **Course rebuild roadmap at /admin/rebuild** (\`feat/admin-rebuild-roadmap\`, migration 0088, task 451; live
  2026-12-09 in main 877570b7, migration applied by the workflow). BAM,
  2026-12-09: "is there a roadmap on rewriting courses to meet new rubric? if not create it and publish on Learn admin
  page". Owner-only page listing every rebuild wave in BAM's order of the same day ("make BVC 1-3 a higher priority and
  should be 1. Then Two Racetracks. Then Coop. Then the rest", then "add sommelier course to after BVC, add beer and
  other tasting courses to backlog, consider after Indy 500 2 race tracks"): 1 to 3 the BVC waves, 4 the Wine Taster
  (plan 53's sommelier course), 5 Two Racetracks, 6 How a Business Is Formed (with
  Cooperatives), 7 the rest of Wave 1, 8 state civics, with the Speedway pilot under way and the other tasting courses
  in a backlog wave to consider after Two Racetracks (BAM, 2026-12-10: "I was referencing the 2 Race Tracks
  curriculum"), both outside the order. Each row shows the course's stage (queued, packet sent, packet approved, brief approved, building,
  in review, shipped), what BAM does next, what Claude does next, and who waits on whom (BAM's ask: "a column for what
  I need to do and what you need to do and who depends on whom"), from the committed module
  \`src/lib/rebuild-roadmap.ts\`. Under every row, wave and series is a note field for BAM ("an editable field for
  each row for me to make comments and notes that I want to share with you and my future self"), saved in
  \`rebuild_roadmap_notes\` (migration 0088) through an owner-only API that accepts only the roadmap's own row keys;
  \`pnpm rebuild:notes\` prints them for a Claude session. Before the migration runs the page loads with the fields off.
  The program plan and packets stay in gitignored \`plans/\`. Tests keep every slug registered on the school named,
  the state civics count equal to the registry, every note key unique, and the order as BAM set it. In the admin nav
  as "Course rebuilds".
- 🔧 **Better Vice Club episodes keep their lessons on a re-seed, and come under lint** (\`feat/bvc-episodes-step2\`,
  no migration; production SQL and steps in task 445). Step 2 of the BVC rebuild handoff (plan 101 section 4b). Until
  now \`seed:bvc:real\` passed \`replaceLessons: true\`, which deleted every lesson of all 21 episodes on three schools
  on every run, so any fix (task 406's quiz edit) cut learner progress loose. It now upserts by slug, and stops before
  writing when a published lesson would be left over (\`--allow-retire\` unpublishes it; nothing is deleted). A tracked
  registration (\`scripts/lib/bvc-episodes.ts\`) gives each episode its title (no em dash, no "BVC:" prefix), a series
  code (BVC-01 to BVC-21 on Better Vice Club and Learn.WitUS, ORIGIN-01 to 07 on ElementaryMBA) and an insert-only hold
  reason naming its rebuild wave and any community review (E3); the three Tasters get the same hold. BAM, 2026-12-08:
  the CSV checks run "in pnpm lint on your machine only": \`check-bvc-episodes.ts\` checks the registration everywhere
  and, where \`content/bvc/\` exists, ratchets em dashes (0), AI-tell phrases (9) and failing seeded quiz banks (20)
  against a 2026-12-08 baseline. The course index now lists the episodes. Guarded by \`tests/bvc-episodes.test.ts\`.
- 🔧 **A shared Season 1 copy is never more open than the Better Vice Club original, and a white-label copy does
  not name the club** (\`fix/bvc-emba-coffee-close\`, no migration; production SQL in task 441). Found 2026-12-08:
  ElementaryMBA's copy of the coffee episode served all 17 lessons to anyone while the same episode was "Coming soon"
  on bettervice.club and learn.witus.online. The review gate was fine; the copy's own row carried a \`vetted_at\`
  stamped on 2026-11-10, hours after the teacher and admin test accounts were added to ElementaryMBA (who stamped
  it is not recorded), while the original was never vetted. \`seed:bvc:real\` now closes any copy whose original is unvetted (it only ever closes, never stamps or
  opens), and replaces "Better Vice Club" and "BVC" in a white-label copy's lesson text, quiz options and
  explanations with the collection's name ("Origin Stories"), leaving Sources sections, Reference lines,
  blockquotes, code, links and quiz prompts exactly as written and reporting any mention left there.
  \`scripts/lib/bvc-share.ts\`, guarded by \`tests/bvc-share.test.ts\`. Not built: an audit row for vetting (the
  visibility switch has one).
- ✅ **Path certificates, and a badge for finishing a set of courses** (\`feat/path-certificate\`, migration
  \`0087_path_certificates\`, applied by \`migrate-production.yml\`; live 2026-12-07: migration, backfill and the
  production deploy all green). BAM, 2026-10-06: knot-tying and the fiber courses
  should "link to each other and let students know about the connection", with "a badge for those that complete both
  paths"; his answers of 2026-12-06 chose the series as it stands, an emoji badge, the Specializations heading, a line
  on the course pages, and "public page and an email". A set in \`src/lib/specializations.ts\` may now carry a badge;
  the first is **From Fiber to Fabric** (Making String, Knot-Tying, Crocheting, 🧶). Finishing the last course of any
  set stores a **path certificate** (\`path_certificates\`) with a public, tenant-scoped page at
  **/verify/path/[token]** and sends one email. A badge-faced set follows the gamification setting (shown at "light"
  and "full", absent on "off"). Course pages of the set say what finishing earns. Past finishers get theirs from
  \`backfill-path-certificates.yml\`, with no email. Help: "Path certificates and set badges". Not built: a school
  admin making a set (sets are code), a drawn badge image, and a revoke button.
- ✅ **Path certificate follow-ups** (\`feat/path-certificate-follow-ups\`, no migration, live 2026-12-09 in \`main\` \`2622828f\`; BAM 2026-12-09, "build the
  recommendations for all four"). The **series page** now carries the same badge line as the course pages, and the
  **course certificate email** adds "1 of 3 courses toward the badge" with a link to the next unfinished course of
  the set (left out the day the set is finished, when the path certificate email says it). \`pnpm set:draft
  <series-slug>\` drafts a new set from a series' registered courses with what to check first; OPERATING.md §3e is
  the by-hand fix for a wrong certificate (fix the cause, keep the row, delete, with a rollback); and the release
  follow-up \`fleece-to-fabric-set\` registers a second, five-course set, **Fleece to Fabric** 🐑, once all five
  fiber courses are live. Still not built: a school admin making a set, a withdraw command (idea 2A, when the first
  real mistake appears).
- 🔧 **One "BVC Taster" track on the Better Vice Club home page** (\`fix/bvc-taster-track-label\`, no migration;
  production SQL in task 441). "Browse by track" showed "BVC Sommelier (3 courses)" and "BVC Taster (0 courses)": the
  2026-08-03 rename changed the seeder's category name, but a course's category is written on first insert only, so
  the three courses kept the old one and the seeder added an empty Taster row beside it. \`seed:sommelier\` now
  retires the old name the way an admin rename does (only courses filed under exactly "BVC Sommelier" move, then
  the old row is deleted, or renamed when no Taster row exists). \`scripts/lib/legacy-category.ts\`, guarded by
  \`tests/legacy-category.test.ts\`.
- ✅ **The chosen filter chip looks chosen** (\`fix/selected-category-pill\`, no migration; live 2026-12-06). BAM, 2026-12-05:
  "sorting classes should make category chosen obvious, its hard to see because the pill looks like all others after
  being chosen". On **/courses** the chosen category chip (and "All" and "Archived editions") differed from the rest
  by font weight alone. It is now filled, carries a check mark and keeps \`aria-current\`; the fill is neutral, not
  the tenant accent, so its contrast does not depend on a school's color. The status chips on the **/teach** catalog
  had the same fault and share the helper (\`src/lib/filter-chip.ts\`). Chips also get a 44px target on touch screens
  and a focus outline with its own color. Guarded by \`tests/filter-chip.test.ts\`.
- 🔧 **Help lines page for Better Vice Club** (\`feat/bvc-help-resources\`, no migration). BAM, 2026-12-08: "add a
  page and link from landing page(s) and courses to addiction help and hot lines for BVC pages, especially alcohol,
  drug related content", and "link to each organization's site". New **/support** on Better Vice Club and, by
  BAM's word of the same day ("add /support to Learn.WitUS too"), Learn.WitUS (404 elsewhere, ElementaryMBA
  included): in danger now (911 with the CDC's overdose steps, NIAAA's alcohol overdose signs, CDC on naloxone,
  Poison Help), talk to someone today (988, SAMHSA's National Helpline, Crisis Text Line, Veterans Crisis Line), find
  treatment (FindTreatment.gov, NIAAA's Navigator), peer support (A.A., NA, SMART Recovery), family and friends
  (Al-Anon, Alateen, Nar-Anon) and outside the United States (Canada's 9-8-8, Kids Help Phone, Shout, Text About It,
  IASP, Al-Anon worldwide). Every entry links to its organization's own page with the address in text, tel: and sms:
  links for each line (a text button prefills the keyword its organization's page names: HOME and, in Spanish, AYUDA
  to 741741, AYUDA to 988, CONNECT and, in French, PARLER to 686868, SHOUT and HELLO (Text About It, as its own buttons
  send), in the \`sms:741741?&body=HOME\` form Crisis Text Line's own buttons use, Shout's in Shout's own \`sms://\`
  form after BAM's phone check of 2026-12-09; 988, the Veterans Crisis Line, Canada's 9-8-8 and SAMHSA's ZIP-code line stay bare;
  \`fix/bvc-help-sms-keywords\`, \`fix/support-text-shout-text-about-it\`, \`fix/support-kids-help-phone-french\`),
  a "Checked 2026-12-08" line, and a source comment per value
  (\`src/lib/support-resources.ts\`). samhsa.gov, poisonhelp.hrsa.gov, 911.gov and fcc.gov refused automated reads
  that day, so those values come from USA.gov, America's Poison Centers, NIMH and CDC, text-to-911 is not claimed, and
  task 442 asks BAM to confirm them in a browser. Linked from the footer, the home page, a notice on every course and
  lesson page (the strong one above the content on Seasons 2 and 3, the wine Taster and kava, also on their Coming
  soon face), every episode page the Commodity Map's pins open (strong on Seasons 2 and 3 even before the episode
  has a course), the age gate and the safety page. On Learn.WitUS the notice shows only on its copies of the seven
  Season 1 episodes and their pins, by the same rules (kava strong, the other six standard); its home page, its
  other courses and its shared ecosystem footer carry nothing. Guarded by \`tests/support-resources.test.ts\`.
- 🔧 **Request an existing course; a school admin's assignment is an offer the teacher accepts**
  (\`feat/course-requests-existing-and-accept\`, migration \`0084_course_offers_and_existing_requests\`, applied by
  \`migrate-production.yml\`). BAM, 2026-11-10: "request a course should allow teacher to choose from list of
  existing courses also, and approve assigned courses". **Request a course** on /teach now offers "a new course" or
  "an existing course in this school" (a picker of the school's courses the teacher does not teach, never an
  owner-only one); approving an existing-course request hands the course over through the one assignment rule
  (logged as \`course-request\`) instead of creating a draft. Assigning a teacher from Admin → Users, or a brand_admin's
  pick in a course's settings, makes a **course offer** (\`course_offers\`): the instructor changes only when the
  teacher presses Accept under "Courses offered to you" on /teach (optional note); Decline leaves it and tells the
  admin; offers expire after 14 days (marked lazily), a new offer replaces the open one, an admin can withdraw. The
  owner's course-settings picker and assigning yourself stay immediate. Mailgun emails to the teacher on an offer and
  to the offering admin on the answer, best-effort.
- 🔧 **Account settings for everyone, admin edit of a member, role mailboxes for the faculty accounts**
  (\`feat/account-settings\`, migrations \`0082_account_settings\` and \`0083_awews_faculty_emails\`, applied by
  \`migrate-production.yml\`). BAM, 2026-11-10: "users should be able to manage their accounts", "change faculty email
  on ElementaryMBA", and role mailboxes on his domain for Learn.WitUS Faculty, WitUS Health Faculty, WitUS Languages
  and WitUS Trade Faculty. New **/account** on every school (header Account menu, /teach/profile): display name and
  username (format, reserved route words and uniqueness checked; logged), email change through a link mailed to the
  NEW address that opens a Confirm page (60 minutes, hashed token, rate-limited per instance and durably per hour, the
  old address gets a notice), sign out of this device, and "Ask to delete my account" (no self-service deletion
  exists; the owner sees requests on /admin/users and marks them handled). **/admin/users** gets an edit form per
  member: a school's admin may edit learners and teachers who belong to that school alone (never the owner, another
  admin, or a multi-school account, since an account is global); an admin's email change takes effect at once, both
  addresses get a notice, every change is in \`account_changes\`. Migration 0083 moves the five synthetic faculty
  accounts (by username, idempotent, skipping any address another account holds, logged) to the role mailboxes.
- 🔧 **School admins see their users, assign teachers to courses, and decide teachers' course requests; the owner
  and a course's teacher no longer have to be the same account** (\`feat/school-admin-roles\`, migration
  \`0081_course_requests\`, applied by \`migrate-production.yml\`). BAM, 2026-11-10, testing teacher@/admin@ on
  ElementaryMBA: "owner and teacher do not need to be same user, it currently is mandatory", "admin should be able to
  see list of users", "admin should be able to assign teachers to courses", "teachers should be able to submit or
  request courses". What forced the coupling: every seeder wrote the seeding account (the owner) back onto a course on
  each re-seed (\`seedAuthoredCourse\`), and \`seed:owner\` / \`reassign:instructor\` re-home everything to BAM; the
  app's own gates already admitted a school's teacher. Now a re-seed keeps an instructor who is a teacher or admin of
  the school (or an owner) and only repairs a stale seed account, logging the repair. New **/admin/users** (brand_admin
  and owner): every member of THIS school with name, username, email, role, joined, last sign-in, search, pending
  grants; **Assign a teacher to a course** (any teacher or admin of the school; the same rule as the course settings
  picker, now in \`src/lib/course-instructor.ts\`, every change logged in \`course_instructor_changes\`); the picker
  names teachers by name or email instead of a raw account id. **Request a course** on /teach for teachers who are
  not admins (\`course_requests\`); the admin approves (a private draft is created with the requester as instructor) or
  declines with a note; the teacher sees the status and note on /teach; Mailgun emails to the school's admins on a
  request and to the teacher on the decision, best-effort. Every boundary tested: learner, another school's teacher
  and another school's admin are refused; an owner-only course stays a 404 to a brand_admin.
- 🔧 **Error pages keep the header and footer** (\`fix/test-users-exports-error-pages\`, no migration). BAM,
  2026-11-04: "404 page should still have header/footer. all apps should include header/footer on 400/500 error
  pages." The 404 and 403 render above the school layout, so they now bring the school's own header (with Sign in)
  and footer themselves (\`ErrorChrome\`), neutral on an unknown host, before the age gate, or when the header's
  reads fail; a new \`(tenant)/error.tsx\` keeps errors on school pages inside the layout; the root and global
  error boundaries wear a neutral header with Sign in and a footer. One h1, home, catalog and catalog search on
  each; a @smoke test checks an unknown URL answers 404 with Sign in and the footer, and no sideways scroll at 320px.
- 🔧 **Test teacher and school-admin accounts on ElementaryMBA** (\`fix/test-users-exports-error-pages\`, migration
  \`0080_pending_role_grants\`). BAM, 2026-11-04/05: "there are no teacher or admin users", "add [them] to
  ElementaryMBA school". \`pnpm test-users:prod --instructor <email> --admin <email>\` gives the owner's own test
  addresses a role on ONE school (ElementaryMBA by default): at once when the address has an account, otherwise
  through a pending grant the sign-up hook claims on the first sign-in (magic link, or Sign in with WitUS). Refuses
  the platform owner, writes on no other school, \`--check\` reads back.
- 🔧 **Course chat is the owner's only until BAM turns it on; bulk "Set navigation" on /teach**
  (\`feat/chat-owner-default-and-bulk-cyoa\`, no migration). BAM, 2026-11-04: "chat should only be available for me
  until I turn it on for other users." A course with nothing saved now defaults to stage **owner** (the platform
  owner only; it was **paid** for a day after the merge below), and a platform-wide switch on \`/admin/source-chat\`,
  **Course chat for everyone else** (off by default; a NULL-tenant \`platform_settings\` row, the teacher-age rule's
  pattern), keeps every course owner-only while off, whatever its stage. On, each course's stage decides (owner;
  invited = + editors and enrolled learners; paid = + editors and enrolled on a paid course), and the brand's AI
  tutor switch still gates learners. Instructors and brand admins no longer get the chat by default. Also BAM,
  "can I convert multiple courses at once to CYOA?": the /teach catalog's bulk bar gains **Set navigation: CYOA /
  Linear** with a confirm step, through one route (\`POST /api/courses/bulk-navigation\`) that runs the
  single-course PATCH's edit check per course and answers per course. It does not embed the crossroads; the reply
  counts the CYOA courses whose lessons still need embeddings, and the owner gets the paced backfill command
  (Actions, Seed production courses, cyoa \`needing\`). A **CYOA** chip marks those courses in the list.
- 🔧 **CYOA crossroads embeddings move to Mistral** (\`feat/cyoa-mistral\`, built on \`feat/one-course-chat\`,
  migration \`0079_cyoa_mistral_embedding_v2\`, applied by \`migrate-production.yml\`; task 402). BAM, 2026-11-03:
  "move CYOA to Mistral". Production has no Gemini key, so the 768-dim Gemini \`lesson_embeddings\` could not be built
  or refreshed. Now every writer (publish auto-index, Re-index crossroads, \`pnpm cyoa:index\`, the seed workflow) embeds
  with \`mistral-embed\` into \`lesson_embeddings.embedding_v2\` (1024, hnsw) with a \`content_hash\`, and the
  crossroads read only that column, keeping the mandatory tenant filter; a lesson with no v2 vector gets no Related
  picks and is never offered as one. Staleness is hash-based ("N of M lessons new or changed"), so a reseed with no
  text change no longer marks every lesson stale. Backfill: Actions, Seed production courses, cyoa \`needing\`
  (OPERATING.md 3c). The legacy 768 column is dropped later (plans/99).
- 🔧 **One course chat: the tutor and "chat with the sources" combined** (\`feat/one-course-chat\`, migration
  \`0078_source_chat_history_conversation\`, applied by \`migrate-production.yml\` on the merge; task 400). BAM,
  2026-11-03: the two gave the same answer to the same prompt; one saved chats, the other felt like a conversation, one
  linked its sources. Now one **Chat with this course** panel and one route, \`POST /api/courses/[id]/chat\`: real
  follow-ups (earlier turns sent, a follow-up rewritten into a standalone question for retrieval, the conversation as
  context and never as a source), grounded on the Mistral source index with the reader filter on every turn, numbered
  citations that link to the passage, streamed. Kept from the tutor: streaming, an optional supervisor that picks the
  lenses per question, the brand's AI tutor switch, the sentence coach (\`mode: "evaluate"\`, now on the same index).
  Kept from source chat: stage, agents, grounding, provider and the rest from \`/admin/source-chat\` (now "Course
  chat"); the default stage for a course with nothing saved was **paid**, the tutor's old audience (owner since
  2026-11-04, see above). The owner's turns
  are saved with a conversation id and shown as whole threads. \`/source-chat\`, \`/tutor\` and \`/tutor/evaluate\`
  forward to it with Deprecation headers. Not carried over: the tutor's glossary block (the glossary is not in the
  source index). Instructor tools: the Gemini embeddings badge is now labeled the **CYOA crossroads index** and shows
  only in CYOA mode, with a separate line for the chat's source index (current / needs indexing, link to
  \`/admin/rag\` for the owner); the help article that said it powered chat-with-your-sources is corrected.
- 🔧 **"Sign out" leaves Learn only; "Sign out of WitUS everywhere" is its own control**
  (\`fix/sign-out-this-app-or-everywhere\`, no migration). BAM, 2026-10-29, witus task 128 option (b):
  since 2026-08-30 the plain Sign out also ended the WitUS session (and was relabeled "Sign out of
  WitUS"), while every other app kept its own session, which surprised him. Now **Sign out** ends only
  the Learn session and lands on \`/\`; the next "Sign in with WitUS" goes straight in. On a school the
  IdP has registered (\`tenantUsesWitusSso\`), the Account menu and the mobile drawer also offer **Sign
  out of WitUS everywhere**, with help text saying other WitUS apps stay signed in until you sign out of
  them; it ends the Learn session first, then the WitUS session at the IdP's endsession endpoint.
  White-label schools never see it. Both controls purge private offline copies first, as before. Pure
  helpers in \`src/lib/sign-out.ts\`; \`tests/global-sign-out.test.ts\` rewritten.
- 🔧 **Launch to-do list and release follow-ups** (\`feat/release-follow-ups\`, migration
  \`0069_release_followups\`; after merge run \`pnpm db:migrate:prod\`). BAM, 2026-10-15: warn about the blog
  post (naming the blog) and any follow-up work when a course is published, and give teachers the warning
  when they SCHEDULE it, so they can plan for the real date. Every course's \`/teach\` page carries a
  Launch to-do list for all its editors while it is not live: committed follow-ups Claude writes in
  \`src/lib/release-followups.ts\` (the four Tools That Think posts and their release re-checks seed it)
  plus items any editor adds (task or blog post with the blog's name; due now, before it goes live, or
  once live). Scheduling, opening the visibility, publishing, clearing the hold, releasing the review hold
  and vetting each show the open items as a warning first (never a gate). Owner-only
  \`/admin/follow-ups\` and an Admin-home tile list committed follow-ups by due state and courses being
  launched with open items; a blog post's feed listing is checked so a published post can be closed with
  its URL. Closing anything requires saying what was done. \`pnpm follow-ups:list\` reads it all back. No
  inbox: a chore on a course, no recipient, no notification.
- 🔧 **Source chat index on Mistral, with an admin page** (\`feat/rag-mistral-admin-page\`, migration
  \`0076_rag_mistral_embedding_v2\`). BAM 2026-11-02: the "chat with the sources" index embeds with Mistral's
  \`mistral-embed\` (1024 dimensions) instead of Gemini, whose free tier failed \`rag:index:prod\` with 429s; paced
  to 60 requests a minute and retried on 429. Questions are embedded with the same model. New owner page
  \`/admin/rag\` lists every course never indexed or changed since, with Run per course and Run all (one
  request per course, from the browser). The legacy 768-dim column stays until a cleanup migration (plan 99).
- 🔧 **Source chat citations link to where they can be read** (\`feat/source-chat-citation-links\`, no migration,
  no re-index). BAM 2026-11-02: each numbered source under a "chat with the sources" answer is a link. A lesson
  passage opens its lesson with a \`#:~:text=\` fragment, so a supporting browser scrolls to it and highlights it;
  a bibliography entry opens the source's URL, hosted copy or DOI in a new tab, else the course's Sources page; a
  public-domain text opens its URL. Resolved at answer time (\`src/lib/source-chat-links.ts\`): a lesson is found by
  title among the lessons this viewer may open, a shared title is settled by which body holds the passage, and
  anything unsure gets no link rather than a guess. Also closes a leak: drafts are indexed too, so a learner could be
  answered from an unpublished lesson's text; now a non-editor's retrieval over-fetches and drops every lesson chunk not
  provably from a published lesson before the prompt is built (\`readerMayUseChunk\`). Editors keep everything. Later:
  have the indexer skip unpublished lessons (task 399).
- 🔧 **Saved source chats, platform owner only** (\`feat/source-chat-history-owner\`, stacked on the citation-links
  branch; migration \`0077_source_chat_history\`, applied by \`migrate-production.yml\` on the merge). BAM 2026-11-02:
  "add for me only first, I'll consider it for other users later." Each question the owner asks is saved with its
  answer, linked citations, agents and grounding; nobody else's are stored. Saving never blocks or fails the answer
  (gives up after 3 s). The course page shows the owner's saved chats for that course; owner-only
  \`/admin/source-chat-history\` lists all of them with a course filter, Delete per chat and Delete all.
- 🔧 **Reviewer sign-off, version 2** (\`bundle/learn-pending-2026-11-01\`, migration
  \`0074_review_v2_seed_drift_rag_index\`, applied by \`migrate-production.yml\` on the merge). Plans/97 Part B,
  BAM's answers 2026-11-01. A greyed-out verdict form says why (\`verdictBlockReason\`: the course's own
  instructor, no credential yet, no grant, owner on a QR need, a decision), read with its fieldset. Reviewers
  download the lessons marked for review as a PDF or an EPUB (\`/api/courses/[id]/review-packet\`, the school's
  own branding) from \`/audit/review\` (Q1). The owner or the school's admin may add a credential evidence link
  per reviewer, seen only by them (Q2). Sound-craft's two decisions are answered (Q4: set sound taught here and,
  later, linked from Videography; \`consent-before-record\` teaches the Library of Congress release form). A
  guard test fails on a marker that parses to a decision without a brief question; the needs snapshot covers
  every course file. Every course gets a **Sources** page with each work's lessons and pinpoints, public once
  live, editors and reviewers only while held. **Seeds skip lessons edited in the app** and warn their author
  on \`/teach\` until acknowledged (Q5), which made \`seed:courses\` and the RAG index automatic after a merge
  (\`seed-production.yml\`; the indexer paces and retries 429s). Three
  product events (Q6), \`/audit/review\` loading, error and empty states, Run Your Course Section 4 (WAIVED line
  deleted). **Each reviewer signs off separately** (\`feat/review-verdict-per-reviewer\`, migration
  \`0075_review_verdict_per_reviewer\`): a marker may tag its reviewer (\`(QR) [native-reviewer]\`), verdicts are
  keyed per lesson, kind and reviewer key, and the inviter sets **Reviews for** on a grant, so a surveyor's
  verdict cannot clear a Native reviewer's need on the same lesson. That made Q3 safe: the three
  Native-reviewer markers are now tagged QR needs, and a test fails on any decision written like a reviewer
  need. Not done: \`pnpm test:db\` for the review suites needs seeded tenants on the test branch.
- ✅ **Reviewer sign-off** (\`feat/reviewer-signoff\`, migration \`0067_serious_karen_page\`; on \`main\` since
  2026-10-14, merge \`30948759\`, task 337 applied the migration). Plans/93 section 1. Version 2 is the entry
  above (plans/97). The "Before release" lines in
  the four marked courses (rigging, sound, light, raising animals for yarn: 81 lines in 71 lessons, 83
  needs) become \`lessons.review_needs\`, parsed by the seeder and drawn back on the lesson in a box that
  still begins "Before release". An accepted reviewer whose name and credential the inviter set records
  cleared, cleared with one correction, or not cleared; the verdict is pinned to a hash of the lesson's
  text, so any edit (a typo included) resets it on read. The owner clears practitioner needs only, applies
  a correction with "Applied as written"; the owner or the school's admin (BAM, 2026-10-14; never the
  course's own instructor) releases the hold once every QR and P need is cleared and no decision is left.
  New \`/audit/review\` for reviewers, a sign-off panel on \`/teach/<course>\`, and a QR chip on \`/teach\`.
  No inbox: a correction is one-way content on a lesson, never a message.
- 🔧 **Tours from the field, version 2** (\`bundle/tours-v2-2026-11-01\`, migration
  \`0073_tour_projection_and_attestation\`, applied by \`migrate-production.yml\` on the merge; then
  \`pnpm seed:courses:prod\` for the Run Your Course lesson). Plans/96 Part B, BAM's answers 2026-11-01. A photo
  marked **This is a 360 photo** (capture form, or **360** on the Captures list; new \`project_captures.projection\`)
  and linked as an image file opens in a look-around viewer on the lesson: arrow keys, plus and minus, drag,
  zoom buttons, an accessible name, a visible hint and **View as a flat image**; no library (one WebGL shader,
  loaded only on that lesson) and the flat image as fallback when WebGL or the host's CORS says no. Publishing
  now requires ticking "No identifiable person appears in this capture, or each one has consent recorded on
  it" (422 without it; \`lesson_tour_embeds.people_attested_at\`); tours published before it stay shown and are
  labelled on \`/teach/tours\` with an **Attest** button (Q2). A school's admin may publish into a course that
  is not owner-only (Q3). \`/teach/tours\` adds **Check link** (server fetch on demand, public https only, 3
  redirects, 5 seconds, nothing stored or logged), **Edit credit** in place (PATCH), and loading and error
  states. Offline downloads, in-course search and \`/api/v1\` (title only, Q4) no longer say "(360 tour,
  forthcoming)" for a filled slot. Four product events: \`lesson_tour_published\`, \`lesson_tour_removed\`,
  \`lesson_tour_credit_edited\`, \`tour_viewer_opened\` (Q5). Run Your Course gains Section 3 teaching
  \`tours-from-field-log\` (WAIVED line deleted). Open: \`tests/isolation/tour-embeds.db.test.ts\` (extended) has
  still not run against a database; Q6 content follow-ups are filed per slot once a slot is known to be filled.
- ✅ **Tours from the field** (\`feat/field-tours\`, migration \`0068_jittery_changeling\`; on \`main\` since
  2026-10-14, merge \`30948759\`, task 338 applied the migration). Plans/93 section 2. A photo or video
  logged on a Field Log leg fills an empty \`virtual_tour\` slot (the 13 site-history "Now" lessons) through
  **Use in a lesson** on the leg: the platform owner or the course's own instructor picks the slot (suggested
  from the leg's notes), a capture and a credit. New \`lesson_tour_embeds\` (the seeder rewrites
  \`lessons.content_url\` on every seed, so tours cannot live there) and \`project_legs.permission_note\` (form,
  PATCH and the import file). Refused on the server and re-checked on every lesson read: consent declined, a
  minor without written consent, not a photo or video, no https link, a link that cannot be embedded, no
  permission note on the leg; a changed link or deleted capture also hides it. Link only, never hosted; Drive
  file links embed via \`/preview\`. A live tour hides the "(360 tour, forthcoming)" suffix and the opening
  forthcoming paragraph on screen (course files untouched). New \`/teach/tours\` (empty, shown, hidden and why,
  Remove), linked from \`/teach\`. Not requested or queued: a learner proposing a tour is out of scope (no-inbox
  rule). Its follow-ups are version 2's list above.
- ✅ **Quiz integrity panel** (\`feat/quiz-integrity-panel\`, no migration; on \`main\` since 2026-10-14, merge
  \`08318540\`). Plans/93 section 3. Version 2 is specified in plans/98 (build order 3 of 3). The three
  length guards' constants and measures move into one pure \`src/lib/quiz-integrity.ts\` that
  \`check-longest-option\`, \`check-shortest-option\` and \`check-length-balance\` import (their output is
  byte-identical before and after; no GRANDFATHERED map touched). A collapsed "How this course's quizzes are
  built" card after the standards block on the course page and the Coming-soon face: shuffle, length
  balance (banks of 8+), questions linked to a lesson in the course, explanations; no quiz renders nothing.
  The Coming-soon face gets counts from \`ScopedDb.courseQuizIntegrity\`, where SQL returns option lengths,
  never question text. New owner-only \`/admin/quiz-integrity\`: every course worst first, with a
  school-wide pass share that doubles as the length-balance campaign's progress bar; it states that a
  database figure can differ slightly from lint.
  **Version 2** (plans/98 Part B, BAM's answers 2026-11-01; branches \`feat/quiz-checks-teach\`,
  \`feat/quiz-warning-item\`, \`feat/quiz-panel-analytics\`, \`chore/longest-option-ratchet\`,
  \`docs/quiz-panel-v2\`; no migration). \`/teach/<course>\` gains a **Quiz checks** section: the public
  panel's sentences plus the measured quizzes that fail the length check, each linked to its lesson in the
  Lessons list (\`ScopedDb.listFailingQuizBanks\`, the same lengths-only SQL, so any quiz in the database is
  checked, not only course files), with empty, small-bank and could-not-load states. Scheduling, publishing,
  releasing the hold, vetting and Make public now warn "N quizzes do not pass the length check yet." (Q1;
  never a gate; focus moves to the warning and back on Not yet). The panel stays visible to every visitor,
  collapsed (Q2), and opening it sends \`quiz_integrity_panel_opened\` {course_id, surface} once per page view
  (Q3). The empty longest-option GRANDFATHERED map is gone (Q4; lint totals unchanged). Open:
  \`tests/isolation/quiz-integrity.db.test.ts\` (extended with a cross-tenant failing-quiz case) still needs a
  test database seeded with BVC courses to run.
- 🔧 **Read the Statements, FIRM-01** (\`feat/course-firm-01-read-the-statements\`, no migration; after merge
  run \`pnpm seed:speedway:prod\` and \`pnpm seed:courses:prod\`). BAM approved the brief on 2026-10-25
  (\`cloud-briefs/firm-01/00-approved-brief.md\`; tier 2). Financial accounting learned from one real filing,
  Chipotle Mexican Grill's fiscal 2025 Form 10-K (filed 2026-02-04, accession 0001058090-26-000009), every
  figure dated to it and cited by Item and printed page. Four sections and a capstone, 14 lessons, 378
  questions (four section quizzes of 84, 92, 92 and 66, and a final of 44 serving 10): the equation and
  double entry, cash versus accrual through gift cards and the rewards roll-forward; the balance sheet,
  income statement and cash flow statement, and how they tie through the equity statement; finding the 10-K
  on EDGAR, the MD&A against the numbers, the note behind a number, the auditor's opinion; critical
  accounting estimates and the "no outstanding debt" versus 2.18 reading, and who has to file. The capstone
  answers five questions from the filing (Part B, on a 10-K the learner picks, ungraded). Not investment
  advice, said in three lessons. Seeded on ElementaryMBA (Business Core, the series home) and on
  Learn.WitUS (Money & Property) as the series preview, whose copy adds a closing lesson linking to
  ElementaryMBA's front page. Public and free, held for the qualified reviewer's sign-off on every lesson
  marked QR. Standards excused (BACKLOG). Five research checks filed (\`rts-*\`). Not yet: STAGED_COURSES
  (after seeding), the reviewer's sign-off, and BAM's confirmation of the ElementaryMBA link.
- 🔧 **The Slide Rule, TOOLS-02** (\`feat/course-the-slide-rule\`, no migration; after merge run
  \`pnpm seed:courses:prod\`). BAM approved the brief on 2026-10-14. Seven sections, 25 lessons, 599 questions
  (seven section quizzes and a final of 40 serving 10): why it works (logarithms made physical, a paper
  rule), the instrument (what to look for, reading the scales), C and D (multiplication, division and
  proportion, the decimal point by estimate, why three figures is honest), A, B and L (squares and roots,
  the L scale, powers by logarithms, CI and K), before the slide rule (Napier's rods, the 1614 table and
  Briggs, a printed log table, the human computers), from Gunter's line to the Moon (Oughtred and Delamain
  read side by side, Mannheim, Langley and Apollo, the HP-35), and charts and circles (nomograms, circular
  rules, the pilot's E6B, a capstone of Cullimore's printed problems). Every worked number comes from
  Pickworth (1920), Cullimore (1920), Lipka (1918), the 1964 federal handbook or the FAA's pilot handbook, or
  is plain arithmetic. Claims 8.EE.A.3, 8.EE.A.4,
  HSF-BF.B.5, HSN-Q.A.3 and MP5; four research checks filed. Public and free, held for BAM's demonstrations
  in the lessons marked P (3 to 7, 10 to 13, 15, 22 and 25). No ElementaryMBA copy: BAM's sharing rule of
  2026-10-23 gives that school only the seven business-formation courses (see the ElementaryMBA entry under
  Schools). Not yet: STAGED_COURSES (after seeding), and the E6B lesson in an aviation course.
- 🔧 **Map and Compass: Finding Your Way on Land, TOOLS-01** (\`feat/course-map-and-compass\`, no migration; after
  merge run \`pnpm seed:courses:prod\`). BAM approved the brief on 2026-10-14 and opened a new series, Tools That
  Think (analog tools that work without electricity). Survival, also Rivers & Expeditions; public and free.
  Eight sections, 36 lessons, 699 questions: the kit and where to practice near Indianapolis (four US Topo quads
  and each site's rules), reading a topographic map, latitude-longitude and the UTM grid, the compass (parts, what
  to look for when buying one, declination without a sign error), map and compass together, planning a route
  (night navigation and difficult terrain included), GPS and where it fails, and a capstone route. Built from the
  Army's 2001 FM 3-25.26 (public release; the restricted 2005 and 2013 editions are never used) and NWCG PMS 475,
  teaching where the two disagree. Standards: CCSS 4.MD.C.6, 4.MD.C.7, 5.G.A.2, 7.G.A.1, HSN-Q.A.3; Indiana
  5.CA.11, 7.GM.1 (partial where hand work is ungraded); NGSS 4-ESS2-2 not claimed. Eight lessons need a
  qualified reviewer and seventeen need BAM's demonstration; eight research checks filed. Held for both.
  Follow-ups: stage citations after seeding; DNR film agreement before P videos on DNR land.
- 🔧 **Renting Out Production Gear: the Owner-Operator's Business, CREW-06**
  (\`bundle/crew-06-gear-rental-2026-10-21\`, no migration; after merge run \`pnpm seed:courses:prod\`, then stage
  citations). Brief approved 2026-10-21. Eight sections, 30 lessons, 627 questions: the market (rental houses, a
  peer-to-peer platform, the owner-operator's kit fee, and why labor is never gear income), choosing what to own
  (demand, utilization in billed days, churn, what to keep renting), buying new or used with an asset record,
  pricing from published price lists (and why a percentage-of-replacement-value kit fee misleads), protection
  (a rental house's published terms, waivers that are not insurance, owned-equipment and liability cover,
  voluntary parting and the platform guarantee's limits), operations (prep, batteries, cleaning, check-in and
  retirement), the money (depreciation and listed property, section 179 and the de minimis safe harbor, a
  three-scenario break-even with labeled assumptions, where rental income is reported) and growing it. From
  the platform's help articles, rental price lists and policies read 2026-10-21, the Insurance Information
  Institute and IRMI, Sony's FX3 help guide, TSA, 49 CFR, and IRS Publications 946, 583 and 525. No lesson promises
  income; every rate is dated. Lessons on contracts, insurance and taxes are marked for a qualified reviewer (8)
  and one for a practitioner; two research checks filed. Public, held for a peer reviewer. Extra categories Trade
  Skills and Money & Property (the brief's "Business" category does not exist on the tenant).
- 🔧 **Light on Set, CREW-03** (\`feat/crew-courses\`, no migration). BAM approved the brief on 2026-10-08. Eight
  sections, 27 lessons, 661 questions: what light does, hard and soft light from first principles, shaping
  light with what is already in the room (and the hacks the course refuses), natural light, key, fill and
  back, color without a meter, the stage, studio and set, and the safety floor (hot lamps, cords, what the
  rules forbid). From federal manuals (TM 11-401-2, DI0370), Fuchs (1929), Luckiesh, NIST, CPSC and OSHA.
  Checked claim by claim (78 fixes) and question by question (56). Lessons needing a qualified reviewer
  (electrical, fire) or a practitioner are marked; seven research checks filed. Held for a named reviewer.
- 🔧 **Surveying and Reading a Land Description, TOOLS-03 and TOOLS-04** (\`feat/course-surveying\`, no
  migration; after merge run \`pnpm seed:courses:prod\`). BAM approved the surveying brief on 2026-10-14 and split
  it in two. **Surveying: How Land Gets Measured** (Science & Math, Tools That Think 03): five sections, 17
  lessons, 446 questions: what a survey is and what to look for in each tool, pacing and Gunter's chain,
  bearings, declination and local attraction (and why the Manual bans the needle compass), differential
  leveling and bench marks, and area from chains, coordinates and the planimeter. From the 2009 Manual, White's
  BLM history, Breed and Hosmer (1912) and Gillespie (1883). **Reading a Land Description: The Grid, the Deed
  and Indiana** (Civics, with Science & Math and Money & Property, Tools That Think 04): four sections, 13
  lessons, 360 questions: the 1785 Ordinance read as a primary source, townships and aliquot parts, why the
  original corners control, a 1775 Piankeshaw deed bounded in leagues, reading a deed, a description checklist,
  and Indiana's survey, roads, records and county surveyors. Public and free, each held: for a licensed land
  surveyor on the QR lessons, BAM's demonstrations (TOOLS-03) and filmed county surveyor visit (TOOLS-04), and
  a Native reviewer on TOOLS-04's treaty-cession lessons 3, 7 and 10. Standards: HSN-Q.A.3; Indiana USH.10.2
  and Grade 4 4.H.4 (partial). Five research checks filed. Sources linked, nothing uploaded yet; TOOLS-01 and
  TOOLS-02 are in other branches.
- 🔧 **Sound Craft, CREW-02** (\`feat/crew-courses\`, no migration). BAM approved the brief on 2026-10-08. Seven
  sections, 26 lessons, 583 questions: listening and the decibel, protecting your hearing (OSHA and NIOSH),
  field recording in nature (the Park Service protocol), recording in a theater and on a set, sounds made by
  hand (a 1913 Paris stage manual, a 1928 federal radio script, the Foley story as an open record),
  permission and rights, and sound as work. Checked claim by claim (88 fixes) and question by question
  (58). Lessons needing a qualified reviewer (hearing conservation, safety, rights) or a practitioner are
  marked; seven research checks filed. Held for a named reviewer.
- 🔧 **Rigging for Stage and Broadcast Crews, CREW-01** (\`feat/crew-courses\`, no migration). BAM approved the
  brief on 2026-10-08. Six sections, 20 lessons, 446 questions: who rigs on a show, working at height (the
  stage-edge exemption, thresholds, a harness not a seat), slings and hardware, forces, under the load, and
  the path to certification. Two workplace fatality cases are taught from the state FACE reports with links
  to the news coverage, victims unnamed. Checked claim by claim (72 fixes) and question by question (48).
  Lessons needing a qualified rigger's review or a practitioner are marked; seven research checks filed.
  Held for a named qualified reviewer. Sound Craft (CREW-02) and Light on Set (CREW-03) follow.
- 🔧 **Raising Animals for Yarn, LOOP-03** (\`feat/raising-animals-for-yarn\`, no migration). BAM's brief of
  2026-10-05, answered 2026-10-06: the first version covers sheep, alpaca and llama, and yak (goats, rabbits
  and silk later). Seven sections, 28 lessons, from a verified dossier (NASS, APHIS and 9 CFR 79, Indiana's
  BOAH rules, Purdue Extension, the USDA wool grades, the 1935 natural-dye bulletin, NRCS manure tables, the
  federal record of the 1930s Navajo livestock reduction) with a find-your-county-rule assignment. Checked
  claim by claim (90 fixes) and question by question (5). Lessons needing a qualified reviewer or a
  practitioner are marked at the top; nothing about the Woolly Yak Ranch is asserted until task 326. Held
  for a named husbandry reviewer; Manure and Compost becomes LOOP-00.
- 🔧 **Manure and Compost, the first Farm & Garden course** (\`feat/manure-and-compost-course\`, no
  migration; after merge run \`pnpm seed:courses:prod\`). BAM's brief of 2026-10-05, answered 2026-10-06.
  Six sections, 22 lessons, 373 quiz questions, built only from a verified dossier (NRCS manure tables and
  composting chapter, 7 CFR 205.203, 21 CFR 112, the 2005 NRCS dog-waste study, CDC, Purdue Extension and
  Indiana's 355 IAC 8, Carver's 1905 and 1936 bulletins, King, Darwin). Teaches the organic rule's 90/120
  days and FDA's "[Reserved]" interval side by side, Indiana-specific use with a find-your-extension-office
  exercise, and ends with the learner building a model of their own loop (an instructor-graded
  assignment). New **Farm & Garden** category; series **The Calorie Loop** (code LOOP once a second
  course ships). Mapped to NGSS 5-LS2-1, MS-LS2-3 and HS-LS2-3, all partial. Five hedges filed as research
  checks. Citations are staged after the prod seed (\`pnpm gen:citations:prod\`). Public, unvetted until a
  Master Gardener or extension educator reviews it.
- ✅ **NGSS checked state by state; four states corrected** (\`feat/manure-and-compost-course\`, no
  migration). A per-state check on 2026-10-06 found the shared NGSS file showing codes that Wyoming's 2023
  standards dropped (HS-ESS1-1, HS-ESS1-3, HS-ESS2-5, HS-ESS3-1), that Alaska rewords or lacks
  (HS-ESS1-1, HS-ESS1-3, HS-ESS2-2), that New York rewords (HS-ESS2-2) and that New Jersey rewords
  (HS-ESS3-1); Oregon was missing five dot-code aliases. \`SharedAdoption.exclude\` now removes a code for
  one state, with the reason published under "What we don't claim", and all 22 adoption notes list exactly
  which codes were compared on that date.
- 🔧 **Making String and Crocheting, the first two From Fiber to Fabric courses** (\`feat/fibre-courses\`, no
  migration; after merge run \`pnpm seed:courses:prod\` and register both media manifests). BAM's briefs of
  2026-10-05, answered 2026-10-06. Making String (FIBRE-00): six sections, 19 lessons, 458 questions, from
  Verrill, the Army's rigging and survival manuals, the 1913 USDA hemp report and two open-access
  archaeology papers; it teaches the Army's twist-and-ply method and says plainly that hand-made cord is
  never for holding a person. Crocheting (FIBRE-01): eight sections, 32 lessons, 630 questions, from
  Dillmont, Beeton, Riego, Gaugain, the 1918 Mary Frances book and Handbook, the Craft Yarn Council and
  Karp; it teaches the slip knot, the chain and five stitches, rounds, shaping, patterns, finishing, the
  documented history (folklore named as folklore) and four projects. Both were checked claim by claim
  (166 agents) and then question by question (190 agents); 22 public-domain or federal figures are
  hosted and placed. Knot-Tying links to both. Thirteen hedges are filed as research checks. Unvetted
  ("Coming soon") until BAM vets them; standards excused (practical skills).
- 🔧 **Course figures from Project Gutenberg and the Internet Archive** (\`feat/fibre-courses\`). The media
  uploader now reads a Gutenberg ebook's or an archive item's own rights statement (Public Domain Mark,
  CC0, not-in-copyright), records it verbatim for \`/admin/media\`, and refuses silence or an image from a
  different item. \`audit:course\` now counts only a figure's caption toward a section's words.
- ❓ **The shortest answer is usually the right one, across the catalog** (\`plans/bugs/2026-10-07-shortest-option-tell.md\`).
  In 392 quiz banks (73 courses) the correct option is strictly the shortest more than 60% of the time;
  the length guard only measures the longest direction. Three fixes proposed; BAM to choose.
- ✅ **Course index by category** (\`feat/course-category-index\`, no migration). BAM asked 2026-10-05 for
  course files organised by the categories the app lists them under, and on 2026-10-06 chose a
  generated index over moving the files. \`scripts/data/README.md\` lists every registered course by
  school and category (extra categories included), generated by \`pnpm gen:course-index\` and checked
  in \`pnpm lint\`. The seed registry now reads a loop-registered course's category from the loop's own
  call (73 courses, all 48 state civics among them, used to come back uncategorised) and its
  \`additionalCategories\`. Moving the files was rejected: it would have rewritten about 650 import lines
  and broken the eight exact-path \`.gitignore\` lines that keep copyrighted course text out of git.
- ✅ **Contact requests last 30 days, with reminders further apart each time**
  (\`feat/contact-ping-30-day-reminders\`, **migration 0066**, run \`pnpm db:migrate:prod\`). BAM,
  2026-10-06: "requests expire after 30 days, send reminders at growing intervals", and "the existing
  guardian relationship [is] consent enough" (so a teacher may ask a parent to get in touch without a
  separate opt-in, which is how it already behaved: a parent's default is "ask me to get in touch").
  The person asked is emailed on day 2, as before, then reminded on days 4, 8 and 16 while neither
  person has ended the request (\`PING_REMINDER_DAYS\` in \`src/lib/contact.ts\`); the request ends
  on its own on day 30 and both cards say when. Each email says which reminder it is and how to stop
  them. \`contact_pings.reminders_sent\` counts what the platform sent, never what anyone did, so it
  is not a "seen" signal under the no-inbox rule. Missed days (a failed run, downtime) count as sent,
  so a late run sends one email, never a burst. The migration ends pings already past their old 14-day
  life, so lengthening the life cannot bring old requests back.
- ✅ **Admins can make someone a teacher** (\`feat/admin-teachers\`, no migration). BAM asked 2026-09-20,
  once classes needed a teacher role to create: until now the instructor role could only be set by a
  seed script, so a homeschool parent had no in-app way to run their own classes. **Admin → Teachers**
  (\`/admin/teachers\`, brand admin or owner) lists the school's teachers and admins with their adult
  status, **makes someone a teacher** by account email (instructor on THIS school only), and **removes**
  the role (back to learner; classes they already teach stay theirs). Behind the same adult rule as
  assigning a class teacher; admins are not managed here. Pure rules in \`src/lib/school-teachers.ts\`.
- ✅ **Contact: the person asked can close a request, and teachers can set a rule for a whole class**
  (\`feat/contact-close-and-class-rules\`, **migration 0065**, run \`pnpm db:migrate:prod\`). BAM's
  follow-ups of 2026-09-20. **Close this request** on an incoming request ends it for both people and
  cancels the 48-hour email; who closed it is recorded (\`contact_pings.closed_by\`) and never shown to
  the asker, since a "seen" signal is exactly what the no-inbox rule bans. **Parent contact for this
  class** on a class page lets its teachers set how that class's parents may reach them
  (\`contact_cohort_overrides\`). Precedence, most specific first: the one-parent rule, then the class
  rule, then the default; the unit test walks every combination of the three layers in both directions.
  "First and last name" stays the single full-name field (\`users.name\`), as BAM confirmed.
- ✅ **Reset the demo account from the admin home** (\`feat/admin-demo-reset-button\`, no migration). BAM
  asked 2026-09-20. A platform-owner-only **Reset demo data now** button in a "Demo account" section
  on \`/admin\` runs the same \`resetDemoData\` as the nightly cron, on demand
  (\`POST /api/admin/demo-reset\`). Authorized by the owner's session, never by \`CRON_SECRET\`, so the
  secret never reaches a browser; a brand admin never sees it, because the demo lives on Acme
  whatever school you are on.
- ✅ **Parent/teacher contact, without messaging** (\`feat/contact-pings\`, **migration 0064**, run
  \`pnpm db:migrate:prod\`; needs \`CRON_SECRET\`, already set for the demo reset). BAM chose Option C
  on 2026-09-20, with his own fallback. **Standing preferences**: each adult sets, per school, how the
  other side may reach them (show my details / ask me to get in touch / only through the school),
  one default for parents and one for teachers, and **per-person overrides** in every combination
  (\`contact_settings\`, \`contact_overrides\`). **A ping shows in the app first**: a count on Family /
  Cohorts in the menu (a dot on the collapsed Account menu and the phone hamburger) and a card on
  \`/family\` or the class roster naming the student with a link to their work. **The asker marks
  "We've started talking"**; if not after 48 hours, a daily cron (\`/api/cron/contact-pings\`,
  15:00 UTC) sends the other person ONE email, **Reply-To the asker**, From the school (so DMARC
  holds), not mirrored to the WitUS Inbox. Pings go only to a class's assigned teachers, never to a
  course author or an admin. No student is ever a party (check constraints), the relationship is
  recomputed on every read (isolation test covers the staleness case), and a schema test fails if
  any contact table grows a message column: **the no-inbox rule** in CLAUDE.md. **Known limits:**
  daily cron means the email lands 48 to 72 hours after the ask (hourly needs Vercel Pro); the
  privacy page is still the per-tenant placeholder, so it does not yet describe this disclosure.
- ✅ **Classes are run by adult teachers, and a class can have several** (\`feat/cohort-teachers-adult-rule\`,
  **migration 0063**, run \`pnpm db:migrate:prod\`). Decided by BAM on 2026-09-20. **Only adult
  teachers or admins create classes now**: \`POST /api/cohorts\` requires an instructor or brand_admin
  role (or the platform owner) AND the adult rule, where it used to accept any signed-in user. **A
  class can have several teachers** (\`cohort_teachers\`): its creator or a school admin adds one by
  email from the class page, and the creator can step back from the list, so a homeschool parent
  without a teacher role gets a class by having an admin create it and assign them. Every "may run
  this class" check (roster, invites, class code, gradebook, grade adjustments, parent invites,
  teacher notes) now goes through one helper, \`src/lib/cohort-access.ts\`, instead of a dozen copies of
  "owner or admin". The migration makes every existing owner a teacher of their class, so nothing
  changes for classes that already exist. **"Adult" means** the person ticked "I am 18 or older"
  (\`user_profiles.adult_attested_at\`) AND nothing the platform recorded says otherwise: a managed
  child, a kid (avatar and PIN) login, or being someone's linked student each outrank the tick, and a
  check constraint refuses an attestation on a managed child outright. There is no ID check and the
  copy does not pretend there is. **The platform owner's switch** (\`/admin/teacher-age\`, default ON,
  typing TURN OFF to disable) and **per-person exceptions**, granted in four steps (find the person;
  tick three warnings, plus a fourth when the account shows a child's signals; write a reason and type
  their email back; review and grant), every step re-checked on the server and every exception kept
  after revocation. An exception lets someone teach; it never makes them reachable by parents.
- 🔧 **"Continue as ..." instead of asking a signed-in visitor to sign in again**
  (\`fix/decisions-01-02\`, no migration). Signing in on a WitUS-branded host sent you to the WitUS
  login page even when another tab already had you signed in to a WitUS app. BAM chose **option B**
  on 2026-08-30: the login form renders immediately as it always did, the question is asked in
  parallel, and the button becomes **Continue as ⟨name⟩** if an answer arrives. Deliberately not
  automatic, so the common case (nobody is signed in anywhere) pays no latency at all.
  **The tenant gate is unchanged and load-bearing.** The check runs only where the button already
  renders, \`isWitusBrandedHost(host) || tenant.flags.ecosystemSso\`, resolved on the server from the
  request host. A white-label school's browser is never even told the IdP's URL, because that single
  request would both reveal the ecosystem exists and tell it someone visited that school. The
  component repeats the gate as a hard precondition so a future caller who forgets the wrapper gets a
  dark button rather than a leak.
  **It asks over CORS rather than redirecting with \`prompt=none\`.** The IdP does support
  \`prompt=none\`, but that is a navigation: you leave the login page to ask, which is the automatic
  design that was rejected, and the only way to ask without leaving is a hidden iframe, which
  Safari's ITP already blocks. The probe carries the IdP's cookie as a third-party cookie, so it
  answers on Chrome/Edge and answers nothing under Safari ITP or Firefox Total Cookie Protection.
  **That is the designed degraded state, not a bug**: no answer means no change, and the visitor
  keeps the exact page they already had. The name it returns is display copy and never a credential;
  clicking still runs the real OIDC code flow.
  **Two fixes ride along.** A deep link now survives the ecosystem flow (the button hardcoded
  \`\${window.location.origin}/\`, so a learner sent here from a lesson landed on the catalog), and a
  sign-in the IdP declines returns quietly to the login form instead of Better Auth's raw error page,
  carrying the one-shot \`?sso=tried\` marker that, with a sessionStorage twin written **before** the
  redirect, is what stops the classic ask/decline/ask loop.
  **Still open, and needing BAM:** the IdP must allow this app's origins with credentials (a change
  in the witus.online repo, task 302), and **sign-out is the mirror problem and is not built**.
  \`authClient.signOut()\` ends only this app's session, so the IdP session survives and the next
  visit can offer "Continue as" again, which reads as a broken logout.
- 🔧 **A note can belong to the COURSE, not only to a lesson** (\`fix/decisions-01-02\`,
  **migration 0061**, run \`pnpm db:migrate:prod\`). Notes shipped attached to a lesson, and a
  learner has two kinds: "this paragraph is confusing", which belongs to a passage, and "come back
  to the worksheet in section 3", which belongs to the whole course and previously had to be
  parked on whichever lesson happened to be open. The course page now carries a **My notes on this
  course** panel for anyone who can already read the course (enrolled, instructor, invited
  auditor), gated exactly like the search box beside it and enforced again server-side.
  **No new table and no new visibility rule**: the same \`lesson_notes\` row with
  \`lesson_id IS NULL\`, so search, markdown export and tenant scoping are the code that already
  existed, and the isolation suite covers the new shape in both directions (invisible to another
  tenant, invisible to another user in the same tenant, and each panel excludes the other's notes).
  Private with no share control at all, and that is a **database fact**: a teacher note is content
  attached to a LESSON (the plans/59 guardrail against an inbox), so
  \`lesson_notes_teacher_lesson_chk\` refuses a teacher note with no lesson rather than trusting
  every future route to remember. Notes key off stable lesson/course UUIDs, never array positions,
  so a course re-seed leaves them where their author put them. The export's assembly moved into a
  pure \`src/lib/notes-export.ts\` and is unit tested.
- 🔧 **Cross-course links, approved before a learner sees them**
  (\`feat/cross-link-approvals\`, **migration 0060**, run \`pnpm db:migrate:prod\`). \`pnpm cross-links\`
  finds where one course talks about another and does not link to it; whether two courses SHOULD link
  is a judgment call, so the finding is now a candidate on a new owner board, **/admin/cross-links**,
  and nothing renders to a learner until BAM approves that exact mention. Approved links appear as a
  short **Related courses** list under the lesson; **the lesson body is never edited**, which is what
  makes a link revocable, per-school, and reviewable at all.
  **A rejected candidate is not an unreviewed one.** Two tables, following \`ebook_approvals\`:
  \`cross_link_approvals\` holds a row ONLY when approved, so absence is the default and the default is
  that nothing renders, and a rejection is its own row in \`cross_link_dismissals\`. The asymmetry is
  the argument: forgetting the dismissals table shows a decided candidate in the queue again (visible,
  safe), while forgetting a \`decision = 'approved'\` filter would publish a rejected link (invisible).
  A decision flips rather than stacking, and undoing deletes both rows.
  **Each card quotes the sentence the mention sits in**, checked against the live lesson on every
  render, because a decision made blind closes the item and nobody looks again.
  **Candidates come from the DATABASE** via \`pnpm gen:cross-links\` into a committed registry, the same
  choice \`pnpm gen:citations\` made: a source-file reader silently misses about a third of the library,
  which is survivable in a report and not in a review queue. **The registry ships empty until that
  command is run**, and the board says so. Isolation: a decision is per tenant, and every approved
  target is re-resolved through the scoped course lookup, so a course this school does not host,
  holds unpublished, or holds twice at one slug renders nothing at all.
- ✅ **Self-nominated course interest, and vetting by volunteers**
  (\`feat/course-interest-and-vetting\`, **migration 0059**, run \`pnpm db:migrate:prod\`). Invite-to-audit
  had one direction: the owner invites someone they trust. This is the other one. On an unvetted
  course's public "Coming soon" page, under the notify-me box, a visitor can put their hand up in one
  of three capacities: **take** the course when it opens, **test** it before it opens, or **vet** it
  as a **subject matter expert**, with an optional phone number and an optional few lines of
  background.
  **The load-bearing decision is that a self-nomination is a REQUEST, not access.** A
  \`course_interest_requests\` row lands \`pending\` and grants nothing at all. Only a human decision on
  the course's own \`/teach\` page turns a beta/expert request into the **existing**
  \`course_auditors\` grant, minted through the **existing** invite path, so there is no second grant
  mechanism to audit and the grant's own rules (one course, one tenant, read-only, and a pending
  invite still opening nothing) apply unchanged. If anyone on the internet could type "I am an
  expert" and be handed a grant that opens a closed course, the grant would be worth nothing.
  Approving an interested learner mints **nothing** (they asked to be told when it opens, not to read
  it early), and **no capacity ever auto-enrolls anybody**: a tester counted as a learner would
  corrupt exactly the statistics the quiz-integrity rule protects. One permission gate,
  \`src/lib/course-reviewers.ts\`, now guards inviting, revoking **and** approving, so widening one
  widens all three; the auditors suite asserts it at the definition instead of once per route.
  **Signed-out visitors may submit**, because a subject matter expert has no reason to hold an
  account on a school whose course they were asked to check. So the route is treated as hostile the
  way \`/api/course-notify\` already is: tenant from the request host, server-side Zod with hard
  length caps, a honeypot, a per-IP **and** a per-address sliding window, a unique key on
  (tenant, course, email) so a re-submit updates one row, and an acknowledgement identical whatever
  happened, so it cannot be used to probe whether an address has applied or been declined. A decided
  row is never reopened by re-submitting.
  **PII is owner-only and structurally contained.** Phone and background live in their own table
  rather than in \`leads.inquiries\` precisely because \`leads\` feeds the CSV export and the campaign
  audience; they are serialized in exactly one function, rendered on exactly one login-gated panel,
  and appear on no public page, no OG card, the sitemap, or any email. Every submission does notify
  the WitUS Inbox (\`learn-course-interest:<capacity>\`, so all three read apart at a glance), carrying
  who, which capacity, which course, \`phone_provided\`/\`credentials_provided\` booleans and a link
  back to the owner's panel, **never the values**; the row is written before the notification, so a
  failed or unconfigured webhook cannot lose a signup. The form says all of this in visible copy, and
  the isolation suite pins the sentences.
  **Phone is international**: no country assumed and none preselected, no parsing dependency added,
  and a deliberately loose normaliser that stores E.164 alongside exactly what was typed. The single
  rejection is a non-empty phone field with no digits in it, because a strict pattern here silently
  refuses real people. 32 new isolation tests.
- ✅ **Observability verification harness** (\`feat/verify-observability-harness\`; no migration, tooling
  only). \`pnpm verify:observability <url>\` asks one question about a DEPLOYED site: can it actually
  report its own errors, or is it dropping them silently? Four read-only checks, GET requests only,
  never sending a test event: (1) the exact configured DSN is present in the served HTML or one of
  that page's own JS chunks, the only direct evidence the browser SDK initialises at all; (2) every
  enforced CSP permits the ingest envelope endpoint, following the spec's \`connect-src\` then
  \`default-src\` fallback, because a policy like \`connect-src 'self' data:\` drops 100% of
  browser-side reports while the SERVER side keeps reporting and the dashboard looks healthy;
  (3) the ingest host resolves, which catches a mistyped region the other two cannot see since both
  derive from that same string; (4) \`/api/health\` returns 200 AND a payload that affirms health.
  **Three-valued on purpose:** pass, fail, or "could not determine", and only pass counts, so a 200
  serving HTML fails instead of reading as green. This rollout produced false-healthy signals three
  times, and a harness that reports green on something it could not look at is worse than none.
  **No DSN is hardcoded**; it is read from \`--dsn\`, \`--env-file\`, the environment or a \`.env*\`
  file and the source is printed on every run. The first live run justified that: this deployment's
  DSN points at **Better Stack's** Sentry-compatible ingest, not \`sentry.io\`, so a guessed vendor
  origin would have verified a fiction. Deliberately NOT in \`pnpm lint\` (network calls must never
  gate a commit). Judgment isolated as pure predicates in \`scripts/lib/observability-checks.ts\`,
  24 tests.
- 🔧 **Credit, and the Decisions Made About You** (\`content/money-01-credit\`, **Money & Property**,
  **MONEY-01**; NO migration, **re-run \`pnpm seed:courses\`**). The first course in a NEW series,
  \`personal-money\` ("Your Money, and Who Decides"), from the research file
  \`plans/future-courses/money-and-property/2026-08-27-15-personal-finance-track-research.md\`.
  **The fact that made this the build to do next is in the app's own standards data.** Nineteen of
  the fifty-one mapped jurisdictions carried a \`notClaimed\` entry whose stated reason was that this
  catalog teaches no personal finance, and \`notClaimed\` is published to teachers exactly as loudly
  as a claim. Texas's read "It also does no personal-finance instruction". So a Texas teacher
  searching this app for a personal-finance resource was told, in the app's own words, that it had
  none. This course is the first answer, and the standards work in the same branch is half of it.
  **It is not a course about how to build good credit.** The spine is: a credit decision is made
  about a record you did not write, by a party who must tell you why. What data feeds it, who is
  allowed to look, and what recourse exists. **It could not have been written by anyone else,**
  because the catalog already teaches the same mechanism twice from the other end and this course
  cross-links both BY NAME in the lessons: \`the-county-committee\` teaches a federal credit gate
  from the statute and its eligibility standard in its own words, and \`financing-without-access\`
  teaches the procedure for reading any exclusion (which door was closed, what pool replaced it, who
  bears the risk), which Section 2 runs on credit invisibility.
  **The centre of it is a piece of paper the learner can hold.** Regulation B requires an adverse
  action notice to state reasons that "must be specific and indicate the principal reason(s)", and it
  names two evasions as INSUFFICIENT: that the action rested on the creditor's internal standards, or
  that the applicant failed to reach a qualifying score. A score cutoff is not a reason, it is a
  restatement of the decision, and forbidding it is what forces the creditor back onto the file,
  which is an object the learner can check. Section 4 reads that letter field by field and then sets
  it beside the county committee's published statutory standard, where the shared property is that a
  gate which must state something can be argued with.
  **Every primary document was fetched and read on 28 August 2026:** FCRA 15 U.S.C. 1681a, 1681b,
  1681c, 1681g, 1681i, 1681j, 1681m and 1681s-2; ECOA 1691; Regulation B 12 CFR 1002.2 and 1002.9;
  Regulation V 12 CFR 1022.72 and 1022.136; TILA 15 U.S.C. 1601 and 1606. **Three refusals are dated
  IN the lessons rather than hedged in a comment:** no score model names or version numbers, no
  description of any agency's current footing in the present tense, and nothing about current
  medical-debt reporting practice beyond the statutory text. One finding worth the lesson it sits in:
  12 CFR 1022.136 requires the nationwide agencies to fund a "single, dedicated Web site" for free
  annual disclosures and **does not print its address**; the URL comes from the CFPB's own page,
  cited with both that page's last-reviewed date and the date this course read it.
  **No financial advice, said in PROSE in three separate lessons** (Section 1 lesson 1, Section 5
  lesson 3, and the capstone), because \`cert-disclaimer.ts\` does not generalise here: its sentence
  is about affiliation with a certifying body, and this course names none. No product, bank, card or
  service is recommended, no outcome is promised in points, and no summary table is published of
  anything that moves.
  6 sections, 18 teaching lessons, 6 section quizzes (66/66/58/71/62/69 serving 5) and a 50-question
  final serving 10, for **442 pooled questions**, 54 reveal cards, and **zero findings** from
  \`pnpm audit:course credit-decisions --spec\`; always-pick-longest scores 0% on every bank.
  **Standards: 18 codes across 9 jurisdictions, 3 full and 15 partial**, from nine new claims in
  \`claims.ts\`. Full: **Nevada SS.9-12.FL.6**, which names the credit report, its use by lenders,
  employers and insurers, and borrower access and rights, matching the course clause for clause;
  **Arizona HS.E1.3**; and **Texas §113.49(c)(9)(B) and (c)(9)(C)**. Partial elsewhere in TX, IL, LA,
  ND, NV, NY, WV and WY, each with a note naming its gap. **Every one of those nine \`notClaimed\`
  entries was REWRITTEN rather than deleted**, recording that a rejection was superseded and saying
  exactly which codes remain unclaimed and why. **Two corrections fell out of the fetch and matter
  beyond this course:** Illinois's rejection cited SS.EC.FL.1-6, which are the retired 2017 codes
  (the current edition renumbered the strand to SS.9-12.EC.FL, extended it to nine standards and
  rewrote every one), and West Virginia's cited a Personal Finance strand at SS.C.30-39 which under
  the rule effective 1 July 2025 no longer exists at all, SS.C.30-31 now being ECONOMICS. Both are
  filed as high-severity research checks because the REST of those two files still cites the older
  documents. Six checks in total in \`src/lib/research-checks.ts\`. Deliberately **not** in
  \`STAGED_COURSES\` yet: \`pnpm gen:citations\` reads the DATABASE, so staging happens after the
  course is seeded, matching The Match.
- 🔧 **Not a State** (\`content/territories-and-representation\`, **Civics**, standalone; NO
  migration, **re-run \`pnpm seed:courses\`**). BAM's ask: a course on the US territories and places
  like Puerto Rico that are not states and have no representation in Congress. **The organizing
  question is legal status, not a tour of five islands:** what IS a place under United States
  sovereignty that is not a state, and how did it get that status?
  **It opens on a provision The Match found and this course verified independently on
  uscode.house.gov:** 7 U.S.C. 361c(d)(4), headed "Exception for insular areas and the District of
  Columbia", halves the Hatch Act match for Puerto Rico, Guam, the Virgin Islands and DC and lets
  the Secretary waive even that. Read 7 U.S.C. 361a and the reason is plain: those four are exactly
  the members of the statute's own definition of "State" that are not states. The category is
  sitting in a farm bill, before anyone has to be persuaded of anything.
  **Deliberately NOT in the \`land-warrant\` series, argued on the merits in the seed comment.**
  WARRANT's spine is a FUNDING channel, and that mechanism does appear here once: SSI was written in
  1972 for "the 50 States and the District of Columbia", Puerto Rico was left on the pre-1972 AABD
  block grant, and by 2021 an AABD recipient there drew an average of **\$82 a month against \$574**
  for the average SSI recipient. Section 5 teaches exactly that and names The Match. But it is
  EVIDENCE, not the spine: this course's mechanism is JUDICIAL and about status, no smaller channel
  is built for the thing actually withheld (a non-voting delegate is a seat, not an underfunded
  program), and folding it in would make WARRANT mean "unequal federal treatment in general".
  **Every primary document was read directly.** Downes v. Bidwell (oranges from San Juan and a
  \$659.35 duty; Brown's "alien races" and "Anglo-Saxon principles"; White's incorporation theory and
  the "absolutely unfit to receive" reasoning under it; Harlan on the "occult meaning" of
  incorporation) and Balzac ("it is locality that is determinative ... not the status of the people
  who live in it"), both still good law. The Vaello Madero SLIP OPINION in full, for Kavanaugh's
  holding, Sotomayor's dissent and Gorsuch's concurrence ("a rotten foundation", "rest instead on
  racial stereotypes", the three 1899 Harvard Law Review authors named). The published Fitisemanu
  opinion from govinfo. The House Rules and Manual for Rule III cl. 3(a) and the Michel v. Anderson
  premise that the Delegates' vote is lawful BECAUSE the automatic revote renders it "merely
  symbolic". PROMESA at 48 U.S.C. 2121, 2141 and 2142(e)(3), where a budget the unelected Board
  writes is "deemed to be approved by the Governor and the Legislature". And the Census Bureau's own
  apportionment table.
  **The arithmetic is the course's own and takes five minutes to redo:** Puerto Rico's 3,285,874
  exceeded **21 states** in 2020, DC's 689,545 exceeded 2, and the five territories plus DC come to
  **4,313,440**, more than lived in Oregon. Then the figure that cuts against it: the Bureau's 2022
  post-enumeration survey found the island **overcounted by 5.7 percent**, about 174,000 people, so
  adjusted it exceeds nineteen states rather than twenty-one. Printed anyway.
  **Contested material taught as contested, with the holders of each position named.** AMERICAN SAMOA
  is the sharpest case and is not written as a denial-of-rights story: three American Samoans living
  in Utah sued for citizenship and won below, and the parties who appealed included **the American
  Samoa Government and the territory's own member of Congress**, who called it "citizenship by
  judicial fiat". The lesson states what is being protected concretely (matai, the upper house,
  more than 90 percent communal land, the 50 percent ancestry rule at Am. Samoa Code Ann. 37.0204),
  then puts the evidence BOTH ways: the 2007 status report at p. 64 finding anti-citizenship
  attitudes strong, the same report at p. 65 on Samoans elsewhere seeking citizenship, the 1930
  commission whose citizenship bill passed the Senate and died in the House, and H.R. 1208 of the
  116th Congress, in which the same delegate who intervened proposed easing naturalization AND a
  referendum on automatic citizenship. It adjudicates nothing. PUERTO RICAN STATUS is built on the
  CRS report BAM supplied (**R44721, updated 6 June 2024**, named in the lesson because that version
  predates the November 2024 vote), with every result carrying the thing that makes it argue: the
  2012 blank-ballot fight, the 2017 boycott and its **23 percent turnout** beside the 97.2 percent,
  the 2020 electorate that chose statehood and defeated its own pro-statehood legislature the same
  day, and 2024 from the Elections Commission's certified file at **58.6 percent of votes cast and
  49.1 percent of all ballots**, with neither called the answer.
  **A whole lesson refuses to conflate this with tribal sovereignty**, which
  \`tribal-nations-governance\` owns: a pre-existing sovereign retaining unceded powers is not a
  place asking to be brought inside the Constitution. The one honest comparison is a matter of
  record rather than analogy, and Gorsuch's concurrence supplies it by citing the study whose title
  names Indians, aliens and territories together as the origins of plenary power.
  **Tested and refused, seven of them, printed in a ledger lesson:** a United States Reports page for
  any of the three modern cases (docket number and decision date used instead), a count of American
  Samoan nationals, any averaging of what American Samoans want, calling the 2024 plebiscite
  decisive, the 1846 retrocession of the District's Virginia portion, a count of people the Insular
  Cases currently affect, and a third freely associated state that one CRS sentence appears to name
  in error. Three open questions filed in \`src/lib/research-checks.ts\`.
  6 sections, 18 teaching lessons, 6 section quizzes (80/74/78/77/79/86 serving 5) and a 50-question
  final serving 10, for **524 pooled questions**, 54 reveal cards, and **zero findings** from
  \`pnpm audit:course territories-and-representation --spec\`. Standards: three new claims
  (\`civics.territorial-status-doctrine\`, \`civics.territorial-representation\`,
  \`civics.citizenship-limited-and-expanded\`) mapped to **Michigan C6.1.2 (full) and C6.1.3
  (partial)**, whose verbatim text names the District, Guam, Puerto Rico, the Northern Marianas, the
  Virgin Islands and American Samoa. Both codes had been REJECTED in the July 2026 Michigan pass on
  the ground that no course taught this material; that rejection is now recorded as superseded rather
  than deleted. C6.1.3 stays partial because it also names tribal governments, which this course
  declines to teach. Deliberately **not** in \`STAGED_COURSES\` yet, matching The Match.
- 🔧 **The County Committee** (\`content/warrant-02-county-committee\`, **Civics**, **WARRANT-02**;
  NO migration, **re-run \`pnpm seed:courses\`**). The second course in the \`land-warrant\` series
  and the sibling of The Match, from the same research file, section 8, Course C. WARRANT-01 met the
  series mechanism as a FUNDING FORMULA. This is its second form: **a federal benefit delivered
  through a local gate**, the same federal government met as a LENDER rather than as a school.
  **It opens before any of it is about race, with a calendar.** A farmer spends in spring and is paid
  in autumn, so a loan that arrives late is a loan that was denied, and every mechanism after that is
  one that can spend time. Then the statutory test that changes what a refusal means: to borrow from
  USDA an applicant must be **unable to obtain sufficient credit elsewhere** (7 U.S.C. 1922 and
  1941), so the federal farm lender is by law the lender of last resort and a denial ends the search
  instead of redirecting it. Then the confusion that trips up careful people: **two committee systems
  sat in every county with almost the same name**, and only one of them was ever elected. The 1935
  Soil Conservation and Domestic Allotment Act's committees are elected by producers (16 U.S.C.
  590h(b)(5)); the Farmers Home Administration's credit committees were nominated by county
  supervisors and appointed by state directors, and **61 Fed. Reg. 16461 (15 April 1996)** records
  that section 227 of P.L. 103-354 abolished them, moved their eligibility work to the elected
  committees, and dropped a statutory eligibility test asking whether an applicant had **"the
  character, industry, and ability"** to farm.
  **It closes WARRANT-01's first two refusals by opening the volume, which is exactly what that
  course's ledger said would have to happen.** The 1920 census volumes carry no text layer and were
  rendered and read page by page. Vol. V ch. V Tables 4 and 5, p. 298: **925,708 Negro farm
  operators on 41,432,182 acres**, with owners 218,612, managers 2,026 and tenants 705,070 summing
  exactly, so **three quarters of Black farm operators worked land they did not own**. And the
  finding nobody had: **acres owned was never collected.** The enumerator's General Farm Schedule at
  Vol. V Appendix A p. 911 asks tenure as four yes-or-no questions and acreage once, split only by
  land USE. So the circulating "14 to 16 million acres" is the **colored** bracket (colored = Negro
  plus Indian plus Japanese plus Chinese, a different population) printed beside a **Negro** operator
  count, and the 13,948,512 figure back-reported in Hall (1933) is a **ceiling on land operated by
  owners**. Hall's own section heading reads "Loss of owned land" while his sentences beneath read
  "the land operated by owners", so the error is traceable to the source rather than to later drift.
  The research check \`match-black-farmland-owned-vs-operated-1920\` is **deleted as closed**, and
  The Match's ledger lesson now says what the sibling found.
  **The brief's hard gate on the Pigford fraud allegation is cleared rather than ducked.** The rule
  was that the allegation appears only with a named source, a named venue, named evidence and named
  rebuttals, or the course says nothing. All four are on the record, so all four are stated: Rep.
  Steve King's special order of 29 November 2010 at **156 Cong. Rec. H7635-41** (public domain, with
  Rep. Bachmann's separate remarks correctly attributed to her rather than to him), Sharon
  LaFraniere's New York Times investigation of 25 April 2013, the three kinds of evidence sorted, and
  rebuttals from Vilsack, Prof. Susan A. Schneider, John W. Boyd Jr. and Tony West by name. The
  load-bearing move is the distinction between what **GAO-13-69R found** (a control design that
  generally provides reasonable assurance, with weaknesses that COULD expose the process to risk; 150
  claims tested with no exceptions; an express statement that it did **not** examine claimant fraud;
  and the court's own Ombudsman receiving fraud complaints only about fraud committed **against**
  claimants) and what no audit found. The lesson says the search found nothing and that **"not found"
  is not the same sentence as "does not exist"**.
  **Two source-internal contradictions taught rather than smoothed, as in WARRANT-01.** USCCR (1982)
  prints Tennessee's one-year committee loss as **83.3** in its table and chapter and **93.3** in its
  Findings, across two printings, and 12 to 2 settles it arithmetically. CRS RS20430's narrative and
  its own Table 1 differ by one claim on different as-of dates. **And two pieces of original
  arithmetic:** the five lines of the Pigford Track A table sum exactly to the printed
  \\$1,015,727,495, and the residual against the \\$1,058,577,198 overall total implies roughly
  \\$412,000 per prevailing Track B claimant, labelled an inference because CRS prints no Track B
  total.
  **Tested and refused, eight of them, with a ledger lesson that prints all eight:** any bare 1920
  owned-acreage figure, a current count of states adopting the Uniform Partition of Heirs Property
  Act (the Uniform Law Commission publishes it only inside a dashboard, and the secondary counts
  disagree and count different things), any disbursement figure for ARPA section 1005, an itemisation
  of the \\$2.2bn-against-\\$2bn gap in the successor programme, any claim that an audit substantiated
  Pigford fraud, the 93.3 per cent Tennessee figure except as a stated contradiction, any inference
  about intent from committee composition, and any characterisation of how a court would have ruled
  on section 1005, which was **repealed rather than litigated to judgment**. Five open questions
  filed in \`src/lib/research-checks.ts\`.
  6 sections, 18 teaching lessons, 6 section quizzes (75/74/88/81/76/91 serving 5) and a 50-question
  final serving 10, for **535 pooled questions**, 54 reveal cards, and **zero findings** from
  \`pnpm audit:course the-county-committee --spec\`. Standards: a new content claim,
  \`history.federal-farm-programs-and-local-administration\`, referenced from **Indiana's USH.4.7**
  (the Second New Deal's long-term effects on agriculture, which the 1935 Act's still-running
  committee system genuinely supplies) and **Virginia's GOVT.14c** (government's establishment and
  enforcement of property rights, which Section 4 now supplies from the enforcement side). Unlike The
  Match, this one **is** added to \`STAGED_COURSES\` in \`src/lib/citations.ts\` at BAM's request;
  \`pnpm gen:citations\` reads the DATABASE, so it runs after the course is seeded, not before.
- 🔧 **The Match** (\`content/the-match-1890-institutions\`, **Civics**, **WARRANT-01**; NO migration,
  **re-run \`pnpm seed:courses\`**). The first course in a NEW series, from the research file
  \`plans/future-courses/civics/land-and-schools/2026-08-27-01-land-grants-hbcus-farm-programs.md\`, which
  found the entire Morrill mechanism missing from a 226-course catalog: zero occurrences of
  "Morrill", "Pigford", "Homestead Act", "heirs property" or "Federation of Southern Cooperatives"
  anywhere in \`scripts/data/\`, and two incidental HBCU mentions, both in sports biography.
  **The spine, and the reason it is a series rather than one course:** a federal benefit is created,
  a class is excluded, a separate and smaller channel is built for the excluded class, and that
  channel is then permitted to go unmatched by the party obliged to fund it. The move recurs four
  times inside ONE statute family. The research file's central judgment is that the
  Indigenous-dispossession half and the Black-exclusion half are two injuries with two rightful
  narrators, so a single course would inevitably subordinate one. **The series code is the artifact
  that makes that decision legible:** WARRANT-01 The Match, **WARRANT-02** The County Committee
  (farm credit and the county committee), **WARRANT-03** Eleven Million Acres (the 1862 endowment,
  parcel by parcel, and it waits for a review arrangement), **WARRANT-99** Who the System Was For
  (the three-tier comparison, takeable only last). Numbered rather than lettered because a letter
  promises independent tracks and 99 genuinely depends on the three before it; deliberately **no
  00**, because every term is defined inside the course and a vocabulary course would be filler.
  **The course leads with the STATUTORY asymmetry, not the headline dollar figure**, and that was the
  research file's most important instruction. The two sentences it is built on are in a three-page
  public-domain CRS In Focus: **"The 1890 Institutions were not eligible for these grants"** (Hatch
  1887 and Smith-Lever 1914, until NARETPA in 1977, which is 90 years of research money and 63 of
  extension money), and **"The law does not permit waivers for most 1862 Institutions ... in FY2020,
  nine 1890 Institutions received matching fund waivers"**. Neither needs a model to be true.
  **Every primary document was read directly, not summarised.** 7 U.S.C. 301, 302 and 304 (the
  thirty-thousand-acres formula, the scrip rule that explains why eastern endowments were paid for
  with western land, the perpetual fund and the "industrial classes"); 7 U.S.C. 322 and 323, where
  the U.S. Code's own subchapter headings carry the whole finding, **College-Aid LAND Appropriation
  against College-Aid ANNUAL Appropriation**, so the 1890 Act granted \\$25,000 a year (raised to
  \\$50,000 in 1907) and never an acre; 7 U.S.C. 3222d, whose subsection (c) puts the obligation on
  **the State** and whose subsection (f) redistributes unmatched money to institutions in states that
  DID pay, so the legislature forfeits nothing and its own institution loses everything; and
  **7 U.S.C. 361c(d)(4)**, which is what CRS's word "most" carries: the only 1862 matching waiver
  reaches Puerto Rico, Guam, the U.S. Virgin Islands and D.C., **none of them a state**.
  **Two original pieces of arithmetic, both checkable in five minutes.** All sixteen Cardona/Vilsack
  letters of 18 September 2023 were downloaded as published and read, which settles the coverage
  drift about the largest gap (Tennessee State at \\$2,147,784,704, narrowly ahead of North Carolina
  A&T) and, summed, gives **\\$13,055,622,416**, reconciling USDA's official "over \\$12 billion"
  with the "\\$13 billion" in press coverage. And the 2013 APLU brief's two shortfall components add
  to \\$56,627,200 against its printed \\$56,627,199.
  **Contested material taught as contested, with both sides named.** The per-student method is stated
  as a model, the mission-mix objection is put fairly, and the two named officials who disputed it in
  writing are quoted: Virginia's Secretary of Education **Aimee Rogstad Guidera** on IPEDS and the
  state's own accounting, and Kentucky Senate President Pro Tempore **David Givens** on full-time
  equivalent denominators. Legislators pushing the other way are named too. Tennessee's own 2021
  study is four times smaller than the federal figure for the same institution and both are honest.
  **Section 7.3 of the research file is obeyed in Lesson 2 even though WARRANT-03 has not shipped:**
  the course states in its own terms that the 1862 endowment was land taken from Indigenous nations,
  cites Lee and Ahtone, states their counts AS counts ("nearly 250 tribes, bands and communities"
  named in cessions is not a count of the 574 recognised nations), and hands off to
  \`tribal-nations-governance\` without re-teaching allotment.
  **Tested and refused, nine of them, with a ledger lesson that prints all nine:** any acreage figure
  for Black farmland (owned against operated is the whole story and the census table was not read for
  either), the 1920 operator count, **Pigford in every form** including a hard gate on the fraud
  allegation, any per-institution 2023 figure taken from coverage, a tribal affiliation for Tristan
  Ahtone, a current count of 1994 institutions (CRS says 35 as of June 2021, the statutory list names
  36), the contents of the 2026 memorandum, and the 1994 endowment mechanism. Six open questions
  filed in \`src/lib/research-checks.ts\`.
  6 sections, 18 teaching lessons, 6 section quizzes (70/66/63/70/75/74 serving 5) and a 66-question
  final serving 10, for **484 pooled questions**, 54 reveal cards, and **zero findings** from
  \`pnpm audit:course the-match --spec\`. Mapped to \`catalog.cited-primary-secondary-synthesis\`,
  \`catalog.test-a-historical-claim\` and a new content claim,
  \`history.separate-but-equal-in-public-funding\`, referenced from Indiana's USH.2.5 (the
  development of separate-but-equal policy) and Arkansas's H.4.AAH.5 (the establishment of
  historically Black colleges and universities): **32 standards across 17 jurisdictions**.
  Deliberately **not** in \`STAGED_COURSES\` yet, matching the CREDIT courses.
- 🔧 **Who Gets Named** (\`content/credit-who-gets-named\`, Culture & History, **CREDIT-00**; NO
  migration, **re-run \`pnpm seed:courses\`**). The mechanisms course from BAM's own vetting note
  (\`plans/chat/did-the-work-vetting.md\` §4): credit is assigned by mechanisms, the mechanisms are
  documentable, and people appear as **evidence for a mechanism** rather than as a parade of
  profiles. Same move that made \`naacp-learned-to-win\` work with four instruments instead of four
  biographies. Six mechanisms, one per section: the **Matthew effect** (Merton, 1968), the
  **Matilda effect** (Rossiter, 1993), **authorship convention** (the four ICMJE criteria, the
  acknowledgement line, CRediT's fourteen roles), the **inventorship-versus-ownership split** in
  patent law (35 U.S.C. 115 and 261, Stanford v. Roche), the **archive's silences** (Trouillot's
  four moments), and **how a correction actually happens**. 6 sections, 18 teaching lessons, 6
  section quizzes (55/62/60/62/59/58 serving 5) and a 40-question final serving 10, for **396
  pooled questions**, 53 reveal cards, and **zero findings** from
  \`pnpm audit:course who-gets-named --spec\`.
  **This recodes its sibling.** \`who-gets-the-credit\` becomes **CREDIT-01** in the same series,
  because \`check-series-codes\` rule 8 fails a "00" that is the only course in its series. The 00
  deliberately does not re-teach any patent material: it teaches only the one distinction the
  general case needs (a patent keeps the inventor's name and moves the money, which is the opposite
  of what an author line does) and cross-links to 01 for the assignment clause, the legal history
  and the eleven verified patent numbers.
  **Two rules are load-bearing and stated in lesson 3.** An identity claim requires a public
  self-statement with a citation, and where none exists the person is taught for their work with no
  identity claim attached. **No living person in the course carries an identity claim**; the only
  one in the whole file is Pauli Murray's, sourced to Murray's own papers via the Pauli Murray
  Center, whose pronoun practice (s/he, their, they/them) the course follows and names out loud.
  And a contested claim is taught as contested with the holders of each position named.
  **Three live disputes are left open on purpose:** whether Annie Turnbo Malone trained Madam C. J.
  Walker (A'Lelia Bundles's documentary case against the popular account, with her interest as the
  Walker estate's representative disclosed), the size of Malone's reported fortune, and whether the
  Roosevelt dime derives from Selma Burke's plaque (the U.S. Mint and Sinnock against Burke, the
  Smithsonian American Art Museum and FDR's son). The Burke lesson exists precisely because it never
  resolved: every other case in the course eventually acquired a portrait, a degree, an agreement,
  an expungement or a rename, and a course that taught only those would leave a reader expecting an
  ending.
  **Claims refused rather than repeated:** the widely told ten dollar wager between Murray and
  Spottswood Robinson (traces only to Murray's own recollection), any motive for the "Helen Lane"
  substitution in the HeLa literature, the outcomes of Lacks litigation still moving, and a single
  day for Claudette Colvin's death in January 2026, where published reports disagree. Six hedges
  are filed as **source checks** in \`src/lib/research-checks.ts\` rather than left as prose.
  Mapped to \`catalog.cited-primary-secondary-synthesis\` and \`catalog.test-a-historical-claim\`
  (CCSS RH.11-12.9 and RH.11-12.8). Deliberately **not** in \`STAGED_COURSES\` yet, so
  \`pnpm gen:citations\` is a later decision.
- 🔧 **Who Signs the Print** (\`content/credit-printmaking\`, Culture & History, **CREDIT-02**; NO
  migration, **re-run \`pnpm seed:courses\`**). The first **discipline** course in the CREDIT series,
  from \`plans/future-courses/culture-and-history/2026-08-25-08-black-creator-series-research.md\` §5, which surveyed eleven
  disciplines and named printmaking the one to build first. **The spine: in a print shop the artist
  signs and the master printer does not, and that applies to every master printer.** It is a
  convention of the MEDIUM, not a racial rule, which is exactly what makes it worth teaching: the
  format manufactures a category of invisible expertise, and the honest question is who gets routed
  into that category and what they build once they are there. A version of this course that called
  it theft would be **factually wrong and correctable in public** by anyone holding a print
  catalogue, and lesson 3 says so out loud. That also makes it the **most transferable mechanism in
  the catalog**: Section 6 turns it into a three-condition test (a format cap on the public surface,
  a credit relocated to a low-readership document, a technically demanding role that succeeds
  invisibly) and runs it on session musicians, ghostwriters, film colourists, translators and test
  kitchens.
  **Section 2 is the part nobody teaches:** the printer's credit was not abolished, it was moved.
  It lives in a wordless embossed **chop**, in a **documentation sheet signed by artist and printer**
  and then filed in an archive, and in the **bon a tirer**, the standard proof that belongs to the
  printer. Tamarind Institute's 1960 founding decision to affix both the workshop chop and the
  printer's individual chop is quoted verbatim from Clinton Adams.
  **Six people carry the evidence, one response each**, not six biographies: Robert Blackburn (an
  open workshop), Elizabeth Catlett (the Taller de Grafica Popular's statutes, which permitted
  collective authorship), Margaret Taylor-Burroughs (the Ebony Museum, now the DuSable), AfriCOBRA
  and Barbara Jones-Hogu (a cheap, multiple, distributable medium), Charles White (teaching, the one
  output with no credit format at all) and Emma Amos (a print portfolio as a portable credential).
  **Four of the six are women and the record needed no padding.**
  **Verified then printed:** Blackburn hired in 1957 as ULAE's first master printer, and the first
  **seventy-nine editions**, both from the Library of Congress "Creative Space" exhibition; and Emma
  Amos as the **only woman admitted to Spiral**, from the Studio Museum in Harlem. **Reported as
  contested:** the Printmaking Workshop's founding year (Library of Congress 1948 against the
  workshop's own successor at EFA, late winter 1947) and Charles White's Otis start year (Otis 1964
  against the LACMA retrospective literature's 1965). **Tested and refused:** White as Otis's first
  Black faculty member, a dollar price for AfriCOBRA's poster prints, and a settled year for Amos
  joining Spiral. Four open questions filed in \`src/lib/research-checks.ts\`.
  6 sections, 18 teaching lessons, 6 section quizzes (53/57/54/54/57/54 serving 5) and a 42-question
  final serving 10, for **371 pooled questions**, 49 reveal cards, and **zero findings** from
  \`pnpm audit:course who-signs-the-print --spec\`. Mapped to
  \`catalog.cited-primary-secondary-synthesis\` and \`catalog.test-a-historical-claim\` (CCSS
  RH.11-12.9 and RH.11-12.8). Deliberately **not** in \`STAGED_COURSES\` yet, matching CREDIT-00.
- 🔧 **Written by Himself** (\`content/credit-ghostwriting\`, Culture & History, **CREDIT-WRI1**; NO
  migration, **re-run \`pnpm seed:courses\`**). The **first course on the lettered W track** (W · The
  written record) inside the CREDIT series, from
  \`plans/future-courses/culture-and-history/2026-08-25-12-black-writers-research.md\` §1, which called ghostwriting the
  strongest first build in the whole writing file. A letter is a promise the track is independent:
  **W1 can be taken straight after CREDIT-00**, in any order relative to 01, 02 and 03.
  **The spine: a byline is a term in an agreement, and the title page is where the agreement shows.**
  In a ghostwriting arrangement the writer's name is absent **by design** and the writer is paid for
  exactly that, so the missing name is the **deliverable**, not a wrong.
  **Kept honest the same way CREDIT-02 and CREDIT-03 were, and the course says so out loud.** Every
  ghostwriter is unnamed, so framing ghostwriting as theft would be factually wrong and correctable
  in public by anyone holding a publishing contract. This is the **third time** the series has run
  the move (the master printer who does not sign, the employee designer who is not on the door, the
  ghost), and the course names the recurrence rather than pretending the pattern is new. The sharper
  questions, which it actually asks, are **who ends up inside the contract, who ends up outside it,
  and what a byline pays that a fee does not**.
  **The entire evidence base is free, digitised and out of copyright**, so the course carries zero
  image-rights or licensing cost, and every core document was read directly. **Phillis Wheatley's
  1773 Poems is the best single artifact in the catalog**: an attestation signed by **eighteen**
  Boston men, certifying that she wrote her own poems, is bound into the book's own front matter, and
  the publisher's note on the same page concedes that readers would otherwise disbelieve the title
  page. The last signature is "Mr. John Wheatley, **her Master**". Douglass answered the same
  disbelief from the other direction, in his subtitle, and **Garrison's 1845 preface names employing
  some one else and rules it out**, which is a document in the history of ghostwriting.
  **Four of the strongest documents are books by Black women whose authorship was disputed, so women
  are the argument here rather than an addendum**, and the course says that in those words. **Harriet
  Jacobs is the model correction the whole series needed:** Lydia Maria Child disclaimed authorship
  *in print* in 1861 ("both the ideas and the language are her own") and the book was read as Child's
  for about a century anyway, because a pseudonym cannot be catalogued and attribution drifts to the
  most legible name on the page. Jean Fagan Yellin restored it from **Jacobs's own letters**, in an
  **American Literature** article (1981) and a **Harvard University Press edition** (1987), which are
  two different jobs: one persuades scholars, the other changes the catalogue.
  **Verified then printed:** the attestation's wording and all eighteen names, checked against two
  independent transcriptions that agree; Garrison's preface of 1 May 1845 and Wendell Phillips's
  letter of 22 April 1845; the 1855 title page and James McCune Smith's introduction; David Wilson's
  signed editor's preface of May 1853; Child's 1861 introduction; Keckley's 1868 preface and the
  career it cost her; Fisher's 1881 Preface and Apology; the Library of Congress's 2017 acquisition
  of Omar ibn Said's 1831 Arabic manuscript; and 17 U.S.C. 101 and 302(c), which define anonymous and
  pseudonymous works and contain **a procedure for a name arriving late**.
  **Tested and refused, seven of them, with a ledger lesson that prints all seven:** that
  ghostwriting is a theft; the in-person interrogation of Wheatley by the eighteen signers
  (Revolutionary Spaces reports it as speculation and unlikely); that Abby Fisher dictated her book
  to the nine friends named in its front matter (**refuted against the book itself**: that list sits
  under a heading about referring readers to friends by permission, so it is a reference list); a
  proportion of *Twelve Years a Slave* attributable to David Wilson; a proportion of *Behind the
  Scenes* attributable to James Redpath; **any** modern ghostwriting attribution resting on inference,
  which is why the course has no list of who ghostwrote what and says why at length; and a count or
  demographic profile of the trade, because nobody holds that register. **Reported as contested:** the
  Grove Press *Autobiography of Malcolm X*, whose title page says "**with the assistance of** Alex
  Haley" rather than the "as told to" everyone repeats, and whose printing year is catalogued 1966
  against the usual 1965. Four open questions filed in \`src/lib/research-checks.ts\`.
  6 sections, 18 teaching lessons, 6 section quizzes (63/63/57/62/67/68 serving 5) and a 43-question
  final serving 10, for **423 pooled questions**, 36 reveal cards, and **zero findings** from
  \`pnpm audit:course written-by-himself --spec\`. Mapped to
  \`catalog.cited-primary-secondary-synthesis\` and \`catalog.test-a-historical-claim\` (CCSS
  RH.11-12.9 and RH.11-12.8, 30 standards across 15 jurisdictions). Deliberately **not** in
  \`STAGED_COURSES\` yet, matching CREDIT-00, CREDIT-02 and CREDIT-03.
- 🔧 **The Name on the Door** (\`content/credit-architecture\`, Culture & History, **CREDIT-03**; NO
  migration, **re-run \`pnpm seed:courses\`**). The second **discipline** course in the CREDIT
  series, from \`plans/future-courses/culture-and-history/2026-08-25-08-black-creator-series-research.md\` §6, which called the
  Julian Abele myth-correction "a gift". **The spine: a building is credited to a FIRM, and a firm
  is named after whoever owns it.** An employee designer appears nowhere the public can see, because
  firm practice was that only the principal signed. **Licensure adds a second gate:** you cannot be
  the architect of record without a licence, and the education and paid-experience steps behind that
  licence run through admissions offices and hiring decisions.
  **Kept honest the same way CREDIT-02 was.** The firm convention applied to every employee, and the
  course proves it from its own sources rather than asserting it: Howell Lewis Shay led the
  Philadelphia Museum of Art inside the Trumbauer office for years and is nobody's public credit
  either, and the designer who finished **Irvine Auditorium** is so far outside the record that the
  one colleague who remembered him could describe his face and not recall his name. So the racial
  question is not who was robbed. It is **who got routed into permanent employee status, and what
  licensure did on top of that**, and Section 2 answers it with dated numbers.
  **The 1942 AIA application is the course's best single document.** Forty years into his career and
  four years after taking over the office, Julian Abele could list as his own work only his sister's
  house and the Duke buildings that followed Trumbauer's death. The **Cameron Indoor Stadium**
  drawings are the earliest recorded to carry his name beside the firm's, and they date from after
  the principal died: the convention ran out of a principal rather than bending.
  **Verified then printed:** the 1909 promotion and the 1938 succession (Penn's University Archives
  and Duke University Libraries), the no-signature practice and the 1942 application (Cohen/Hidden
  City, with the year corroborated by Penn and Duke), the Cameron drawings (NCSU Libraries),
  **Beverly Loraine Greene's Illinois licence of 28 December 1942 under certificate 3002** and
  Sklarek's 1954/1959/1962/1980 firsts (Beverly Willis Architecture Foundation), and NCARB's **two
  percent** (2024 data) quoted with NCARB's own Certificate-holder method note attached.
  **Reported as contested:** 1909 against 1908 for the promotion; **1987 against 1988 against 1989**
  for Duke's first portrait, where a single university's own pages disagree; whether Abele ever
  visited Durham; and Irvine Auditorium, where Penn's website says yes and Dreck Wilson plus a 1983
  archivist's letter say no. **Tested and refused:** the Ecole des Beaux-Arts attendance (Cohen and
  Penn independently report no record), the sole-architect claim for the Philadelphia Museum of Art,
  the internship-waiver account of John S. Chase's Texas licence, a year for Paul Revere Williams's
  AIA membership, the upside-down drawing as a first-hand account, a live count from the Directory of
  African American Architects, and the title of the 1974 book Cohen quotes but does not name. Six
  open questions filed in \`src/lib/research-checks.ts\`.
  **Women carry a third of the course and the record needed no padding:** Norma Merrick Sklarek
  (twenty years as a project manager, LAX Terminal One credited to Welton Becket Associates),
  Beverly Loraine Greene (whose UNESCO work is credited "Marcel Breuer, architect") and Georgia
  Louise Harris Brown (structural calculations for 860 Lake Shore Drive, credited to Mies). The
  course then says plainly that those three are close to the whole documented list before 1954, and
  that **the thinness is the finding**.
  6 sections, 18 teaching lessons, 6 section quizzes (60/61/64/60/70/72 serving 5) and a 43-question
  final serving 10, for **430 pooled questions**, 52 reveal cards, and **zero findings** from
  \`pnpm audit:course the-name-on-the-door --spec\`. Mapped to
  \`catalog.cited-primary-secondary-synthesis\` and \`catalog.test-a-historical-claim\` (CCSS
  RH.11-12.9 and RH.11-12.8, 30 standards across 15 jurisdictions). Deliberately **not** in
  \`STAGED_COURSES\` yet, matching CREDIT-00 and CREDIT-02.
- ✅ **The Editor of The Crisis** (\`content/didwork-jessie-fauset\`, Culture & History; NO
  migration, **re-run \`pnpm seed:courses\`**). **DIDWORK-SHE2**, the second course on the She Did the
  Work track after \`she-took-the-seat\` (S1), and the strongest single evidence case in it.
  **Jessie Redmon Fauset taught as one argument, not as a biography.** She was literary editor of
  *The Crisis* from October 1919 to April 1926, took the first poem Langston Hughes published
  outside his high school magazine, and ran Cullen, Toomer, Spencer, Georgia Douglas Johnson,
  Bontemps and Bennett. The movement is remembered by name and she is remembered as staff, which is
  the **Matthew effect** (Merton, 1968) and the **Matilda effect** (Rossiter, 1993) documented
  operating on one person at once. So the course teaches **editorial labour as labour**: what an
  acquiring editor does, why none of it leaves a byline, and how credit for a movement lands on
  whoever signed the poems.
  **Built from primary sources read directly.** The digitized *Crisis* was read issue by issue,
  1919 to 1927, and the masthead settles what every secondary account rounds off: she joined in
  **October 1919** (the November issue says "last month"), first masthead November 1919, last as
  Literary Editor **April 1926**, moved to Contributing Editor by Du Bois's own May 1926 Opinion
  column, last masthead of any kind **February 1927**. **Six years seven months**, not the "seven
  years" his farewell rounded to and every later account inherited. *The Brownies' Book* mastheads
  and its **postal ownership filings** dissolve the literary-editor versus managing-editor
  confusion: both titles are true, of different publications, and the 1921 filing names her.
  **The Hughes quotation is printed verbatim and then taken apart.** *The Big Sea* was read in full.
  The passage names **three** people, says "**so-called** New Negro literature", and sits directly
  after a paragraph giving **Charles S. Johnson** the superlative. The course prints the harder
  version because the inflated one collapses the first time anyone opens the book.
  **The Civic Club dinner is the credit mechanism in one documented chain.** The May 1924 Horizon
  notice names six speakers, all men, and does not list the honoree; Du Bois's own January 1926
  review then traces the evening through the *Survey Graphic* Harlem number to **Locke's *The New
  Negro***. The occasion was a woman's novel; the durable object is a man's anthology.
  **Claims named and REFUSED rather than repeated:** the "first Black woman in Phi Beta Kappa"
  ordinal (Phi Beta Kappa's own magazine reports **Mary Annette Anderson, Middlebury, 1899**); any
  acquisition claim for **Cullen, Toomer, McKay or Larsen** (they appeared, the record does not say
  who chose them); that she was **silent** at the dinner (the notice omits her from the speakers,
  which is a fact about the notice); her **birthplace** (the 1919 staff note says Philadelphia,
  modern accounts say Camden County); and any verdict on **Du Bois overruling her**. Robert Bone's
  1958 verdict is deliberately **not quoted**, because this pass could not read his wording, and a
  paraphrase presented as a quotation in a course about quotation drift would be self-refuting.
  **The control case is why it can be trusted.** Four bylined novels, and *The Crisis*'s own 1924
  reports of a **third American printing inside seven months** plus an English edition from Chapman
  and Hall and a German translation at Vienna. A byline did not save her, so the course separates
  under-credit as an editor from loss of literary fashion, the second documented by the **1925
  Chicago Tribune objection** that the novel missed "that essential something".
  5 sections, 15 teaching lessons, 5 section quizzes (60/63/59/60/60, serving 5) and a 40-question
  final serving 10, **322 pooled questions**, **zero findings** from \`pnpm audit:course --spec\`.
  Mapped to two \`catalog.*\` Common Core history-literacy claims. Five hedges filed as **source
  checks** in \`src/lib/research-checks.ts\`. **NOT in \`STAGED_COURSES\`**, so \`pnpm gen:citations\`
  is a later step.
- 🔧 **Shirley Graham Wrote the Opera First** (\`content/didwork-shirley-graham\`, Culture & History,
  **DIDWORK-SHE3**; NO migration, **re-run \`pnpm seed:courses\`**). The third course in the Did the
  Work series and the first single-subject one, because the defect it corrects is an **ordering**
  defect. Every short account of Shirley Graham Du Bois reaches for the 1951 marriage to W. E. B.
  Du Bois inside its first three sentences, and once that fact is in front, twenty-five years of
  independent work reads as prologue. So the course runs in the order she MADE things (opera,
  theatre, books, organizing) and the wedding does not arrive until **lesson 15 of 25**. A learner
  meets the composer before the wife.
  18 teaching lessons, 7 quizzes, **444 pooled questions** (77/70/67/64/56/67 serving 5, plus a
  42-question final serving 10), all at 80 to pass and shuffled, with
  \`pnpm audit:course shirley-graham --spec\` clean and the always-pick-longest strategy scoring 0%.
  **The refusals are the content, not the footnotes.** Four widely repeated details about the 1932
  Cleveland premiere are taught AS errors: the Great Lakes Exposition (it opened in 1936), "the
  Governor of Ohio" in the audience (Newton D. Baker was a mayor and a war secretary and was never
  governor; Ohio's was George White), the 10,000/15,000 audience split (TIME, contemporaneously,
  puts ~15,000 at the premiere itself), and an NBC broadcast (no 1932 evidence; *Track Thirteen* in
  1940 genuinely was NBC, and the attribution migrated). The bare "first opera by a Black woman" is
  downgraded to the width the sources carry, because the Schlesinger Library, which owns the score,
  says "perhaps the first" and a bare first-ever asserts a global absence in a record nobody kept.
  The **invented-dialogue charge** against her biographies is taught as genuinely contested: Horace
  Cayton and Saunders Redding named on one side, Horne's own "a bit unfair" defence and her
  documented archive work on the other, Bettina Aptheker's defence with her interest declared, and
  the honest admission that **no published scholar names a specific invented line**.
  **BAM's Indianapolis lead: two ties verified, one refused.** Her father the Rev. David A. Graham
  pastored **Bethel A.M.E.** (Vermont and Toledo) from ~autumn 1896 to 1900, and from **1940 to late
  1941/42 she was director of adult activities at the Phyllis Wheatley YWCA**, 653 N. West Street, a
  few blocks OFF Indiana Avenue, where the local press credits her as producer/director at **Crispus
  Attucks** (1 Nov 1940) and director of *H.M.S. Pinafore* (July 1941). Cross-links
  \`indiana-avenue-a-district-and-what-replaced-it\`. **Refused:** the swimming-pool editorial at 13
  is **Colorado Springs**, not Indianapolis (Horne places it there; the Indianapolis version is
  chronologically impossible), and the course teaches that error rather than repeating it. Mapped to
  the two \`catalog.*\` literacy claims. **Eleven** source checks filed at \`/admin/research\`,
  including the one nobody in the literature has addressed: the 1916 A.M.E. encyclopaedia dates her
  father's marriage to Etta Bell to **November 1905**, which cannot stand beside an 1896 birth to
  that mother. Citations staged AFTER seeding (the extractor reads the DB). BAM sets price + vetted
  state in the admin UI.
- ✅ **The Negro Leagues: Who Owned the Game** (\`content/negro-leagues\`, Culture & History; NO
  migration, **re-run \`pnpm seed:courses\`**). BAM's note asked for the story of the Negro Leagues,
  starting with baseball and branching to other sports, connected to Indianapolis and the Madam C. J.
  Walker world. The version that got built treats the leagues as **firms** rather than as a tragedy
  that ended in 1947, because that is the gap between the courses already shipped: \`two-racetracks\`
  asks who is admitted to a sport, \`the-gym-and-the-color-line\` asks which line decides who plays,
  and \`what-they-built\` reads Black business districts as economies. None of them reads an
  **industry** that way. The civic question: **who owns the game, who collects the gate, and what
  happens to those businesses when the door finally opens?**
  7 sections, 23 teaching lessons, 7 quizzes, **591 pooled questions**, and it is the first course in
  the catalog to report **zero findings** from \`pnpm audit:course --spec\`: every teaching section
  carries a quiz sized to its own word density (74/86/79/81/94 serving 5, a 76-question Section 6
  exam serving 10, and Section 7's 101-question check serving 10), every quiz passes at 80, and no
  lesson is assessed only outside its own section.
  **The evidence discipline is the course's real subject.** It teaches evidence CLASS, not just
  facts: Overmyer's Yankee Stadium figures come from the Yankees' own cash ledgers and show
  **$114,550 across fifteen years**, which the course stages directly against the endlessly repeated
  and unfootnoted "$100,000 a year". Greenlee Field's famous **$100,000** is given as a promoter's
  claim with **$40,000 in building permits** behind it. Rube Foster's cut of the gate is taught as
  **contested across four credible sources** rather than resolved. Section 6 handles MLB's December
  2020 designation of seven leagues and the May 2024 merge of 2,300+ players accurately, including
  what is genuinely disputed: a career rate-statistic threshold of about **1,800 at-bats against
  5,000**, an official record that **excludes the barnstorming games that paid the bills**, and two
  reputable databases that currently disagree on the single-season batting record.
  **Numbers deliberately refused, and taught as refusals:** any single figure for Foster's
  percentage or Wilkinson's lighting system, the \$10,000 for Hank Aaron's contract, any Satchel
  Paige sale price (two SABR pages contradict each other), what the Knicks paid Saperstein for Nat
  Clifton (absent from the Hall of Fame, NBA.com and the standard history), the Gibson home-run
  totals, and any headcount for jobs lost. Six of those hedges are filed as **source checks** in
  \`src/lib/research-checks.ts\` rather than left as prose caveats.
  The **Indianapolis** section is BAM's ask, and its most useful finding is a negative: no commercial
  relationship between the Walker company and the ABCs could be documented, so the course says so
  instead of implying one, and teaches the real link, which is that C. I. Taylor built a clubhouse
  into his own Indiana Avenue premises **because Washington Park's lease denied his players the
  locker rooms**. The **branch to other sports** is carried only where sourced, and the structural
  finding is that in Black professional sport **baseball owned the real estate and football was a
  tenant**: Fritz Pollard lost Dyckman Oval in 1938 when Alex Pompez leased it to a rival.
  Mapped to the three \`catalog.*\` Common Core history-literacy claims (60 standards across 15
  jurisdictions), re-checked with \`pnpm standards:for\` after Section 7 and all three still true.
  Now **staged in \`STAGED_COURSES\`**, which it should have been at launch; \`pnpm gen:citations\`
  runs after the re-seed.
- ✅ **Negro Leagues Section 7, Outside the league** (\`content/negro-leagues-section-7\`, appended to
  the shipped course; NO migration, **re-run \`pnpm seed:courses\`, then stage-and-generate
  citations**). Four teaching lessons and a 101-question check, answering the four questions the
  original six sections did not: where the players came from, whether clubs played Black college
  teams, whether there was money abroad, and what happened when they played major leaguers.
  **Half of the section is a NEGATIVE finding, stated as one.** The popular claim that historically
  Black colleges were a farm system for the leagues has four sourced player cases behind it (Bill
  Foster at Alcorn, Hilton Smith at Prairie View, Joe Black at Morgan State, Buck O'Neil at Edward
  Waters) and **no located document behind any of its three mechanism claims**. The correction that
  makes the whole thing readable is that an HBCU in this era was frequently K-through-college:
  Foster's own Hall of Fame questionnaire says **four years in elementary school, four in high
  school, four in college**, and O'Neil went to Edward Waters because **Sarasota High would not
  admit him**. The correlation is real and the causal story fails, and the lesson says so.
  **Refused and taught as refusals:** the unsourced **40 percent college educated** estimate, on the
  same grounds as the unfootnoted \$100,000 a year; organised campus recruiting; and campus spring
  training, because the documented record is **Hot Springs, Arkansas**. The strongest counter-evidence
  is in the lesson rather than a footnote: **Morgan State had no baseball team**, and Joe Black was
  signed because a business manager **overheard him boasting in the stands**.
  **What is documented is property and governance.** The Atlanta Black Crackers played home games
  **at Morehouse and Morris Brown**, renting Ponce de Leon only when the white club was on the road,
  which extends \`nl-the-ballpark-problem\`. And the connection nobody is teaching: the
  ***Pittsburgh Courier*** named the Black college football national champion from the 1920 season
  and its All-America team from 1925, banqueting them each January in Pittsburgh until **1979**,
  while supplying the NNL its commissioner and counting Cum Posey's father among its own investors.
  **One newspaper was the closest thing to a governing body either game had.**
  The international lesson lands the payoff: **the color line was a domestic arrangement.** Cuban
  benches were fully integrated **from 1900**, 67 Negro Leaguers were in the 1940 Mexican League,
  and Joe Black's **\$800 a month in Venezuela in 1947** is the checkable pay figure. Stated
  narrowly on purpose: Mexico paid better than the NEGRO LEAGUES, not better than MLB.
  The majors lesson teaches why exhibition results cannot settle the quality question: a **cap of
  three players from one club** after July 1922 made an all-star squad the only legal opponent, and
  Peterson's **.527** and his **nearly 55 percent** are two denominators from one author, printed as
  attributed rather than verified because the page carrying them is HTTP 403. **The claim that
  Landis's limits targeted interracial games is labelled as uncited interpretation, not asserted.**
  Five new source checks filed at \`/admin/research\`, the biggest being the **CIAA, SIAC and SWAC
  eligibility articles**: two Hall of Famers used false names (Doby as Larry Walker, Irvin as Jimmy
  Nelson) to protect eligibility, so the missing club-versus-college games may be evidence rather
  than a gap, and only a Black college conference's own rules can settle it.
  No shipped lesson, slug, quiz prompt, option or \`correctIndex\` was touched.
- ✅ **The Reporter track, all nine courses** (\`content/reporter-track\`, plans/68, Research &
  Reporting; NO migration, **re-run \`pnpm seed:courses\`**). REPORT-00 to REPORT-99, seeded as the
  \`reporter\` series so it gets \`/series/reporter\` and a badge on every card.
  **Why it exists, and why it repeats nothing.** plans/68's finding, verified against the catalog,
  is that three quarters of "journalism" was already shipped: \`news-storytelling\` teaches the
  piece, \`civic-documentation\` teaches the meeting, \`documentary\` teaches the project,
  \`how-to-research\` teaches sourcing and \`how-to-read-a-number\` teaches provenance. What none of
  them teaches is the JOB. \`civic-documentation\` lesson 16 is literally called "Where documentation
  ends and reporting begins" and nothing sat on the other side of it. This track is the other side:
  a territory held over time, with recurring output, on deadline, inside a legal frame.
  **The nine.** 00 what a beat is · 01 public records · 02 reading somebody else's report ·
  03 interviewing people who did not seek this · 04 verification on deadline · 05 the law you work
  inside · 06 solutions journalism and what it is not · 07 the pitch and the shapes a story can
  take · 99 capstone. **108 teaching lessons, 45 quizzes, 2,143 pooled questions**, and the whole
  series reports **zero findings** from \`pnpm audit:course --spec\`: every section quiz is sized to
  its own word density, every final pools 40 serving 10, every quiz passes at 80 and shuffles, and
  every question carries an \`explanation\` and a \`sourceLessonSlug\` in its own course.
  **The disclosure is on page one, by BAM's decision** (plans/68 §7a). REPORT-00 lesson 1 states
  that the author does documentation work for the organization Free Press Indiana sits under, and
  that FPI has not reviewed, endorsed or sponsored the course. A journalism track that quietly
  omitted its own author's stake in the sector it teaches people to enter would fail the standard it
  spends nine courses teaching.
  **REPORT-02 is the spine, and the Indiana Girl Report is the teaching object** rather than
  background reading, because on page 27 the publisher documents its own limitations in its own
  voice. Every page number, figure and definition in that course was read out of the PDF. Lesson 6
  runs the tracing method to an honest stopping point: the executive summary's three-times
  cyberbullying ratio does not follow from the YRBS chart on page 59 (25.3% female against 20.7%
  male in 2023), so it rests on a source not reproduced there. The lesson says explicitly that this
  does NOT mean the report is wrong, and that the next action is to ask the publisher.
  **Things the track REFUSES to state, each with a source check filed** in
  \`src/lib/research-checks.ts\` rather than left as prose: Indiana's APRA response deadlines and PAC
  complaint window (REPORT-01), the scope of Indiana's shield provision at Ind. Code 34-46-4 and a
  citation for Indiana's recording rule (REPORT-05), which table supports the Girl Report's
  cyberbullying ratio and whether one of its journal endnotes resolves (REPORT-02), what the audience
  research on solutions journalism actually shows (REPORT-06), and whether the Free Press job posting
  still resolves (REPORT-00). Eight checks in total. A reporter who believes a shield law protects
  them and is wrong may promise a source something they cannot deliver, which is the highest-stakes
  error available in this track, so the course names the chapter and prints nothing it could not read
  against a primary text.
  **REPORT-05 is a map, not legal advice, and says so in its first lesson and its last.** Every case
  carries its court and year; Supreme Court decisions carry their U.S. Reports cite (Sullivan, Butts,
  Gertz, Falwell, Milkovich, Hepps, Branzburg, Zurcher, Cohen, Bartnicki, Florida Star, Cox
  Broadcasting, Near, Pentagon Papers). The one circuit decision is given by name, court and year
  rather than a volume and page that could not be verified, because a wrong pin cite in a legal
  course is worse than none. State law is described as varying, always.
  **Jurisdiction** follows plans/68's decision: Indiana is the worked example, not the subject, and
  every jurisdiction-specific lesson ends by sending the reader to their own state's statute and to
  the RCFP guides.
  **Standards: none, by decision** (plans/68, BAM 2026-08-11), recorded as nine BACKLOG lines in
  \`scripts/check-standards-coverage.ts\` rather than left silent. REPORT-02 is flagged there as the
  strongest future candidate if the track is ever sold to schools, since it is the same
  source-critical numeracy that earned SCI-01 its Common Core statistics claims.
  **Not built, and deliberately:** the \`learning_paths\` entry and the \`src/lib/bundles.ts\` bundle
  from plans/68 §5. Both are commercial and platform objects rather than content, both need BAM's
  pricing decision, and the series registration already gives the track its public landing page.
- ✅ **WELL infrastructure** (\`feat/well-infrastructure\`, plans/67 branch 1; NO migration):
  insert-only \`visibility\`/\`publishHoldReason\` on the authored-course seeder (public flip
  survives re-seeds); the private study loop actually works (enroll + complete + dashboard were
  hard-gated on isPublished; now owner/instructor-scoped via canAccessCourse, so private courses
  mint real verify tokens); the CERT_DISCLAIMERS registry + landing-page notice (canonical "not
  affiliated with NASM/NBHWC" fact; follow-up filed to adopt on nasm-cpt/ces/cnc); the
  specialization engine widened to N-leg programs alongside the untouched triples, private
  courses excluded from legs. Course authoring starts when BAM's research dossiers land
  (task 264).
- ✅ **BAM's 2026-08-18 in-app feedback, first wave**: the citation and source-check boards
  collapse by course with open counts on every summary line (a phone-navigable board of several
  hundred citations); state-civics courses link back to /civics (other Civics courses to the
  catalog slice); and the course page's bundle aside gained a Get-the-bundle CTA plus a line
  saying what the bundle enrolls you in. Codeless promotions (the fourth note) are in progress.
- ✅ **Codeless sales and promotions** (\`feat/codeless-promotions\`, migration **0054**):
  per-course, per-bundle and brand-wide price cuts (percent, amount, or free) with optional
  start/end windows or an indefinite run plus a manual End now, shown as a struck list price
  beside the new one, and RESOLVED SERVER-SIDE at checkout so the charge always matches the
  display. courses.price (the owner's list price) is never overwritten. Promo codes unaffected;
  subscription pricing deliberately out of scope pending the recurring-discount rule.
- ✅ **US-English sweep of the catalog** (\`fix/us-spelling-sweep\`): 3,421 conversions across 118
  course files, display fields only. Zero slugs, quiz prompts, reveal questions, accept-lists,
  URLs, bibliography entries or verbatim quotations touched (verified line by line, not asserted).
  Needs \`seed:courses\` + \`seed:sommelier\` + regenerated citations after merge.
- ✅ **Vetting is reachable and actionable** (\`fix/vetting-queue-button\` merged +
  \`feat/unvetted-vet-cta\`): the /admin published-courses tile links to /teach?status=unvetted
  when courses await review, the teach catalog preselects that filter from the URL, "Courses to
  vet" appears in BOTH the admin rail and the site menu (owner-only, one shared constant), and
  every unvetted course carries an owner-only CTA (course page + course manager) with a one-click
  Mark vetted button. Help now also carries instructor-facing steps for getting a course approved
  (they cannot self-approve, by design) plus committed video-tutorial narration scripts beside
  each help article, guarded so every article is covered or explicitly unwritten. Reported regression: the consolidated dashboard had pointed at /courses.
- ✅ **Course pages link to bundles and series** (\`feat/course-bundle-path-links\`): new
  tenant-scoped listBundlesForCourse (PUBLISHED bundles only) feeds an "Also available in a
  bundle" aside; the series line now links to /series/[slug]. Paths already linked.
- ✅ **Marketing consolidation** (\`feat/admin-marketing\`, Admin workstream branch 2):
  /admin/marketing gathers leads/shares/announcements/promo codes/campaign drafts and adds a
  Compose-announcement drafter (copy + mailto, nothing sends in-app). Bulk sending stays unbuilt
  pending seven audience/consent/deliverability decisions filed for BAM.
- ✅ **Brand self-serve** (\`feat/admin-branding\`, branch 3): wordmark, short name, theme color,
  logo, favicon, default OG card, with previews and https-only validation. Only keys with a
  verified consumer are exposed.
- ✅ **Feedback sweep, round 2** (2026-08-18): problem_reports new 26 -> 0, lesson_feedback open
  8 -> 0. Chunk-load reports are now suppressed unless a reload FAILED to fix them
  (\`fix/chunk-report-noise\`), which answers the standing "did a refresh help?" question with
  data; plus the monodrama reveal/vocabulary fixes, the repeat-submit fix, and the Green Book map
  contrast + US-base fix.
- ✅ **Consolidated /admin dashboard + self-serve flags** (\`feat/admin-consolidation\`, branch 1
  of the Admin/Operator workstream): an At-a-glance stat strip (learners, enrollments, published
  vs unvetted, completions, open reports, leads; owner also sees new feedback, pending media,
  upcoming live), every number linking to its surface, above the untouched tool grid. Settings
  gained the two remaining self-serve flags (paths, leadFunnel); no migration (tenants.flags).
- ✅ **County + tribal-area map atlases** (\`feat/map-county-tribal-layers\`, plans/49 remainder):
  \`atlas: "us-counties"\` (us-atlas counties-10m, own async chunk) and \`atlas: "us-aiannh"\`
  (Census 2024 AIANNH boundaries, in-repo 381KB TopoJSON, own chunk; separately styled layer,
  never a shade of the state ladder; the layer draws boundaries + official Census names ONLY,
  every claim comes from the lesson's cited regionLegend). Deferred with reasons in the branch:
  converting the tribal-nations-governance stopgap map (needs its content pass), semantic zoom
  (no zoom plumbing exists), first county-level lesson.
- ✅ **Grade overrides, append-only** (\`feat/grade-overrides\`, plans/66 approved by BAM
  2026-08-18; migration **0053**): teachers adjust a quiz score or mark a course complete
  (display only, NO certificate, decision 2b) via an override ROW with a required reason: the
  real attempt is never edited, corrections are newer rows (latest wins), and every honoring
  surface (cohort report + CSV, /family, the learner dashboard which shows BOTH values) renders
  the visible adjusted marker. Course-level aggregates never consult overrides (decision 3).
  lesson_complete exists in the schema; the v1 UI exposes course-level kinds only.
- ✅ **In-app VIDEO recording with teleprompter self-view** (\`feat/video-recording-teleprompter\`,
  plan 60 phase 2 of 3): 720p front camera, mirrored preview (file unmirrored), wake lock, same
  IndexedDB→Cloudinary pipeline and part rotation, teleprompter self-view docked at the lens.
  Fixed a pre-existing camera/mic leak on mid-take unmount. Still open from plan 60: camera flip,
  portrait lock, camera-behind-script surface, remembered mode. Editing (brightness/contrast) CUT
  by BAM 2026-08-10.
- ✅ **Public paste-anywhere embed** (\`feat/public-embed-widget\`): any site can iframe a
  tenant-branded course card (/embed/card/[id]); snippet builder at /teach/[courseId]/embed. No
  key in any snippet; vetting-locked courses show the Coming-soon face; framing headers scoped so
  ONLY /embed/* is frameable (clickjacking hardening everywhere else, new). Deferred (each needs
  a migration or a DB-aware proxy): per-tenant framing allowlist, embed impression counts.
  Click-throughs tracked via /api/link/click (utm_source=embed-card).
- ✅ **api-v1 db suite self-vets its fixtures** (\`fix/api-v1-db-test-vetted\`): the 2 standing
  failures were the test predating plans/52's vetted-only reads, not DB drift; state restored
  after each run.
- ✅ **Library PDF download** (\`feat/library-pdf-download\`, migration **0052**): each owner-library
  ebook is downloadable as its typeset PDF from /admin/library (synced alongside the markdown by
  scripts/sync-library.mjs from the sibling <name>.pdf, owner-only, attachment + no-store). Port of
  witus.online's 2026-08-06 implementation.
- ✅ **School gradebook roll-up + roster CRUD** (\`feat/school-rollup-and-roster-crud\`, plans/50
  Phase 3's safe half): /admin/gradebook (one row per learner across the school, CSV export,
  brand_admin+), and the cohort roster's pending-invite list with Resend (same token, nothing
  already shared is invalidated). Grade/score EDITING deliberately not built: plans/50 defers
  destructive edits to a BAM decision on override/annotation rows, so the audit trail stays honest.
- ✅ **"Live but unvetted" flag** (\`feat/allow-unvetted-public\`, plans/52's last open item;
  migration **0051**): the owner opens an unvetted course's content to the public NOW, behind a
  visible review-in-progress disclosure on the landing page and every lesson. Every gate asks the
  new \`isVettingLocked\` (vetting lock minus the flag) while \`isUnvetted\` keeps reporting the
  truthful review status for badges, the review queue, and auditors (who stay read-only until the
  course is actually vetted). api-v1 DELIBERATELY keeps the vetted-only bar: syndication cannot
  carry the disclosure. Bulk toggled from /teach, owner-only, enforced server-side. Closes plans/52.
- ✅ **Notes, inline annotations, sharing, and note search** (plans/61, four branches bundled;
  migration **0050**): private per-lesson notes with select-to-annotate (quote + context +
  content-derived block ids from the renderer; an edited passage ORPHANS the note visibly, never
  deletes it), per-note student→teacher sharing (explicit, revocable, no bulk toggle),
  teacher→cohort notes (one audience model: cohort, subset, or one student; content attached to
  the lesson, deliberately NOT messaging: no notification/inbox/email), guardian visibility of
  teacher-sent notes on the family report, per-course note search, and markdown export. The
  visibility rules live in src/db/queries/notes.ts and are pinned by
  tests/isolation/notes.db.test.ts.
- ✅ **Note search finds a teacher's half too** (\`feat/notes-annotations-finish\`, no migration):
  search shipped covering only what a LEARNER can see, so a teacher searching a course got their
  own private notes and nothing else. Notes students shared with them and notes they sent were
  reachable only by remembering which lesson they were written on, which is exactly what a search
  box exists to avoid. Both are now in scope (plans/61 §4), the two ids are kept apart so the
  teaching half follows the signed-in account rather than a managed child being acted as, and
  every hit is labelled with whose note it is. Withdrawing a share removes the note from search in
  the same breath as from the lesson; the isolation suite pins both that and the rule that a
  student's personal note never reaches their guardian.
- ✅ **In-course text search** (\`feat/course-search\`, plans/61 §5, build-order step 2): a search box
  on the course page ("Search this course") for enrolled learners, editors, and invited auditors.
  Searches the PUBLISHED lessons of that one course: titles, body prose, \`:::reveal\` self-checks
  (question + answer), and the text attached to \`:::figure\` images (**alt text, captions, credits,
  never the URL**; deliberately described in those terms, never as "image search", per plans/61 §5's
  phrasing discipline). Pure ranking lib \`src/lib/course-search.ts\` (exact phrase > all-words,
  title matches first, ~60-char snippets), tenant-scoped read through \`ScopedDb\`
  (\`listPublishedLessonSearchRows\`), API at \`GET /api/courses/[id]/search?q=\` (403 for anyone who
  can't read the content, 404 across tenants). Independent of the notes/annotations work
  (shipped in the same bundle). No migration.
- ✅ **Science & Math track, Wave 1** (\`feat/science-math-wave-1\`, a NEW category and the
  \`science-and-math\` series): four courses that each complement what the catalog already has rather
  than sitting beside it. **SCI-01 How to Read a Number** serves the 34 Civics courses, which all
  quote numbers and none of which taught how to check one. **SCI-02 How We Know What's Out There**
  picks up where \`river-finding-your-way\` ends and climbs the distance ladder. **SCI-03 The River
  and the Watershed** is the physical half of the eleven River Expedition courses. **SCI-04 Intro to
  Citizen Science** is the practical capstone and ships the \`citizen-science-study\` Field Log
  template. No platform work needed: no equations and no graded arithmetic anywhere, because the
  app has no math rendering and \`checkExerciseAnswer\` grades by string equality. Carries the
  catalog's **first mathematics standards** (Common Core, adopted by California, whose math adoption
  was verified separately from its ELA adoption) and **NGSS HS-ESS1 + HS-ESS2**, with every
  produce-it expectation deliberately unclaimed and published under what we do not claim. Seven
  research checks filed rather than guessed. Track plan:
  \`plans/future-courses/science-and-math/sciences/2026-08-07-02-science-and-math-track-proposal.md\`.
- ✅ **Every public landing page has its own share card** (\`feat/science-math-wave-1\`): eleven pages
  (\`/civics\`, \`/courses\`, \`/demo\`, \`/for\`, \`/globe\`, \`/great-migration-map\`, \`/help\`,
  \`/instructors\`, \`/languages\`, \`/live\`, \`/paths\`) rode the tenant's DEFAULT OG card, so texting
  any of them produced a preview identical to every other page. Six also had a bare title and no
  description at all. Each now sets a unique title, a written description, and \`openGraph\` +
  \`twitter\` images via \`ogImageUrl()\`. The eleven allowlist entries are DELETED from
  \`check-page-reachability.ts\`, so the ratchet now fails any new public page shipping on the default
  card; only the three legal pages remain excused.
- ✅ Phases 1-7 + 5a-d (isolation, catalog, auth, enrollment, Stripe, prerequisites, CYOA,
  embeddings, pedagogy/trust, certificates).
- ✅ AI tutor (multi-agent + streaming + LangSmith + per-tenant + paid-only + isolation test).
- ✅ Maps: Commodity (Episode Origins), Growing Belts, Languages atlas, Civics (blue/red US map),
  **Great Migration** (green/black/red Pan-African map, 3 migration streams + Chicago/Harlem/
  Detroit/Vanport clickable feature cards, \`/great-migration-map\`), **map lessons**.
- ✅ Quiz answer-links; **markdown rendering** in lessons.
- ✅ Phase 8: instructor dashboard, feedback review queue, self-serve domains, per-season age-gate,
  assignments, live-streaming, brand directory, lead funnel, learning paths.
- ✅ Instructor profile + re-home all courses to **BAM** (\`seed:owner\`); admin **Roadmap** page.
- ✅ **Self-serve custom domains, Vercel automation** (\`feat/vercel-domains\`), a brand_admin
  attaching their **own** domain (e.g. \`theirschool.com\`) at \`/admin/domains\` no longer needs BAM: the
  app registers it with the Vercel project via the Vercel Domains API, shows the DNS records to set at
  their registrar, and a **"Check verification"** button polls status until it flips to ✅ Verified.
  \`<slug>.learn.witus.online\` subdomains are unaffected, the wildcard zone covers them instantly, so
  the app skips the Vercel API call for those. Degrades gracefully to the old manual flow if
  \`VERCEL_API_TOKEN\`/\`VERCEL_PROJECT_ID\` aren't set. Per-tenant cap of 5 domains. No migration.
- ✅ **Operator overview** (\`feat/operator-overview\`): an owner-only \`/admin/overview\` dashboard
  consolidating cross-cutting signals in one place: **open problem reports**, **new curriculum
  feedback**, **recent leads + enrollments** (each a headline number + a few recent rows + a link to
  the full page), and a **migration-status indicator** comparing migrations on disk
  (\`src/db/migrations/meta/_journal.json\`) against \`drizzle.__drizzle_migrations\` for the current
  database, surfaces "N applied / M on disk, run \`pnpm db:migrate:prod\`" instead of guessing
  whether prod is behind. Degrades gracefully (shows latest-on-disk only) if the bookkeeping table
  can't be read. No migration; reuses existing tenant-scoped query helpers.
- ✅ **Learner dashboard** (\`feat/student-dashboard\`): a signed-in learner's stats + profile hub
  at \`/dashboard\`: current/best **streak**, lessons completed, **recall accuracy**, **quiz average**,
  a 7-day activity strip, earned **credentials** (each links to \`/verify/[token]\`), XP/level + badges
  (shown only when the tenant's gamification flag is \`full\`), and inline **profile editing**
  (reuses \`/api/profile\`). Reuses \`getLearnerDashboard\` + a new \`getLearnerStats\`; no migration.
- ✅ **Cohorts** (\`feat/cohorts-open\`): private classes for live class management (home-school #1):
  **any signed-in user** (not just brand admins) creates a **cohort** at \`/cohorts\`, invites
  students by email (one-time link; falls back to a copyable link if Mailgun isn't sending), and
  manages a **roster** at \`/cohorts/[id]\` showing **● here** for anyone currently present on
  \`/live\`. Students accept at \`/join/[token]\` and land on \`/live\` enrolled. Tenant-scoped tables
  \`cohorts\`/\`cohort_members\`/\`cohort_invites\` (migration 0029). **Changed 2026-09-20:** creating a
  class now takes an adult teacher or admin, and a class can have several teachers (see "Classes are
  run by adult teachers" above).
- ✅ **Family** (\`feat/cohorts-family\`): a read-only parent view (Model A of the hybrid: kids keep
  their own accounts). From a cohort roster, a teacher **invites a parent** by email per student
  (\`/api/cohorts/[id]/guardian-invite\`); the parent accepts at \`/family/accept/[token]\` and sees, at
  **/family**, read-only **course progress**, **grades** (recall + quiz), **credentials**, and
  **live-class attendance** for **their linked child(ren) only**, gated by \`isGuardianOf\` on every
  per-child read. Attendance is derived for free from the \`/live\` presence heartbeat (a cohort member
  seen present on a day is marked attended that day, no separate check-in flow). Tenant-scoped tables
  \`guardians\`/\`guardian_invites\`/\`cohort_attendance\` (migration 0030). Model B (parent-managed
  sub-profiles for kids too young for their own account) ships in \`feat/family-model-b\`.
- ✅ **Kid login, avatar + PIN** (\`feat/kid-login\`, on \`feat/family-model-b\`), a **per-child
  parent choice** of how a managed child signs in: None / Email / **Avatar+PIN**. Young kids with no
  email sign in **themselves** at **/kids** (also linked "I'm a student" from \`/login\`): enter the
  class **class code** → tap their **animal avatar** → enter a **4-6 digit PIN** → land on their OWN
  \`/dashboard\` (their own low-privilege session). Privacy: the screen never lists children, a bad
  class code reveals nothing (generic "class not found"; the avatar grid only appears for a valid
  code). PINs are **scrypt-hashed** (salted, constant-time compare, never plaintext) and
  **rate-limited** per child (5 wrong tries → 5-min lock). Session minted by a dedicated Better Auth
  plugin endpoint (Option A, no password login exposed to normal users). Parent controls live on
  \`/family\`; the teacher enables/rotates a cohort's class code (\`/api/cohorts/[id]/class-code\`).
  Adds \`user_profiles.login_method/avatar_key/pin_hash/pin_set_at\`, \`cohorts.class_code\`, and a
  \`kid_login_attempts\` table (migration 0032).
- ✅ **Recording batch** (\`feat/change-course-instructor\`): the in-app audio recorder is now
  embedded **inside** the teleprompter overlay (with a lesson picker), so you can read the
  auto-scrolling script and record at the same time (the overlay used to hide the record buttons).
  **Pause/Resume** (\`MediaRecorder.pause()\`) lets a course be taped across several sittings, not one
  take; paused time doesn't count toward duration. **Download to device** saves the take locally as a
  safety net if upload fails. Uploads get **readable Cloudinary names** (\`witus/recordings/<course>/
  <lesson>\`, \`witus/uploads/…\`, \`witus/images/…\`) via a \`public_id\` instead of random ids, so assets
  are findable. Upload failures now surface **Cloudinary's actual error** instead of a generic
  "Upload failed" (config-fix guidance in user-task 43).
- ✅ **iOS audio playback fix** (\`fix/ios-audio-playback\`): recorded lessons are WebM/Opus, which
  **iPhone/iPad Safari can't decode** (errored on iOS 16; played fine on Android). The player now
  requests an **MP3 rendition** from Cloudinary (\`f_mp3\`, cached after first play) for audio, so
  lessons play on every device, and the remaining-time readout is now accurate (WebM lacked duration
  metadata). \`playableAudioSrc()\` in \`src/lib/media.ts\`, unit-tested.
- ✅ **Teach page lesson numbering:** the instructor lesson list now labels each lesson with its
  **"Module N · Lesson M"** position (module order from \`course_modules\`, lesson order within its
  module), so a lesson a learner reports by number ("Module 2, Lesson 7") is easy to find on the
  manage-course page. \`teach/[courseId]/page.tsx\` + \`lessons-manager.tsx\`.
- ✅ **Change course instructor** (\`feat/change-course-instructor\`): an admin (owner / brand_admin)
  can reassign a course to a different instructor from **Course settings** (validated + slug-collision
  guarded, ensures the new instructor has a username; no migration). \`/teach\` now shows admins
  **every** course on the brand with an \`instructor:\` byline, so a course bylined to a stale seed
  instructor (\`@witus-health\` / \`@trade-faculty\` / \`bam\`) is reachable to fix. Bulk data fix for the
  existing bylines: \`pnpm reassign:instructor --apply\` (user-task 42). Also the root-cause fix for
  "changes didn't persist" when the logged-in account didn't match the course's seed instructor id.
- ✅ **Teacher Help Center** (\`/help\`): searchable in-app teacher guide (fuzzy search over
  task-oriented how-tos: courses, lessons, recording, pricing, publishing, live, quick-recall,
  feedback, sharing). Linked from the menu + Teach page. (help-documention.md)
- ✅ **Active recall** (\`feat/active-recall\`, stacks on \`feat/course-experience\`): per-lesson
  **Quick-recall** cards: click-to-reveal answer + "I got it / Missed it" **self-grade**
  (\`lessons.recall_content\` + authoring in the lesson editor). Grades land in \`recall_attempts\`;
  the teacher course page shows **recall accuracy** (in-lesson signal vs quiz). Migration 0022.
- ✅ **Check-yourself self-grading + history** (\`feat/reveal-self-grading\`): every inline
  \`:::reveal\` **Check yourself** card (1,045 across the catalog, the FAA course's end-of-lesson
  checks included) now offers the same "I got it / Missed it" self-grade as the quick-recall cards;
  fixed at the COMPONENT level, so it covers every course at once. Grades reuse \`recall_attempts\`
  with **no migration**: reveals store a negative, prompt-hashed \`prompt_index\` (identity survives
  reorders; sign discriminates check vs card, \`src/lib/reveals.ts\`), verified server-side against
  the lesson body and attributed to the ACTIVE learner (act-as safe). Signed-out reveals still work
  (sign-in nudge, never an error); offline grades queue in the outbox and sync on reconnect, as now
  do **lesson completions and instructor lesson edits** (both previously used a bare fetch and were
  silently dropped offline; they now fall back to the same outbox and replay on reconnect).
  \`/dashboard\` grows a **Check-yourself history** section: **review again** (spaced-recall assist,
  last-missed or stale-missed items), **recently missed** (with lesson links), and **miss-rate per
  course**. (check-yourself-tracking.md)
- ✅ **Course-experience batch** (\`feat/course-experience\`): **mark-complete** no longer jumps the
  page (flips in place + offers "Next lesson" on linear courses); **curriculum feedback** mirrors to
  the WitUS Inbox for the owner's courses + \`pnpm feedback:list\` CLI + each teacher sees only their
  own; **Report a problem** gains a **feedback** kind (bug/feedback/idea/other); **social-share
  tracking** (\`social_shares\` + \`/api/share\` + ShareButton) surfaced on the admin dashboard. Migration 0021.
- ✅ **SEO + mobile + admin-polish batch** (\`bundle/seo-mobile-admin-2026-07-01\`): **per-page
  social previews** (\`/api/og\` content-relevant cards, \`metadataBase\`, Twitter cards, course/lesson
  page OG + description, Course JSON-LD); **cross-promo picker** now lists all ecosystem apps (adds
  RideWitUS [flagged URL], Shop.WitUS, Field Reporter); **admin sub-pages** render cleanly in the
  sidebar shell; **mobile fixes** (DNS-table overflow, share-button squeeze).
- ✅ **Course-admin suite** (\`bundle/course-admin-suite\`): subscription **billing frequency**
  (monthly/annual) driving the Stripe interval; **unsaved-changes** guard on course settings;
  in-app **problem reporter** (site-wide button → \`/admin/reports\` triage + WitUS Inbox mirror +
  \`reports:list\`); **category management** (\`/admin/categories\` add/rename/delete + settings picker);
  **admin dashboard** (\`/admin/dashboard\`, learners, enrollments, completions + learner roster).
- ✅ **RAG auto-index + report bulk-resolve** (\`feat/rag-autoindex-and-report-bulk\`): publishing a
  course now **auto-reindexes its embeddings** (a non-blocking \`after()\` hook, so chat-with-sources
  and CYOA routing stay current without the manual "Generate embeddings" click), with a **staleness
  badge** on the instructor tools when lessons are edited after publish; **bulk-resolve** on
  \`/admin/reports\` (checkbox-select a batch of reports and close/triage them in one action, clearing
  the false backlog of already-fixed items).
- ✅ **Assessment guardrail** (\`feat/rag-autoindex-and-report-bulk\`): a two-layer check that a \`:::reveal\`
  self-check can't quietly break. **Structural** (\`pnpm check:reveals\`, a CI ratchet): flags a
  malformed / indented / placeholder / answer-equals-question card that would render as dead prose and
  never grade. **Semantic** ("Audit reveals" on the instructor tools): the AI judges whether each
  card's answer is actually supported by its lesson, advisory only (never a build gate).
- ✅ **Assessment FIT guardrail** (\`feat/assessment-fit-guard\`): the same two-layer split, widened
  from "is this card well formed?" to "is this the right WIDGET for this content?", the mismatch
  learners kept reporting one course at a time (a typed fill-in on a civics date, a typed open-answer
  drill on interpretive history, a check-yourself question left as prose). **Deterministic**
  (\`pnpm check:assessment-fit\`, a ratchet in \`pnpm lint\`): four rules that are runtime facts, not
  opinions, since options now re-shuffle on every attempt: an explanation or option naming a screen
  POSITION ("the first option is wrong") describes an order no learner saw; a typed drill whose every
  accepted answer is a bare number is a closed-set fact multiple-choice tests better; a
  \`**Check yourself**\` question left in prose grades nothing and records nothing. 59 files
  grandfathered with per-rule ceilings that may only fall. **Semantic** ("Audit assessment fit" on
  the instructor tools): the AI judges quiz vs exercise vs reveal per lesson, advisory only. Rules
  measured against the catalog before shipping, so the noisy candidates (long free-text answers,
  accept-list size, proper-noun answers) were rejected rather than allowlisted into uselessness.
- ✅ **AI-course assessments, wave 2A** (\`content/assessment-gaps-wave-2a\`): the three AI-literacy
  courses shipped with lessons but no graded assessment, so a learner could finish them and be
  measured on nothing. \`ai-literacy\` gains its final (40 pooled, serving 10, passing at 80),
  \`ai-l1-advanced-prompting\` three section quizzes with the third doubling as its final, and
  \`ai-l2-detecting-ai\` four section quizzes plus a final. Tier-0 spec throughout: pools serving 5
  or 10, \`shuffleOptions\` on by default, and \`explanation\` + \`sourceLessonSlug\` on every question
  so a wrong answer points at the lesson that teaches it.
- ✅ **The future-work index survives a file rename** (\`bundle/assessment-and-tooling-2026-08-30\`):
  \`item_key\` is the join column for \`future_work_notes\`, and the 2026-08-26 date-prefix rename of
  every planning note had quietly broken the generator that derives those keys, hidden only because
  the committed output predated the rename. The next \`pnpm gen:future-work\` would have thrown, then
  emitted **zero** She Did the Work subjects, then renamed every subdirectory key and orphaned every
  note filed against the old one. One \`undatedName()\` helper, applied before any name-based logic,
  plus a test forbidding a date prefix in any key. Also fixed alongside it: \`check:citations\` was
  reading registered courses with a regex over one seed script, so it saw ~138 of 261 and reported
  the unstaged backlog as 131 when it is 232.
- ✅ **Two accessibility courses, private and free** (\`content/accessibility-courses\`): the first
  courses to ship under \`visibility: "private"\`, held back deliberately rather than published
  unvetted. **Deaf America: Language, Schools, and the Record** teaches history, culture, linguistics
  and law and **teaches no signs**, because every usable sign-media dataset bars a paid course. Black
  ASL is its centre, and the finding that carries it inverts the obvious story: the segregated Black
  schools kept teaching in sign while white schools practised oralism, so Black signers were later
  found to use MORE traditional and standardised forms, not fewer. Milan 1880 is taught as the
  mechanism of that split rather than as background. **Blind and Low-Vision America: The Code, the
  Schools, and the Record** is deliberately not the same course with the nouns swapped: braille is a
  code, not a language, so it goes to the War of the Dots, the schools, credit, and the law. Both
  state their author's standpoint in lesson one, flag per source whether a Deaf or blind author or
  organisation wrote it, and teach contested claims as contested with the holders named. Both are
  **free by decision**, both audit at **zero findings**, and both wait on a co-author before any
  public flip. What each course REFUSED to print is the part worth keeping: two unverified
  segregation averages were cut rather than shipped, and the blind course dropped two court cases
  entirely rather than characterise holdings it could not read.
- ✅ **A course can appear in more than one category** (\`feat/multi-category-courses\`, migration 0062):
  a course keeps one primary category and may add up to five more, so a course that honestly belongs
  to two subjects is found under both without being duplicated. The primary still decides curriculum
  order, the share card and the course graph; the extras only add places the course is found. One
  helper decides what a valid list is, and the seeder, the course settings form and the category
  admin all use it, so a course is never listed twice in one category, including after a category
  rename that would otherwise have collided with its primary. The new filter stays inside the tenant
  condition, with an isolation test covering every sort order.
- ✅ **Who Built the Blood Bank: Charles Drew, the Research, and the Record** (\`content/drew-blood-bank\`,
  **Culture & History**, **private until vetted**, no series code): the first course built under the
  course-brief rule, and the coverage search changed what it is for. \`who-gets-the-credit\` already
  corrects the death myth, so this course teaches the work: the Presbyterian bank with Scudder,
  *Banked Blood* (1940), Blood for Britain, and the Red Cross pilot of early 1941, where the NLM record
  shows Black donors were **excluded first and segregated only after**. Built from NLM *Profiles in
  Science* and six digitized Drew Papers documents, with quoted passages checked against page images.
  It corrects four popular claims (invented blood banking, first director, resigned in protest, the
  death myth) and files five open questions as research checks rather than guessing, including who
  actually directed that first Red Cross bank. 10 teaching lessons, 5 section quizzes and a final,
  305 questions; \`pnpm audit:course who-built-the-blood-bank --spec\` reports zero findings.
- ✅ **Course-code tracks are three letters, and the guard can finally see them all**
  (\`chore/series-code-policy-2026-09-19\`): a track tag was one letter, so every series in the
  catalog shared the same 26 tags and the same letter meant different things in different series
  ("S" was Science in CREDIT and "She Did the Work" in DIDWORK). Tags are now three letters a learner
  can guess from the track name: STORY-TRU3, CREDIT-SCI1, DIDWORK-SHE2. The same pass fixed a hole
  underneath it: the seed registry read a loop-registered course's series fields as null, so
  \`check:series-codes\` had never seen **23** of the catalog's coded courses, two of which were
  shipping a lettered badge with **no track name** to explain it. Both are now named. And a
  **private course carries no code at all**, because a code is a promise about where to start in a
  series that no learner can see.
- ✅ **Six courses from the uncredited-work research** (\`content/uncredited-courses-2026-09-20\`,
  all **private**, all free, none carrying a series code): Denise Scott Brown
  (\`the-partner-and-the-prize\`), George Hunt (\`notes-made-by-mr-george-hunt\`), Emmy Noether
  (\`who-may-teach\`), Candace Pert with Frieda Robscheit-Robbins (\`what-the-citation-records\`),
  Zitkala-Šá (\`whose-name-is-on-the-score\`) and the six ENIAC programmers
  (\`who-were-the-computers\`). **Every one went through the course-brief rule first**, and the
  briefs changed the answers: three subjects became sections of shared courses rather than courses of
  their own, and five entries in the research file turned out to be **wrong** and are corrected in
  the courses that replaced them (the Noether story is wrong in four places; the "forged signature"
  behind the Leyster story is unsupported; Chien-Shiung Wu received **zero** nominations for the
  prize she is said to have been denied). Two courses are the first to use additional categories.
  Each course's central open question is filed as a research check rather than guessed, and two
  courses are held for a community reviewer with the authority to change or cut any part. 125
  lessons and roughly 2,000 questions between them, every one auditing at zero findings.
- ✅ **Course text that never enters the repository** (\`feat/local-private-courses\`): a course built
  from a book the owner owns can be held for private study but not published, and pushing to GitHub
  IS publishing, so \`visibility: "private"\` protected the app and not the text. Such a course now
  lives in \`content/private-courses/*.json\`, inside the gitignored tree, seeded by
  \`pnpm seed:local-private\`, with nothing tracked importing it. The safeguard is enforced rather
  than remembered: a guard in \`pnpm lint\` fails the build on any file there that git tracks,
  catching a forced \`git add\` before it is ever committed, with **no allowlist**, and the seeder
  refuses to run at all under the same condition. It does not license copying, and the directory's
  own README says so.
- 🔜 **Sentry error monitoring** (\`feat/rag-autoindex-and-report-bulk\`, wired, DSN pending → task 208):
  crash-grade signal (real stack traces, grouping, alerting) alongside the existing home-grown admin
  error reports. Server/edge/client init is **inert until \`SENTRY_DSN\` is set**, so it ships dark;
  \`onRequestError\` tags the request host (how tenants resolve) and a \`beforeSend\` scrub reuses
  \`redactSecrets\` so no learner email or magic-link token ever leaves for the vendor.
- ✅ **Uptime health check** (\`feat/health-endpoint\`): \`GET /api/health\` is the endpoint an uptime
  monitor (Better Stack) should poll instead of the homepage, which can serve a cached 200 while Neon
  is down. It runs \`select 1\` on every request: **200** \`{"ok":true,"checks":{"db":"ok"}}\`, or **503**
  with \`error:"database_unreachable"\` / \`"database_timeout"\` (4s cap, so a hung DB fails fast instead
  of holding the request open). Public and unauthenticated, so the payload carries nothing else, and
  the **caught error is never echoed**: a Neon failure routinely embeds \`DATABASE_URL\` with its
  password, so only a fixed reason token is returned and the error goes to Sentry instead.
  Deliberately **tenant-agnostic** (no tenant resolver), so an unknown host or a \`*.vercel.app\` URL
  cannot read as down. \`force-dynamic\` + \`Cache-Control: no-store\`. No migration.
- ✅ **Signed-out redirect instead of a dead-end 403** (\`fix/signed-out-login-redirect\`): \`/family\`,
  \`/cohorts\`, and both report pages guarded with \`requireUser()\`, which calls \`forbidden()\`, so a
  signed-out visitor following a bookmark or a shared link got a bare **403** with no way forward
  (\`NEXT_HTTP_ERROR_FALLBACK;403\` in the logs, which also paged the uptime monitor on every hit),
  while every \`/teach\` page redirected to \`/login\` for the identical condition. Pages now use a new
  **\`requireUserPage()\`** that redirects to \`/login?next=<the page they wanted>\`, so the magic link
  returns the learner where they were headed; \`requireUser()\` keeps returning **403** for API routes
  and the role guards, because redirecting \`/api/admin/*\` would hand the admin UI's \`fetch\` an HTML
  page to parse as JSON. The path comes from an \`x-pathname\` request header stamped in \`proxy.ts\`
  (request-side only, query string deliberately dropped), and every \`?next=\` goes through
  **\`safeNextPath()\`** so absolute, protocol-relative, backslash and control-character values can
  never turn the sign-in page into an open redirect. Adds a **branded \`app/forbidden.tsx\`** (Sign in
  when signed out, Back to home when signed in, and it never names the resource, tenant, or role),
  replacing Next's unstyled fallback. 18 tests in \`tests/signed-out-redirect.test.ts\`, including a
  source guard that fails if any \`(tenant)\` page reaches for the API-shaped guard again. No migration.
- ✅ **Standards growth funnel** (\`feat/standards-growth-funnel\`): turns the (already all-51-state)
  standards alignment into a discoverable SEO funnel. The **sitemap** now lists one indexable URL per
  jurisdiction THIS tenant is aligned to (plus the finder, the matrix, courses, and explore), so a
  teacher searching "<state> standards" can land on the page that answers them. A reusable, tenant-
  scoped **coverage badge** ("Aligned to published standards in N states and Washington, D.C.") now
  leads the finder and appears on \`/explore\` and \`/platform\`: a true, checkable claim that renders
  nothing when a tenant backs no mapped state. All 28 standards isolation tests still pass.
- ✅ **More TpT state-civics packets** (\`feat/tpt-more-state-packets\`): the four highest-population
  states now have printable, standards-grounded units built (California, Texas, Florida, New York, on
  top of Indiana / Illinois / Arizona), each drawn from its cited course with a standards file grounded
  in that state's real codes via \`pnpm standards:for\`. Also recorded the missing packetDir for the
  who-has-the-power and what-they-built units, and folded the new states into the State Civics Bundle.
  Packet files are gitignored; \`/admin/tpt-plan\` now lists them as built.
- ✅ **TpT packet preview + PDF + inline edit** (\`feat/tpt-packet-pdf-and-more-states\`): each built
  packet on \`/admin/tpt-plan\` gets a "Preview / download PDF" button opening a branded, print-ready
  view (Learn.WitUS header/footer + the tenant accent, one packet file per page). Download is the
  browser's Save-as-PDF (print-isolated so only the packet prints), you can edit any section inline
  with a live preview, and "Save to file" persists a fix back to the local markdown. Because the packet
  files are gitignored (not deployed), this is a LOCAL-dev tool: it reads the filesystem and shows an
  honest empty state where the files aren't present. Plus more state packets (Ohio, Georgia, North
  Carolina, Michigan).
- ✅ **TpT state packets, tier 3** (\`feat/tpt-state-packets-tier3\`): Pennsylvania, New Jersey, Virginia,
  Washington, and Tennessee civics units (orders 18-22), each standards-grounded against that state's
  real codes via \`pnpm standards:for\`. 16 of the highest-population states now have a printable unit;
  the two bundles move to 23/24 and all five join the State Civics Bundle.
- ✅ **TpT state packets, tiers 4-5** (\`feat/tpt-state-packets-tier4\`, \`feat/tpt-state-packets-tier5\`):
  twelve more civics units, each standards-grounded via \`pnpm standards:for\`. Tier 4 (orders 23-28):
  Massachusetts, Missouri, Maryland, Wisconsin, Colorado, Minnesota. Tier 5 (orders 29-34): South
  Carolina, Alabama, Louisiana, Kentucky, Oregon, Oklahoma. The two bundles move to 35/36 and all
  twelve join the State Civics Bundle. 28 of the highest-population states now have a printable unit.
- ✅ **TpT state packets, tier 6** (\`feat/tpt-state-packets-tier6\`): Connecticut, Utah, Iowa, Nevada,
  Arkansas, Mississippi civics units (orders 35-40), each standards-grounded via \`pnpm standards:for\`.
  The two bundles move to 41/42 and all six join the State Civics Bundle. 34 of the highest-population
  states now have a printable unit.
  plain-language **\`/roadmap\`** (what's live / building / exploring, recruiting-gated, own OG card,
  linked in the footer) drawn from \`src/lib/public-roadmap.ts\`, separate from this owner-only detail.
  Plus a verify pass: \`/explore\` polish confirmed done (map OG, in-place episodes, no S2/S3), Indiana
  civics superintendent-change confirmed accurate, and a mobile fix (family gradebook report table now
  scrolls in its own box). Cloudinary audio upload + FAA m2-review re-seed + instructor-URL reassign
  remain OPERATOR steps (config / DB), not code.
- ✅ **TpT bundles 41 + 42** (\`feat/tpt-bundles-41-42\`): the last two products in the plan are BUILT, so
  all 42 now have a packet. A bundle is a compilation of already-built units, so its two mechanical
  pages are GENERATED by a new \`pnpm gen:tpt-bundle-standards\` straight from \`src/lib/standards\`, the
  same data behind the public finder: a **manifest** of members with the codes each one carries, and a
  **combined standards page** quoting every code verbatim, deduped per jurisdiction (one code claimed
  by three members is ONE standard the bundle covers). Nothing is retyped, so a bundle cannot claim a
  code the catalog does not carry. **State Civics Bundle** (34 units): 171 standards across 34 states.
  **Black History Through Place** (Green Book, Great Migration, What They Built): 145 standards across
  36 states. Cover, teaching guide, attribution, and listing are hand-written per packet. Also a
  correctness fix found while verifying: order 6 and bundle 42 pointed at \`great-migration-and-the-world\`,
  but that packet is drawn from the 12-lesson \`great-migration\` course (verbatim lesson titles, and its
  own alignment page cites the Indiana USH codes that only \`great-migration\` claims), so the plan was
  reporting a disjoint standards set for it. Packet files stay gitignored. No migration, seed, or deps.
- ✅ **LMS UX batch** (\`bundle/lms-ux-2026-07-01\`): **upload hardening** for the 100MB Cloudinary
  cap (shared chunked \`uploadToCloudinary\` + size guard; recorder live-size + auto-stop; "Stripe
  not configured" banner); **teacher catalog** (\`/teach\` fuzzy search + status filters + bulk
  publish/unpublish/reprice + quick toggle); **learner progress groups** on \`/my-courses\`
  (in-progress / not-started / completed). Backlog from this batch: **social sharing**
  (share school/course/module) + **mobile-first** pass + admin sidebar shell.
  **Now also in this bundle:** **social sharing** (ShareButton on school/course/lesson, native
  sheet on mobile, Copy/X/LinkedIn/Facebook/Email fallback); **admin sidebar shell** (persistent
  nav rail + mobile hamburger, replacing the flat card grid); **responsive site menu** (header
  collapses to a hamburger drawer on small screens, mobile-first.md).
- ✅ **Course-tooling suite** (\`bundle/course-tooling-2026-07-01\`): **outbound-link click tracking**
  (privacy-light \`link_clicks\` counter + \`/api/link/click\` tracked redirect + teacher "Link usage"
  panel); **cross-promotion, 3 disclosed/opt-in ways** (per-course "Related WitUS tools" card,
  \`:::tool\` lesson callout, category→ecosystem catalog chip, WitUS-branded hosts only); **live
  admin course-picker** (attach a live session to a course, tenant-safe on fan-out); **in-app
  lesson recording** (offline-first audio: MediaRecorder → IndexedDB → queued Cloudinary upload →
  auto-attach + mark recorded). Migration 0020.

- ✅ **Media verification** (\`feat/admin-media-verify\`): owner-only **/admin/media**, the third
  review list beside Citations and Source checks, and the one that covers what neither of those can.
  Every uploaded **image, video, audio file and document** is registered in the tenant-scoped
  \`media_assets\` table (migration **0049**) with its **provenance triple** (credit, rights status,
  source) and reviewed **before its course goes live**: the card renders the real asset, not a
  filename, because whether a scan is legible or a caption matches the picture cannot be checked from
  a spreadsheet. **A rejection requires a note**, and media whose rights read \`unknown\` cannot be
  approved at all, the same discipline the citation board enforces. The top of the page says how many
  are pending, approved and rejected, and **which courses still have media waiting**. Register an
  upload by POSTing to \`/api/admin/media\`; decisions go to \`PATCH /api/admin/media/[id]\`, which 404s
  a foreign-tenant id rather than redirecting. Pure clearance logic in \`src/lib/media-verify.ts\`
  (\`isCourseMediaCleared\`), unit-tested plus an isolation test.

- ✅ **Review context, "where in the course is this?"** (\`feat/review-lesson-context\`, **no
  migration**): every review surface was asking for a judgment call on a fragment cut out of its
  lesson. Citations showed a bare APA string and asked whether it supports *what the lesson claims*;
  Source checks asked about a hedge without showing the sentence that hedges; Media showed a picture
  with no sight of the lesson it illustrates. A decision made blind is worse than none, because it
  **closes** the item and nobody looks again. All four boards (**/admin/citations**,
  **/audit/citations**, **/admin/research**, **/admin/media**) now name the course and lesson, link
  straight to it, and quote the lesson's own words where they can be found honestly:
  **citations** get the sentence carrying the in-text citation, computed by \`pnpm gen:citations\` so
  the registry still reads no database at request time (137 of 883; the rest list sources without
  in-text citations and get the link alone rather than a guessed sentence); **source checks** get an
  optional hand-recorded \`lesson\` + verbatim \`quote\`, **verified against the live lesson on every
  render** so a check whose hedge was rewritten out of the course says it is stale (12 of 20 located
  from evidence printed by the new \`pnpm locate:research-checks\`; the other 8 name group labels like
  "pricing: market anchors" and stay unlocated); **media** gets the prose either side of the
  \`:::figure\` line, which is the argument the picture stands in for. Isolation: the lookups go
  through \`ScopedDb\` and filter \`tenant_id\` on lessons **and** courses, so a slug this school does
  not host resolves to **no link plus a sentence saying why**, never a link into another brand's
  catalog; an ambiguous slug links to nothing, matching \`getCourseByIdOrSlug\`. The auditor board
  feeds the lookup from the same groups that already encode the grant, so it cannot widen it.

- ✅ **Connection graph** (\`feat/admin-connection-graph\`, **no migration**): owner-only
  **/admin/graph**, which answers the two questions a 180-course catalog cannot answer by scrolling:
  *what is this course connected to*, and *what is connected to nothing?* **Derived at request time**
  from live rows, never stored, so there is no regeneration step to forget and no stale copy to
  distrust: a course added or a prerequisite set in \`/admin/paths\` a minute ago is already in it.
  Edges come from \`course_prerequisites\` (required, solid + arrow; recommended, dashed + arrow) and
  the \`ENTITIES\` registry (a shared person/case/law/concept, labeled with the entity's name);
  color and clustering come from the course's category. Two views: an **ego-centric radial** picture
  of one course on rings by tie strength, and a **whole-catalog** view clustered by category rather
  than scattered into a hairball. Deterministic trigonometry, **no \`d3-force\` and no new
  dependency**, so the same course draws identically every load and a screenshot is comparable
  between sessions. The other half, and the more useful one, is the **orphan and weak-link report**:
  unconnected published courses, single-thread courses, **category islands**, entity coverage
  (including entities inert because fewer than two courses resolve), one-way recommendations, and
  **dangling entity references** (an \`ENTITIES\` course slug matching no course here), which nothing
  else in the app catches. The report is also the accessibility path through the drawing: the SVG is
  \`aria-hidden\` and every node and edge it shows is a link in the tables under it. Pure, DB-free
  graph builder in \`src/lib/course-graph.ts\` with a unit suite; reads go through
  \`ScopedDb.listPrerequisiteEdges()\`, which scopes **both** ends of every prerequisite to the tenant.
  **Entity links move on deploy, not on save** (the registry is code), and the page says so.
  Semantic/CYOA edges (ring 4) are **not shipped**: the similarity match is lesson-grained, so the
  course-level rollup rule is a visible judgment call, and the underlying query only sees courses
  that opted into cross-course CYOA. It ships when that rule is decided and can be labeled.

### Platform backlog
- ⚪ **Add RideWitUS to cross-promotion when it's public**: it's intentionally omitted from
  \`src/lib/ecosystem.ts\` because it isn't registered in the canonical \`gemini/witus/lib/products.ts\`
  yet (don't assert a guessed URL). CHECK BACK: once RideWitUS is registered there / goes public,
  add its real \`slug\` + \`href\` + \`tagline\` to \`ECOSYSTEM_PRODUCTS\` so it appears in the cross-promo picker.
- ✅ **UI/UX overhaul**: north star **active-practice / mastery** (Duolingo + Brilliant + Khan).
  Decisions locked: home = **Direction B (mastery dashboard)**; lesson loop = **one idea → drill →
  coach → next**; gamification = **light layer now** (streaks/goal/mastery), **XP + badges Phase 2**,
  **leaderboards/leagues = per-tenant toggle**; accent = **per-tenant + disciplined**, feedback
  colors **constant** (green/amber/red/orange), tone **warm/encouraging, per-tenant dial**.
  Phases 0-2 **done** (prototypes; mastery dashboard + lesson shell + primitives; XP/badges +
  gamification flag + accent bar + searchable glossary). **Phase 3a done** (CourseCard w/ progress,
  my-courses grid, weekly leaderboard). **Phase 3b done** (course-page syllabus + instructor
  dashboard restyle). **Phase 3c done** (login card + schools cards + skip-to-content link; lang/alt/
  labels/aria/focus-visible verified). **Only remaining:** final **accent/tone values** (deferred to
  BAM) + any deeper a11y polish. The active-practice redesign is essentially complete. BAM likes CentOS.
- ✅ **Accessibility / WCAG**: global \`:focus-visible\` ring + \`prefers-reduced-motion\` shipped;
  labeled copy controls; \`role=status\` aria-live form feedback. Remaining: full contrast audit +
  a comprehensive keyboard/screen-reader sweep across every surface.
- ✅ **Offline support (PWA)**: conservative per-origin service worker (network-first navigation +
  \`/offline\` fallback; cache-first hashed assets; API/cross-origin never cached), tenant-aware
  \`/manifest.webmanifest\`, and a \`NEXT_PUBLIC_DISABLE_SW=1\` kill-switch. Test on a preview first.
  A stale-deploy \`ChunkLoadError\` (an old tab requesting a chunk hash the new build removed) now
  auto-recovers with a one-time, loop-guarded hard reload (\`ChunkErrorReloader\`, in the root layout).
- ✅ **Offline lessons (pages + media)**: "Save for offline" caches the lesson **page itself**
  (HTML + RSC payload, via \`src/lib/offline.ts\`'s \`witus-pages-v1\` Cache), its audio/video
  (\`witus-media-v1\`), **and the JS/CSS the page needs to render** (\`witus-assets-v1\`), plus the
  **next lesson**, so tapping "Next" keeps working offline. YouTube-style embeds still can't be
  cached (noted in-UI).
- ✅ **Pick exactly what goes offline**: a checkbox per lesson inside its collapsible section, a
  **select-all per section** (indeterminate when partial), a course-level select-all, and a sticky
  action bar with "Download selected (N)" / "Remove selected" + live progress. Locked lessons are
  never offered. The one-click "save whole course" path is preserved next to the syllabus heading.
- ✅ **Downloads manager (\`/downloads\`)**: everything saved on this device, grouped **course →
  section → lesson**, with **remove at every level** (lesson, section, course, "Remove all") and
  storage used (\`navigator.storage.estimate()\`). Reachable from the **header nav** (Account ▾ →
  Downloads, desktop *and* the mobile drawer), \`/dashboard\`, the **course page** (next to the
  save-for-offline controls, once that course has something saved), \`/offline\`, and the per-lesson
  saved state. Deliberately outside the \`(tenant)\` group so it makes **no DB/session
  call** and works with no network. Backed by an **offline manifest** (localStorage) mapping a
  cached path → course/section/lesson titles, since the Cache API only stores URLs; it's a hint
  layer, and \`reconcileOffline()\` treats the cache as truth (stale entries pruned, orphaned pages
  still shown + removable), so the UI can't claim a download that isn't there. Shared media is
  refcounted, removing one lesson never deletes audio another saved lesson still uses.
- ✅ **Offline actually works now (bug fix)**: the service worker was **never registering**:
  registration was attached to \`window\`'s \`load\` event from inside a \`useEffect\` that usually runs
  *after* \`load\` has already fired, and the error was swallowed by an empty \`.catch()\`. Downloads
  still wrote to the Cache API, so the UI went green while nothing existed to serve them,
  airplane mode gave the browser's own "no connection" page. Registration now happens immediately
  when the document is already complete; \`savePage()\` throws on a non-OK response; a save is only
  reported after it's **read back out of the cache**; and every "saved" affordance is gated on
  \`navigator.serviceWorker.controller\` (an **Offline diagnostics** panel on \`/downloads\` shows it).
  Verified end-to-end in real Chrome against a **killed server**, not just typechecked.
- ✅ **You can now FIND your downloads** (\`feat/downloads-link-inbox-mirror\`): \`/downloads\` shipped
  working and then sat there **unlinked from the nav**, which is the same as not shipping it. It's now
  in **Account ▾ → Downloads**, one \`accountItems\` array feeds both the desktop dropdown and the
  mobile drawer, so it lights up on both, plus a **"Manage downloads"** exit on the course page next
  to the save-for-offline controls (only once that course has something saved, so it isn't permanent
  chrome). The nav item is a **real \`<a>\`, not a \`<Link>\`** (\`NavItem.hardNav\`): \`/downloads\` sits
  outside the \`(tenant)\` group precisely so the service worker can serve it with **zero network**, and
  a \`<Link>\` issues an **RSC fetch that dies offline**, on the one screen that exists for offline.
  \`tests/offline-nav.test.ts\` runs the **real \`public/sw.js\`** against a dead network and proves both
  halves: the hard navigation is served from the precache, and the RSC fetch a \`<Link>\` would have
  issued has nothing to serve. The **page itself stays ungated**, only the link is signed-in.
- ✅ **Read \`/admin/future\` on a plane** (\`feat/offline-admin-future\`): the Future classes & features
  board is 30-odd long proposals to *review*, which is reading you want to do without a connection. It
  now has the same **Save for offline** treatment as a lesson (page HTML + RSC payload + the
  \`/_next/static\` chunks it needs to actually **render**, a page cached without them dies with a
  \`ChunkLoadError\` the first time it's opened offline), and it lists on \`/downloads\` under **Saved
  pages**, its own heading, not a fake course. The offline manifest gained a \`kind\` discriminant
  (\`lesson\` | \`page\`) to make that honest; entries written by earlier builds still read as lessons.
  **It is the only authenticated page the app will cache, and the terms are strict:** it is cached
  **only on an explicit click** (never auto-saved), the button says in words that a copy of the page
  *including its notes* lands in this browser's storage unencrypted, **signing out deletes it**, and
  so does the next online page load under a different (or no) account, the purge sweeps both the
  manifest and the \`/admin\` path prefix, so a cleared manifest can't strand signed-in HTML on the
  device. \`requirePlatformOwner()\` is untouched: online the page is network-first, so the server gate
  runs on every visit. \`tests/offline-admin-page.test.ts\` drives the **real \`public/sw.js\`** over a
  dead network and proves the page *and its chunks* are served, and that sign-out revokes it while
  leaving the learner's saved lessons alone.
- ✅ **Notes written offline aren't lost, they queue and sync** (\`feat/offline-admin-future\`), the
  ideas happen on the plane, but notes are DB-backed, so a POST with no network just throws. There's
  now a general **offline outbox** (\`src/lib/offline-outbox.ts\`, localStorage) behind the
  \`/admin/future\` note form: write with no connection and the note is **queued**, shown as *waiting to
  send*, and posted automatically the moment the network is back, from whatever page is open, not
  just the one that queued it. The rule it enforces is **a queued write is never silently lost**: it
  survives a reload and a closed tab; it is only ever removed on a **2xx** or an explicit **Discard**;
  a **401** (session expired while it sat there) keeps it and retries after sign-in; a **400** keeps it,
  flags it, and shows the error with the text still on screen to copy out. Marking a note done still
  needs a connection (a queued toggle against a note that may not exist server-side yet is a good way
  to resurrect a closed one) and says so instead of silently reverting. The queue is deliberately
  generic, pointing report-a-problem or feedback at it is a \`kind\` string, not a rewrite.
- ✅ **Report a problem and lesson feedback work offline too** (\`feat/offline-outbox-everywhere\`),
  closes BAM's bug report in full: *"user should be able to submit comment, correction, question, bug,
  feedback, idea, other when offline and it syncs when back online."* All seven words now do. The
  moment you most want to file a bug is the moment the app is misbehaving, and "the network died" is
  one of the ways it misbehaves, while a learner reading a **saved-for-offline** lesson on a plane is
  exactly who spots the wrong date. Both forms now fall back to the **same outbox** instead of
  throwing the text away, and it was a \`kind\` string, as promised: \`bug|feedback|idea|other\` →
  \`POST /api/report\`, \`comment|correction|question\` → \`POST /api/courses/:c/lessons/:l/feedback\`.
  **The two payloads are kept distinct** (\`message\` vs \`body\`, the APIs' Zod schemas disagree) by
  deciding the endpoint and body **once, at enqueue time** (\`src/lib/outbox-kinds.ts\`); the flusher
  stays generic, with no \`switch (kind)\`, so the page a bug was seen on and the lesson a correction is
  about are **baked in** rather than re-derived from wherever the browser happens to be when the
  network returns. **Online behavior is unchanged**, a healthy submit goes straight to its API and is
  never routed through the queue. Pending items are **visible** (a "N waiting" badge on the collapsed
  Report button, pending rows in both forms, each with an honest status and a Discard), because
  someone who files a bug and sees nothing files it again. Signed-out reports queue and flush
  signed-out (\`/api/report\` takes anonymous reports); a session that expires mid-queue gets "sign in
  and it'll save", not a deletion. Tenancy is unchanged and unbreakable: no body carries a tenant (the
  Host decides, server-side), and items are stamped with their origin so a queued write can't be
  replayed against another brand. Verified against a **real killed server** (a real \`ECONNREFUSED\`,
  not DevTools throttling, which the last offline agent learned doesn't apply to the SW's own
  fetches) and across a real process restart. No migration.
- ✅ **Saved courses open offline, not "You're offline / Retry"** (\`bundle/learn-offline-fix-2026-10-16\`),
  BAM's report: *"saves courses offline but the UI says you're offline and Retry."* Saving only ever
  stored **lesson** pages, while learners start from the app's home screen, the catalog or the
  **course page**, none of which were saved, so every way in landed on \`/offline\`, whose only button
  went back to \`/\` and looped. Now saving lessons also saves **their course page** (once per course,
  removed with its last lesson, never listed as a download of its own); offline, the app's start URL
  \`/\` opens **Your downloads**; and \`/offline\` leads with a **Your downloads** link and a Retry that
  reloads the page you asked for, both working with **no JavaScript**. The service worker (now **v5**)
  serves a saved page's **HTML only** (it could hand a navigation the stored RSC data instead),
  prefers the fresh \`/offline\` copy over a months-old install-time one whose scripts were gone, and
  never answers sign-in, \`/dashboard\` or \`/admin\` pages from a cache (\`/admin/future\` excepted).
  When the **server is down** (a 5xx, like the 2026-10-17 database outage), a page you saved opens
  from your device instead of the error page; anything not saved still shows the real error.
  \`tests/offline-nav.test.ts\` runs the **real \`public/sw.js\`** over a dead network for each case.
- ✅ **The app works offline, not only saved lessons** (\`bundle/learn-offline-app-shell-2026-10-21\`),
  BAM's report after testing v5 on his phone: *"witus offline homepage should work and user should be
  able to navigate thru app and access offline courses with banner letting them know they're
  offline."* The service worker (now **v6**) keeps the **last copy of every public page you open**
  (home, catalog, course pages, help: up to about 150, the oldest dropped first, nothing over 1.5 MB),
  and precaches the **home page, downloads, offline and help pages** when it installs, so the installed
  app opens at \`/\` with no connection. It never keeps sign-in pages, anything you see only when
  signed in (dashboard, admin, teaching, family, cohorts, field log, my courses), checkout or billing,
  or a link carrying a token, and the copies are **deleted when a different person signs in or you
  sign out**, because they show whoever was signed in when they were opened. Offline, **every page
  shows a bar**: *"You're offline. Pages you've opened and courses you saved still work."* with a
  **Your downloads** link; links between pages keep working; and buttons that need the server (enroll,
  buy, notes, sign-in) say **"Needs a connection"** instead of spinning forever, while quiz attempts and
  lesson completions still queue and sync as before. A page you never opened still shows the offline
  page. Copies of pages can be out of date; the bar is the honest signal.
- ✅ **Pages you reach by tapping a link open offline too** (\`claude/project-thread-yefsbo\`). The
  first v6 only kept a page loaded in full, and most browsing in the app is taps, so many pages a
  learner had opened still showed the offline page. Now, after a tap, the service worker fetches the
  same page once more in the background and keeps it (at most once every ten minutes per page).
  **Course cards** on the home page, catalog, sales and instructor pages also link straight to the
  course's own address instead of a redirect, which the worker never keeps, so a course you opened
  from a card opens offline, and online the card skips a redirect. The same branch fixed the v6
  install, which never finished in Chrome because chunk paths like \`app/(tenant)/…\` were cut short.
- ✅ **Every email is mirrored to the WitUS Inbox, with the credentials stripped**
  (\`feat/downloads-link-inbox-mirror\`), only the pricing form mirrored before; magic-link sign-in,
  certificates, cohort invites and guardian invites left no record. The mirror now happens at the
  **chokepoint** (\`sendEmail\` in \`src/lib/mailer.ts\`), so an email added tomorrow is covered without
  anyone remembering to wire it up. **The security half is the point:** several of these emails *are*
  bearer credentials, the magic-link URL **signs you in**, \`/join/<token>\` grants **class
  membership**, \`/family/accept/<token>\` opens a **child's** records, so mirroring them verbatim
  would copy working credentials into a triage inbox. \`src/lib/email-redact.ts\` therefore strips every
  token-bearing URL from the mirrored body (**biased to redact when unsure**: unknown query-param
  secrets, token-redemption paths, token-shaped path segments, and anything unparseable), scrubs
  labeled raw secrets (PIN/password), and **never mirrors the HTML part** at all. \`/verify/<token>\`
  is deliberately **kept**, a certificate check is *meant* to be shareable. What crosses the boundary
  is **metadata** (recipient, subject, which email, tenant, timestamp, delivered/failure) plus the
  redacted body and the **routes** the stripped links pointed at, enough to answer "did the sign-in
  link go out?" without being able to use it. \`form_type\` is per kind
  (\`learn-witus-email:cohort-invite\`) so triage can sort. The mirror runs **after** the delivery
  attempt, no-ops when the Inbox is unconfigured, and is wrapped so it **can never fail a send**.
- ✅ **Media player: accurate webm timeline + read-along text.** MediaRecorder audio/video ships no
  duration header, so \`el.duration\` was \`Infinity\` and the native seek bar's "time left" was wrong;
  the player now seeks past the end once to make the browser resolve the real duration (single and
  multi-part). Audio/video lessons also keep their written \`textContent\` visible under the player, so
  the learner can read and follow along, not only the synced transcript.
- ✅ **Resume where you left off** (\`feat/resume-where-you-left-off\`): progress already recorded
  **skipping around** faithfully (\`lesson_progress\` is keyed on \`(user, lesson)\`, not a linear
  pointer), but a row was only written on **"Mark complete"**, opening a lesson and reading half of
  it wrote nothing, so the app couldn't tell "started and left" from "never opened". Resume then fell
  back to the *first incomplete lesson in course order*, which sent a learner who'd skipped ahead to
  lesson 20 back to their lesson-3 gap. Now: a **\`last_viewed_at\`** column (migration **0034**;
  deliberately NOT \`updated_at\`, which moves on any write, a quiz score is not a view) fed by a lean
  tenant-scoped **\`/view\` ping**; **\`src/lib/resume.ts\`**, the pure, unit-tested rule (last-viewed +
  unfinished → resume there · last-viewed + finished → roll forward · never opened → lesson 1); the
  **dashboard** Continue/Up-next follow it; and a **"Continue where you left off"** card on the course
  page **naming the lesson**. **\`watch_seconds\` is finally wired**, audio/video resumes mid-track
  (with a "Start over" escape), which matters most for FAA Part 107's 118 audio lessons. **Viewing is
  not completing:** \`completed_at\` alone still drives the %, sequential unlocking, and certificates.
  Recorded against the **active learner**, so a parent studying as a child resumes the *child*. Cheap
  on purpose (Neon egress): 30s server-side debounce + a client guard on the ping, one player write
  per ~20s and on pause/leave (never on the timeupdate tick), and the course page reads completion +
  last-viewed + positions in ONE query that *replaces* the old completed-ids query.
- ✅ **Sticky site header** (\`fix/ui-sticky-header-collapsible-future\`): the header now stays at the
  top on every (tenant) page (BAM: "header should be sticky … so it's usable"), so nav is reachable
  mid-way through a long lesson. A client shell (\`StickyHeader\`) owns the stuck-state shadow and
  publishes the measured height as \`--site-header-h\`; the lesson page's progress sub-header and the
  admin sidebar rail offset by it so the bars **stack** instead of fighting, and anchor jumps (skip
  link, \`/explore#map\`) get matching \`scroll-padding\`, scoped so \`/downloads\`, \`/offline\`, \`/kids\`
  and \`/embed/*\` (no site header) are untouched. The acting-as banner deliberately scrolls away: the
  "Studying as" switcher pinned in the bar already carries that signal.
- ✅ **\`/admin/future\` collapses** (\`fix/ui-sticky-header-collapsible-future\`): each group heading
  (She Did the Work, subject research, proposals, Mansa Gold, …) is now a native \`<details>\` with an
  item count, all collapsed by default except the first (the 1-item overview), BAM: "the list and
  scroll is too long". 40+ proposals scan as a screenful of headings; item cards, notes, and the
  saved-for-offline copy work unchanged (native \`<details>\` needs no JS).
- ⚪ **Resume for multi-part audio + embeds**: the position is remembered for direct-media
  audio/video only. \`MultiPartPlayer\` (a long recording split into parts) would additionally need the
  part index, and YouTube/Vimeo embeds expose no time to us without their iframe APIs. Not started.
- ⚪ **WYSIWYG + markdown editor** (CentOS) for lesson authoring in the dashboard.
- ✅ **Rich lesson media**: native audio/video files get a full player; YouTube/Vimeo/Google
  Slides/PDF auto-embed (\`toEmbed\`). Cloudinary upload UI is the remaining piece (URLs work today).
- ✅ **Media chapters + synced transcripts**: clickable chapter jump-markers + a transcript that
  follows playback (active segment highlighted, click-to-seek). Player ships; **populating** the
  \`audio_chapters\`/\`transcript_content\` data per lesson is the remaining content task.
- ✅ **Language vocab UX**: glossary is now searchable + collapsible (no more long scroll).
- ✅ **Login 403 fixed**: was Better Auth "Invalid origin" on brand domains; trustedOrigins is now
  dynamic per registered tenant. (Not Mailgun, that was a wrong early guess.)
- ⚪ **Magic-link lands on wrong tenant**: clicking the BVC sign-in link opens learn.witus.online,
  not bettervice.club. Diagnosis: link is generated from \`BETTER_AUTH_URL\` (learn.witus.online);
  \`rewriteOrigin\` swaps the verify host, but the post-verify redirect resolves against the base URL.
  **Hold** pending BAM's new WitUS-Online auth system (discuss its impact on this app first).
- ✅ **Profile edit UI**: instructors edit displayName/bio/avatar/links at \`/teach/profile\`.
- ✅ **Fee-aware pricing**: set Free / one-time / subscription + price, with estimated net-after-fees.
  ⚪ Lifetime teacher promo + marketing campaigns (\`plans/future/11\`).
- ⚪ Tenant-settings admin (flags) self-serve.
- ✅ **Growing Belts latitude bands**: starts with 3 commodities, toggle the rest on/off (show-all /
  reset-to-3), and overlapping bands **blend** (mix-blend multiply) with a key explaining the mixed
  colors. (\`GrowingBeltsMap\`.)
- ✅ **Gated specialization credentials** (\`feat/specialization-credentials\`): a *real* credential
  earned by finishing **shared core + one medium course + one subject course**, surfaced on the
  learner dashboard (earned + in-progress with the remaining courses) and, earned-only, on the
  /family child report. Definitions are committed typed course-slug triples in
  \`src/lib/specializations.ts\` (launch triples use the shipped catalog; plan 12's own courses get
  ADDED triples when built, never silent rewrites); award/progress is computed at read time from
  course_completions (no new table, NO migration), tenant-scoped in getSpecializations() and pinned
  by tests/specializations.test.ts. Each earned leg links to its existing /verify/[token] course
  credential. UI copy states it is an internal platform record, not an external certification. Since
  \`feat/path-certificate\` (2026-12-06, the first Platform item) an earned set also stores a path
  certificate with its own token and page; "earned" is still computed here.
  Plan: \`plans/future/12-documentarian-program.md\`.
- ✅ **My Field Log** (\`feat/field-log-schema\`): a per-user documentation-project workspace for the
  Documentarian program: projects with story **legs** (sites/nodes of a chain, e.g. cocoa farm → factory
  → corporate office), a **link-only capture log** + **consent ledger**, **crews** (co-owned projects),
  and **self-attest + peer-review** assessment against the Trusted Documentation Rubric. This branch ships
  the **schema** (6 tables, **migration 0025**) + templates-in-code + **access-scoped CRUD API**
  (\`/api/field-log/*\`). Tenant-scoped; media is **never hosted** (links only); consent stored at the
  minimum. Logistics (budgets/itineraries) hand off to **RideWitUS**, not built here. The
  **\`/field-log\` UI** (\`feat/field-log-ui\`) ships the project list + workspace tabs (checklist, legs with
  a **chain-mode** toggle, capture log + **consent ledger**, journal), **offline-queued mobile capture**,
  **JSON + print/PDF export**, and the consent/legal disclaimers. **Peer/teacher review**
  (\`feat/field-log-review\`) is built: **self-attest → \`in_review\`** opens a project to a **review
  queue**; peers/teachers score it against the **Trusted Documentation Rubric** (8 criteria + safety
  gate; trust pillars must be Met) → **endorsements** count toward the credential (≥2), shown on the
  project; plus in-app **reminders** (consent/back-up/overdue-leg). **Course hooks**
  (\`feat/field-log-course-hooks\`) complete the MVP: a **\`:::field-log <template>\` lesson callout** →
  \`/field-log/start\` deep-link → creates a project, and the **Trusted Documentation credential**
  (self-attest + 2 endorsements) is **surfaced** on My Field Log (a 🎖 group + per-card badge). The
  fuller **gated course-family credential** (core+medium+subject) stays backlog, building on this signal.
  Spec: \`plans/future/14-field-kit.md\`, rubric: \`…/16\`.
- ✅ **Field Log site tours** (\`feat/field-log-site-tour\`): legs can finally be **ticked visited** (the flag existed
  since migration 0025 with no way to set it): a checkbox per leg, queued offline and replayed, the leg's **notes** with
  lesson links, a **Directions** link, a visited count with a jump to the next stop, and \`PATCH\` for one leg (404
  outside its project). New **\`site-tour\`** template; checklists show template labels instead of prettified ids.
  \`pnpm field-log:import\` loads a prepared route (gitignored JSON only) as one project; first use, BAM's October
  2026 road trip in three versions. No migration.
- ✅ **Robust error UX** (\`feat/field-log-ui\`): route error boundaries now **route the user back into
  the app** (Home / My Field Log) AND **auto-report to an admin** (reusing the \`/api/report\` →
  problem_reports + WitUS Inbox pipeline) with a reference id. The Field Log client surfaces clear
  400/500 messages and reports 5xx; offline is handled separately (queued, not flagged as a bug).
- ✅ **WanderLearn embed API** (\`feat/embed-finish\`, supersedes \`feat/embed-api\`): a read-only,
  versioned, **API-key**-scoped public API (\`GET /api/v1/courses\` with \`limit\`/\`offset\` pagination,
  \`GET /api/v1/courses/[id]\`, and \`GET /api/v1/courses/[id]/lessons/[lessonId]\` for the **full lesson
  body/media**) so another app's backend (starting with WanderLearn, which is removing its own LMS)
  can render real lesson content. The tenant comes ONLY from the \`Authorization: Bearer <key>\`,
  never the host, never client input, via the \`tenant_api_keys\` table (**migration 0033**,
  sha256-hashed keys, raw key shown once). Brand-admin/owner UI to mint/revoke at **/admin/api-keys**.
  A chromeless **\`/embed/course/[id]\`** iframe view ships too (host-tenant-resolved, "Continue on
  Learn.WitUS" deep link out to the real course page). Every surface, footer, embed view, and every
  \`/api/v1\` JSON response, now carries the **educational-use disclaimer**
  (\`src/lib/disclaimer.ts\`); consumers are required to display it (see
  \`plans/wanderlearn-embed-integration.md\`, the consumer integration guide). DB-backed isolation
  tests cover the lesson endpoint too, incl. mismatched course/lesson pairings
  (\`tests/isolation/api-v1.db.test.ts\`).
- ✅ **Demo account** (\`feat/demo-account\`): "Try the demo" on the **Acme** tenant's login page
  mints a session for a **shared demo account** (a \`brand_admin\` on Acme ONLY, so a visitor can try
  teacher/admin surfaces, authoring, \`/teach\`, \`/live\`, \`/cohorts\`, never a platform owner, never
  another brand). A nightly **Vercel cron** (\`/api/cron/demo-reset\`, midnight UTC, Bearer \`CRON_SECRET\`
  guarded) wipes the demo user's Acme data and reseeds a small baseline (a couple of enrollments +
  completed lessons) so every visitor gets a fresh sandbox. Session mint reuses the kid-login plugin
  pattern (a real signed Better Auth cookie, not hand-rolled). No migration; three new **optional**
  env vars (\`CRON_SECRET\`, \`DEMO_VISITOR_PASSWORD\`, \`DEMO_VISITOR_USER_EMAIL\`), the feature stays
  dark until BAM sets them (see \`plans/user-tasks/62-demo-account-setup.md\` for the domain/env/seed
  steps).
- ✅ **Bundle SALES are live** (\`feat/bundle-sales\`, **migration 0039**). The app can now sell a
  bundle: two tenant-scoped tables (\`bundles\`, \`bundle_courses\`), \`createBundleCheckout\`
  mirroring the course flow, and a webhook branch that enrolls the buyer in EVERY member course
  idempotently (a Stripe retry never double-enrolls; access is granted per course so a later bundle
  edit cannot revoke it). \`/bundles\` and \`/bundles/<slug>\` are the buy surface (free bundles enroll
  directly, paid go to Stripe), \`/admin/bundles\` is the owner view, and \`pnpm seed:bundles\` creates
  the six proposed bundles UNPUBLISHED with the recommended price so nothing sells until BAM publishes.
  Tenant isolation is tested (a bundle 404s across tenants and never surfaces another tenant's course).
  Promos and ecosystem cross-promo (CentenarianOS, FlashLearnAI) already worked and are unchanged.
  **After merge: \`pnpm db:migrate:prod\`, then \`pnpm seed:bundles\`.**
- ✅ **Price-change check and warning** (\`src/lib/price-change.ts\`, no migration). A price is
  changeable from two places, \`/admin/pricing\` and a course's own settings form, and until now both
  saved silently, so a free funnel course could be made paid by a stray click and nobody would know
  what that did. One pure helper now classifies a proposed change (free to paid, paid to free, an
  increase or decrease, a one-time / subscription switch, or nothing material) and returns the
  consequences it actually carries: the cached Stripe price is cleared so the next checkout mints a
  new one, existing subscribers are NOT canceled or migrated by anything this app does, nobody is
  refunded a difference, and the new price is public the moment it saves. Both write paths refuse a
  material change without an explicit \`confirm: true\` and answer **409** with the warning list, so
  the guard survives a direct API call, and both UIs show that list plus the course's CURRENT
  ENROLLMENT COUNT before anything is written. An immaterial edit still saves in one click, because a
  warning that fires on everything gets clicked through. Learner side, the course page now states what
  is genuinely true at the point of decision: an active enrollment survives a later price change
  (\`src/lib/gating.ts\` checks enrollment before price, and no price path touches enrollments), with
  the subscription case worded honestly, since a deleted Stripe subscription does cancel that
  enrollment.
- ✅ **Bundle proposals + the bundle-sales gap** (\`src/lib/bundles.ts\`, on \`/admin/pricing\`).
  Six themed bundles (the full route series, Black History Through Place, Civics Essentials, the state
  civics collection, the two structural paths, and the global labor series), each with an APP price and
  a TpT price and a separate justification for each channel; app savings are computed live from the
  members' proposed course prices. Two capabilities were CONFIRMED already working: promo codes (Stripe
  coupons at \`/admin/marketing\`, applied at checkout, comparable to CentenarianOS and FlashLearnAI)
  and ecosystem cross-promo (both apps attachable to any course or category). The one gap is bundle
  SALES: the app cannot yet sell a bundle, because it is a payments feature with a prod migration and a
  webhook that grants paid access, so it is scoped as its own reviewed branch in \`plans/48\` rather
  than rushed. Prices are recommendations; nothing changes a live price.
- ✅ **Market comparison on /admin/pricing** (\`src/lib/market-comparison.ts\`, owner-only). Every
  competing product a price recommendation is reasoned against, with a clickable link, the price, the
  DATE it was gathered, and an honest alike/different pair for each. Written because the pricing page
  named comparisons ("well below Coursera's $39-79") that the owner could not see, click, or check,
  which made the reasoning unauditable at the moment it mattered. Three rules are enforced in the
  file's own contract: every price is a dated snapshot rather than a fact; nothing may reach a
  learner or a marketing page unverified (each entry has a matching \`price-*\` check on
  \`/admin/research\`); and \`different\` must be honest in both directions, including where the
  competitor is genuinely better, because a table where we win every row is useless for setting a
  price. Anchors also render per bundle. Seeded with the drone/360 vocational market (Drone Launch
  Academy, Pilot Institute, Udemy) plus the catalog-wide Coursera anchor.
- ✅ **Proposed pricing** (\`/admin/pricing\`, owner-only): a fair-and-competitive price
  recommendation for every course, in five tiers (Free, Foundation $9, Core $19, Premium $29,
  Certification prep $39), assigned by category with per-course overrides (US Civics 101 free as a
  funnel; the Green Book flagship and the two capstones at Premium; FAA Part 107 at Certification;
  single-state civics at Foundation). Shows current vs proposed side by side (current read from the
  catalog), and leads with the recommendation that the PRIMARY model be an all-access subscription
  (~$12/mo or $99/yr). Proposals only, nothing changes a live price, and no number is a revenue
  promise. Model + assignment in \`src/lib/course-pricing.ts\`.
- ✅ **Teachers Pay Teachers plan** (\`/admin/tpt-plan\`, owner-only): a ranked rollout plan for the
  TpT sales channel, ordered to optimize reach and conversion (free gateway first to buy followers and
  reviews, then high-intent state-civics units, then the differentiated Green Book flagship, then
  evergreen units, then bundles). Each row shows the recommended price and the course's REAL standards
  count (a genuine TpT selling point), pulled from the standards data. Packets live in
  \`plans/future-courses/tpt-packets/\` (gitignored, so the preview/PDF tool is local-dev only), and
  **all 42 are now built**: the free WOOP gateway, 34 state-civics units, four history/civics units,
  and the two bundles. Bundle pages 02 and 03 regenerate with \`pnpm gen:tpt-bundle-standards\`.
  Recommendations, not sales promises.
- ✅ **Per-audience landing pages** (\`/for/<audience>\` + a \`/for\` index): teachers, school leaders,
  parents, homeschool families, and community leaders each get a page written in their own terms,
  above the two general pages (\`/platform\`, \`/explore\`). Recruiting-tenant only, 404 on a white-label
  school, and reachable from BOTH the homepage and the Explore nav menu ("Who it's for"). One \`AudienceLandingContent\` type and one
  shared renderer keep them consistent; each audience is a small content file resolved by a dynamic
  route. **No invented stats, efficacy claims, testimonials, or prices** (the type file states the
  rule): the pages lean on what is now genuinely verifiable, the real per-state standards alignment,
  cited courses, shuffled quizzes, the parent view, kid login, cohorts, the AI tutor, and the
  no-signup demo. The homeschool page asserts no state's requirements; the community page carries the
  "communities educating themselves" heritage generally and points to the catalog's cited history
  courses for specifics. Still notes: the Teachers Pay Teachers course packets.
- ✅ **Unvetted courses, "Coming soon"** (\`feat/unvetted-coming-soon\`, **migration 0041**): a nullable
  \`courses.vetted_at\` records that the platform owner personally reviewed a course. NULL = unvetted,
  and the migration deliberately does **not backfill**, so every existing course reads as unvetted the
  moment it runs (that IS the bulk "move them all to Coming soon" request). An unvetted course keeps a
  **public, indexable landing page** (title, description, the standards it meets, its own OG card and
  Course JSON-LD, and a **"notify me when this course opens"** email capture), because that page is what
  teachers and schools shop on. The course **behind** it is closed: no lesson list, no lesson titles, no
  media URLs, no price, no enroll button. Full access is **owner OR the course's own instructor OR
  anyone with an existing enrollment** (un-vetting must never revoke access from someone mid-course,
  least of all someone who paid); invited auditors are the one seat left to build (plans/52 §5).
  Discovery surfaces (catalog, home, search, category counts, instructor pages, **sitemap**, which now
  lists per-course URLs at all) **include** unvetted courses, badged; lesson-routing surfaces
  (cross-course CYOA \`match_lessons_global\`, the api-v1 lesson reads) **exclude** them, because routing
  a stranger into a closed lesson is a dead end. Vetting is **owner-only** and the API takes a
  **boolean**, never a client timestamp; bulk **Mark vetted / Mark unvetted** plus **vetted/unvetted**
  filters ride the existing \`/teach\` bulk mechanism (no new endpoint). Notify-me signups reuse the
  existing \`leads\` funnel (\`leads.inquiries\`, so no second table and no extra migration), are mirrored
  to the WitUS Inbox as \`learn-course-notify\`, counted on the course's own manage page, and read in
  full at \`/admin/leads\`, which is now an **interest dashboard**: a demand board counting distinct
  people by **course**, by **learning track** (\`series_slug\`), by **bundle** (anyone waiting on any
  course the bundle contains) and by **source** (so "wants this course" reads apart from "asked about
  pricing"), each line linking to its own filtered list. Filters are plain \`searchParams\` on a GET
  form, like \`/academic-standards\`, so every view is shareable and printable, and
  **\`/api/admin/leads.csv\`** exports exactly the current filter, one row per person, for pasting into
  an email tool. Filters resolve only against the requesting tenant's own courses and bundles, so an
  id from another school selects nobody. **Vetting a course does NOT auto-email its waiting list**
  (BAM's decision): the list is his to mail when he chooses.
- ✅ **Invite-to-audit** (\`feat/course-auditors\`, **migration 0042**): the last open seat in plans/52.
  The owner, or a course's own instructor, invites an email from the course's \`/teach/<course>\` page;
  the invitee follows a link, accepts, signs in with that address, and can then **read every lesson of
  that ONE unvetted course** while everyone else still sees the public "Coming soon" page. The gate
  needed no restructure: \`canSeeUnvettedContent\` already took an \`isAuditor\` flag, so the whole
  feature is a new \`course_auditors\` table plus resolving that flag in the two places that compose it
  (\`canSeeUnvettedCourse\` and \`loadCourseView\`). A **pending** invite grants nothing: only
  \`accepted_at\` opens the course. Grants are per **tenant** and per **course**, matched by user id OR
  the invited address, so an auditor of course A is a stranger to course B and a grant in one school
  can never open a course in another. **Auditors are READ-ONLY, and that is the load-bearing half**:
  no enrolling, no certificate, no progress, and **no recorded quiz or recall attempts**, enforced in
  every write route (quiz, recall, progress, submission, enroll, complete), so a reviewer clicking
  through a quiz to check its wording never moves that quiz's statistics or any dashboard average
  built on them (the same reasoning as the quiz-integrity rule). The UI never offers a control that
  can only fail: the course page shows a review notice instead of an enroll button, the lesson page
  hides mark-complete, recall and assignment submission, and the quiz renders every question with
  "this quiz is not scored". A grant confers **nothing once the course is vetted**, so a forgotten
  invite is not free access forever. Revoke is one click and takes effect on the next request.
- ✅ **Platform + demo landing pages** (\`feat/platform-demo-landing\`): two public marketing pages,
  shown only on Learn.WitUS itself (\`tenant.flags.recruiting\`, 404 elsewhere so a white-label school
  never advertises the platform underneath it): **\`/platform\`** pitches Learn.WitUS as a product for
  prospective school operators (own domain, cited/media-rich courses, live classes + cohorts, parent
  view, kid login, AI tutor); **\`/demo\`** explains the shared **demo teacher account** on the
  **Acme Academy** demo school (try every teacher/admin feature, no signup) and that its data
  **resets nightly at midnight**, with a **"Launch the demo school →"** button. The demo school's URL
  is resolved at request time from \`tenant_domains\` (\`getDemoSchoolUrl()\` in \`src/db/queries/demo.ts\`),
  never hardcoded, preferring the primary non-local prod host, falling back to any prod host, then
  (dev only) \`acme.localhost\` on the dev port; if none exists yet the button degrades to a "not
  published yet" note instead of a dead link. Linked from a new **Demo** nav item, the home page's
  recruiting block, and the ecosystem footer. No migration.
- ✅ **The standards finder honors \`?course=\` without a state** (\`fix/standards-course-without-state\`):
  every course page (and every "Coming soon" landing page) links to \`/academic-standards?course=<slug>\`
  under "See the full standards detail for this course", and that URL used to land on the generic state
  chooser, which **ignored the course param entirely**. Someone who asked "where does THIS course count?"
  got a list of 51 states. It now renders a **course-scoped picker**: the jurisdictions where that course
  actually carries standards, each card showing the course's own totals (mapped / full / partial /
  frameworks), busiest first, headed by "N standards across M jurisdictions", plus an honest line about
  the mapped jurisdictions where this course claims nothing. Every card links on with \`?state=..&course=..\`,
  and the state view's back links now return to the course picker rather than dropping the filter, so the
  reader stays filtered end to end. A **cross-state dump was deliberately not built**: that is what
  \`/academic-standards/matrix\` already is, and this page's job is the per-state filing.
  **Tenant scoping is unchanged**: \`getAlignedCourses\` is still the only boundary, and the course is
  resolved against \`coursesIn(scopeAlignments(...))\`, so an **unknown slug, another brand's slug, and a
  slug with no mapping are indistinguishable** (all resolve to nothing). A slug that does not resolve does
  **not 404 and does not silently show unfiltered results**: the finder renders with a visible "showing
  every course, that filter was ignored" notice, because a dropped filter a reader cannot see is how a
  wrong number gets filed with a state. \`generateMetadata\` names the course in the title, description,
  and OG card for the new view; a repeated param (\`?course=a&course=b\`) can no longer 500. New pure
  helpers \`standardsHref\` / \`courseJurisdictions\` plus 5 isolation tests. No migration.

## Content
- 🔧 **STORY-PER1 Monodrama I: Writing the Solo Piece, rebuilt from sources forward** (\`feat/monodrama-writing-rebuild\`,
  no migration). BAM, 2026-12-26: "492 approved, yes to all, start the build". Eighteen lessons on the approved packet
  (task 489) and brief (task 492), the old slugs kept: two complete public-domain pieces read in full (Strindberg's The
  Stronger, Browning's My Last Duchess), five modern plays described only from their producers' records, Archer and
  Aristotle quoted from Gutenberg, the Oral History Association's consent and review rules borrowed and said to be
  borrowed, the old runtime rule replaced by four producers' figures with no rule drawn, Lerman's Critical Response
  Process beside the two reader questions, a Module 3 quiz and a final added (rubric D2), objectives on every lesson,
  a 15-term glossary through the shared seeder (which now writes an authored course's glossary), and the first per-lesson
  standards map (Indiana 11-12 RC.1, RC.3, RC.13, W.3, W.4). Still to come: the Common Core RL and W codes once each
  adopting state's text is checked, the careers section once BAM answers task 494, the Tier A uploads with task 310,
  BAM's read of the PDF, then his reviewer.
- ✅ **TASTE-02 BVC Taster: Coffee, rebuilt on its approved sources** (\`feat/bvc-taster-coffee-rebuild\`, no
  migration; merged 2026-12-17 as 0ad8f9a9 and seeded in place, held; citations regenerated the same day). BAM, 2026-12-17: "yes start
  the coffee taster rebuild". Same 24 lessons, slugs and eight flights, rewritten on the approved packet and tasting
  addendum: cupping to SCA Standard 102-2024 and the four Coffee Value Assessment forms, with the old 100-point form
  taught as history; brewing on the SCAA Golden Cup Standard and Liang et al. (2021), whose findings replace the old
  "bitter means over-extracted" table; water against the 2009 and 2024 standards, with the minerals dispute given both
  ways; storage from Smrke et al. (2022); Kona, Jamaica Blue Mountain and Colombian origin law; both fair trade minimums,
  dated. Lesson 3 is now a recap of How to Taste Anything (option b). Folmer and Lawless and Heymann are no longer
  cited. 35 seeded quiz questions kept exactly as they were (prompt, option order, answer), 16 retired because no
  approved source supports their prompts, 27 sourced questions added; objectives on every lesson and a 33-term
  glossary. The Wine and Chocolate Tasters' credential tables now say the SCA issues the Q Grader license. Still to
  come: BAM's read-through (task 477), releasing the old pre-method hold the production row still carries, then vetting.
- 🔧 **TASTE-00 BVC Taster: How to Taste Anything** (all six modules merged 2026-12-17, the last three as 378bc739,
  no migration; held and unpublished). BAM, 2026-12-16: "create the taster course first"; the
  sources packet was approved 2026-12-17 (task 471). The method under every Taster, taught with foods and soft drinks:
  what the course is and the real credential titles (lesson 1), taste, smell by two routes and astringency as touch
  (2), the tongue map's history from Hänig's 1901 thresholds to Boring's 1942 replot (3), a five-taste calibration set
  (4), and what smell-training research shows (5), with three flights, two key-terms lessons, three quizzes and a
  glossary. Free, not age-gated, series position 00. A1 (Pires et al. 2020), a source added during writing, was approved
  by BAM the same day ("A1 approved"), and BAM read modules 1 to 3 in the PDF reading copy and approved them (the D4
  read-through for those lessons). Modules 4 to 6, written 2026-12-17 on BAM's go: color, price and labels (6), a fair
  tasting (7), why trades built flavor vocabularies (8), the sensory standards and panels (9), the grid, the defended
  note and the triangle test with a luck table (10), and a capstone (11), with flights 4 to 6, a cumulative review and a
  final check; 23 glossary terms, seeded on the 2026-12-17 deploy. Still to come: vetting. BAM, 2026-12-17,
  "yes to option b": the Tasters assume this course, each keeping its lesson 1 and Flight 0 and recapping the
  physiology with a link here, starting with the Coffee Taster's rebuild.
- 🔧 **Rubric v1.7 lint gates: AI tells, lesson objectives, standards per lesson** (\`feat/lint-rubric-v1-7\`,
  migration \`0085_lesson_objectives\`, applied by \`migrate-production.yml\`). From the IMS review of the Speedway course
  (2026-11-16). \`pnpm check:ai-tells\` (gate D4) ratchets the blog's stock-phrase list per course against a baseline
  (629 hits in 140 courses that day). Lessons may carry objectives and success criteria (gate D10), shown above the
  lesson as "After this lesson you can"; \`pnpm check:objectives\` requires them on every course added after the
  2026-11-16 baseline. Standards claims may name lesson slugs per course (gate D6); \`pnpm check:standards --per-lesson\`
  reports where every course stands and requires it of new courses. No existing course was remapped.
- 🔧 **REST-05 Belmont Beach and the City's Water: Assigned, Claimed and Contested**
  (\`bundle/rest-05-belmont-2026-11-01\`, no migration; after merge run \`pnpm seed:courses:prod\`, after task 381's seed;
  the new course stays private and held). BAM approved plan 95 on 2026-11-01. A 26-lesson site course on the
  Indianapolis beach the city formally opened for Black residents in 1936, read from the 2024 National Register
  nomination (listed 2026 as "Belmont Beach," SG100013298), the state review board's record and the NPS theme
  study, plus US case cards (Gary, Anacostia, Swope Park and *Kansas City v. Williams*, Coney Island, Highland Park,
  Rainbow Beach moved from REST-03, Glen Echo, Gwynn Oak, St. Augustine). The land was the city's: never called
  Black-owned. Drownings and the 1964 Monson acid with content notes, no images; Fairground Park, Belle Isle and
  Biloxi written and held for BAM's decision. Held until the Friends of Belmont Beach have had about three weeks to
  review it (user tasks 388 to 391). REST-06 (international) parked as research first; the old capstone is REST-07.
- 🔧 **A Place of Our Own: Black Resorts, Retreats and Vacation Towns (REST), started**
  (\`bundle/rest-series-start-2026-11-01\`, no migration; after merge run \`pnpm seed:courses:prod\`; the new course
  stays private and held). BAM approved the series brief (plans/94) on 2026-11-01 with all ten recommendations.
  REST-00 is \`where-we-rested\`, retro-coded, with its Idlewild boundary increase settled as 2010 (NRIS 09001062) and
  the 1921 Lot Owners Association claim re-sourced as two disagreeing accounts (research check
  \`wwr-idlewild-lot-owners-association\`); the Green Book route course's Winks Panorama point now uses 1928 and
  shows 1925. REST-01 **Fox Lake: Indiana's Lake of Its Own** (22 lessons, six beats: Then, Built, Who decided,
  Now, Next, Write) is built from the 2001 and 2026 National Register nominations, the Indiana Green Book MPDF,
  the 2022 state marker and the NPS theme study; the 1930 Marion lynching appears with a content note and no
  images; no living private person is named; one cleared image (Indiana Album clubhouse, NoC-US) awaits upload.
  Held until the Fox Lake Preservation Foundation has had about three weeks to review it (user tasks 381 to 384).
  Briefs for REST-00 to REST-04 in \`cloud-briefs/rest-NN/\`; REST-02 to REST-04 not built.
- 🔧 **Work.WitUS guides: the Work.WitUS help tutorials as a seven-course series** (\`bundle/workwitus-guides-2026-11-01\`;
  NO migration; after merge run \`pnpm seed:courses:prod\`, then vet and Make public each course). BAM's
  decisions in contractor-os task 25: every guide, one course per guide, one series, public, BAM as the
  instructor. WORK-01 Contractors (14 lessons), WORK-02 CrewOps (12), WORK-03 Finance (9), WORK-04
  Equipment (7), WORK-05 Data Hub (3), WORK-06 Settings and Billing (3), WORK-07 Blog (8): 56 lessons in
  the new "Using Work.WitUS" category, converted from the gitignored contractor-os markdown with routes
  checked against Work.WitUS main and the Travel, Academy and CentenarianOS references removed. Left out:
  the travel guide (RideWitUS's curriculum), the "Getting Started" guide (it described CentenarianOS),
  the wearables and recipes lessons, and the Academy, Teaching and Coach folders (not Work.WitUS). No
  quizzes yet (follow-up). Then Work.WitUS points its Help, home and dashboard links at the courses.
- 🔧 **Two teacher-facing self-contradictions in the standards data, settled by re-fetching the rule**
  (\`fix/standards-claims-and-contradictions\`; NO migration, no seed). Both were found by the MONEY-04
  author, who correctly refused to guess at the fix. Neither is a bug in the app; both are pages a
  teacher can read where the file disagreed with itself, which under the standards rule is worse than
  a gap.
  **West Virginia said in one place that a code does not exist and claimed it in another.** The
  Appendix A framework's header stated that under the current rule (126CSR44D, filed 8 July 2024,
  effective 1 July 2025) SS.C.38 and SS.C.39 do not exist, while the Civics framework carried a
  claimed SS.C.38 entry with verbatim text. **Settled by re-fetching WVBE Policy 2520.4 from the
  \`&alt=1\` Word URL** (the PDF at the policy URL is a 59-page scan with no text layer), and the
  evidence points both ways at once: the rule contains exactly thirty-seven SS.C codes and stops, so
  SS.C.38 is not a code; and the text filed under it is printed verbatim as **Appendix A item 9**. So
  the standard is real and the catalog does reach it, and only the locator was retired. The claim was
  **moved, not deleted**, three of the ten Appendix A items are now claimed (7 partial, 8 full,
  9 partial), and the rejection it originally superseded stays in \`notClaimed\` recording both moves.
  **Illinois had two Financial Literacy rejections that contradicted each other**, one describing the
  current \`SS.9-12.EC.FL\` numbering and one asserting a six-standard strand in which FL.6 is
  insurance and FL.2 is claimed. Merged into one entry that tells the whole history in order, and the
  merged entry says the uncomfortable part out loud: the Economics framework still carries 2017-coded
  \`SS.EC.FL.2.9-12\` and \`SS.EC.FL.4.9-12\` entries, so **Illinois currently shows the same teaching
  twice under two editions of the same strand**. That is deliberately not patched here, because
  moving those two entries means re-reading the whole 2017-cited half of the file; it belongs to the
  open research check \`il-social-science-2022-edition\`, which stays open.
  **A second, independent extraction of the ISBE PDF** reproduced FL.1 through FL.9 and returned both
  the document's single-S code typo (\`S.9-12.EC.FL.2.\`) and \`SS.9-12.EC.FL.6. No standard.\`
  character for character, so both are ISBE's quirks and not ours.
  **Reported and deliberately NOT fixed**, because only the personal-finance strands were re-fetched:
  West Virginia's SS.C entries outside Appendix A, where the fresh fetch shows the current SS.C.28
  carrying the supply-and-demand text this file files under SS.C.25; and Illinois's SS.CV, SS.EC,
  SS.G, SS.H and SS.IS codes, which still cite the 2017 document. Both already have research checks
  and both stay open.
- 🔧 **Two housing standards claimed that were fetched and then lost** (\`fix/standards-claims-and-contradictions\`;
  NO migration, no seed). A research sweep on 2026-08-28 fetched Oklahoma's and Pennsylvania's
  housing standards the same day MONEY-06 (\`housing-decisions\`) shipped, but its report never
  reached the authoring agent, so the course went out claiming Texas, Georgia and Illinois and not
  these two. **Both documents were re-fetched from the publisher on 2026-08-29 before anything was
  claimed**, per rule 1: a saved transcription is not a fetch. Both matched the saved text exactly.
  **Two new frameworks, and neither state had one, which is why they could be created safely.**
  \`ok-personal-financial-literacy\` (Oklahoma Academic Standards for Personal Financial Literacy,
  Grades 7-12, 2024, implementing the Passport to Financial Literacy Act of 2007) and
  \`pa-personal-finance\` (final-form 22 Pa. Code Chapter 4, Appendix F, approved by the State Board
  on 12 September 2024). Oklahoma files personal finance outside its social studies standards and
  Pennsylvania had no personal finance standards at all before 2024, so neither state's existing
  frameworks could have carried these codes.
  **Three codes. OK PFL.10 partial**, because the standard's own sentence on comparing renting and
  buying is met end to end while three things its objectives name are not taught: a menu of housing
  options matched to needs and wants, a lease's grace period, late fees and utilities, and the fixed
  against adjustable-rate mortgage distinction. **PA 17.3.9-12.J full**, the cleanest housing match
  in any state's framework, and unusually clean for a structural reason worth recording: the K-2,
  3-5 and 6-8 cells of that row are each printed "Intentionally blank", so it is a high-school-only
  expectation with no younger-grade ladder behind it. **PA 17.6.9-12.D partial**, because it pairs
  home purchases with higher education and this catalog teaches nothing about paying for college;
  the gap is named in the entry rather than rounded away.
  **Two rejections rewritten as superseded rather than deleted**, one per state, so a teacher can
  see what changed: Pennsylvania's old "Personal finance and most of the Economics framework"
  heading predated Appendix F existing, and Oklahoma had no personal-finance rejection at all
  because it had no personal-finance framework. Oklahoma's new one names all thirteen unclaimed
  standards and, more usefully, splits them into not-taught and not-yet-analysed.
- 🔧 **Cash Flow, and When the Money Actually Moves** (\`content/money-03-cash-flow\`,
  **Money & Property**, **MONEY-03**; NO migration, **re-run \`pnpm seed:courses\`**). The third
  course in the \`personal-money\` series ("Your Money, and Who Decides"), from
  \`plans/future-courses/money-and-property/2026-08-27-15-personal-finance-track-research.md\` §4.1.
  **The research brief said budgeting is a section and never a course, and it was right**: budgeting
  has no mechanism, no decision-maker and no recourse, so this catalog's read-the-rule method has
  nothing to bite on and forcing it would fabricate a grievance. Cash-flow TIMING is the better
  subject BAM asked for instead, because every part of it is written down: **when money arrives** is
  the Expedited Funds Availability Act and Regulation CC, **when it leaves** is one sentence of the
  Uniform Commercial Code, **how often you are paid** is a state statute with a number in it, and
  **when a benefit arrives** is a published rule keyed to a birth date.
  **The course teaches no budgeting technique at all**, on the record: no envelope method, no
  percentage split, no advice about what to spend, what to pay first, or how large a buffer to hold.
  Not-advice is stated in prose in three separate lessons, per the \`surplus-funds-basics\` posture,
  because \`cert-disclaimer.ts\` covers affiliation with a certifying body and not advice.
  **The spine, in the order it is taught.** A **business day** is ten enumerated dates in
  12 CFR 229.2 and a **banking day** is the open part of one, and the course sets that list beside
  the eleven legal public holidays of 5 U.S.C. 6103(a) to show that **June 19 is in one and not the
  other** (checked against the GPO's own CFR text on 2026-08-28). Then the **cut-off hour** floors at
  229.19(a), 2:00 p.m. staffed and noon at a machine, taught as floors rather than as the answer, so
  the course prints no national cut-off. Then the schedule itself: 229.10's next-day categories and
  the minimum availability amount, 229.12's second business day and its fifth for a nonproprietary
  machine, 229.13's six exceptions and the five-field notice each one owes, and 229.14's separate
  interest clock. Then **U.C.C. 4-303(b)**, "in any order", worked arithmetically: the same four
  payments against the same opening balance produce **one** insufficient-balance item smallest first
  and **three** largest first, which is also the count that opens Regulation CC's repeated-overdraft
  exception. Then **U.C.C. 4-201(a)**, the sentence that explains the whole availability schedule and
  is not in Regulation CC: a deposited credit is **provisional**, so the six exceptions read as six
  reasons to distrust an advance and 4-214(a) supplies the charge-back. Then the rails, sorted by
  push against pull and collect against pay. Then the arithmetic that surprises people: **52, 26, 24
  and 12**, with biweekly and semimonthly differing by two paychecks a year and breaking in opposite
  directions. Then 29 CFR 778.106 presuming a regular pay day without setting its frequency, two
  worked payday statutes rather than a fifty-state table, and 20 CFR 404.1807's three birth-date
  brackets with a substitution rule that moves a payment **earlier**.
  **The recourse lesson is the one that separates a breach from the rule working as written**:
  229.18(d) requires a bank to give its availability policy to **any person** on request, 229.16(c)(3)
  bars fees for overdrafts an unnoticed case-by-case delay caused where the check was good, and
  229.21 carries damages and a one-year limit, while posting order carries no schedule, notice,
  reason or remedy and is answered with 12 CFR 1030.11(a) measurement instead.
  **Every external figure was read on 2026-08-28 and carries that date IN the lesson**, including
  the thresholds in force from 1 July 2025 ($275, $550, $6,725) and the 229.21 damages, all taught
  as figures 12 U.S.C. 4006(f) will move again. 6 sections, 18 teaching lessons, 6 section quizzes
  (63/66/62/62/63/67 serving 5) and a 51-question final serving 10, for **434 pooled questions**,
  54 reveal cards, and **zero findings** from \`pnpm audit:course cash-flow-timing --spec\`.
  **Three personal-finance rejections converted**, all in frameworks that already existed: TX
  §113.49(c)(2)(A), GA SSEPF2 (element (e) alone, with Georgia's budgeting stem expressly refused),
  and LA C.14.b. Each rewritten as superseded rather than deleted, and the LA entry also repairs a
  dangling "see the entry below" the MONEY-01 pass left pointing at nothing. **Six research checks
  filed.** Deliberately **not** in \`STAGED_COURSES\` yet.
- 🔧 **Taxes, and the Money Taken Before You See It** (\`content/money-05-taxes\`,
  **Money & Property**, **MONEY-05**; NO migration, **re-run \`pnpm seed:courses\`**). The fifth
  course in the \`personal-money\` series ("Your Money, and Who Decides"), from
  \`plans/future-courses/money-and-property/2026-08-27-15-personal-finance-track-research.md\` §4.8. Registered at the
  END of the seed shorthand loop rather than in numeric position, because MONEY-07 was authored in
  parallel against the same array.
  **The spine: the tax system takes your money before you see it, pays some people more than they
  paid in, and holds exactly those people's money longest.** It is NOT a filing tutorial. The
  teachable object is **26 U.S.C. 6402(m)**, a sentence that delays the refund of any return
  claiming the earned income credit or the refundable child credit and nobody else's, where both
  named credits are by statutory design conditioned on earned income at the lower end. A gate, in
  statute, with a named affected class, which is the shape \`financing-without-access\` teaches as a
  procedure and \`the-county-committee\` teaches from the federal side.
  **The grammar of the withholding statute is the opening move.** 26 U.S.C. 3402(a)(1) puts the duty
  on the EMPLOYER, not the worker, so the first encounter most people have with the tax system is a
  subtraction they did not authorise. Two deductions sit on one pay statement under two different
  chapters, and only chapter 24 is credited back under 26 U.S.C. 31(a)(1), which is the sentence
  that makes a refund the return of an overpayment rather than a gift. 26 CFR 31.3402(f)(5)-1(a)
  supplies the small pleasure of a regulation recording its own history: it names Form W-4 and notes
  that it was previously the Employee's Withholding **Allowance** Certificate.
  **The hardest rule in the track is the one this course lives under, and it is demonstrated rather
  than asserted.** Brackets, standard deductions, credit amounts, phase-outs and program income
  limits all reset annually, so the course asserts none of them; where a figure appears it carries
  its tax year, its publisher and the date it was read. The demonstration is **26 U.S.C. 24(a)**,
  whose own printed text says one thousand dollars while the amount in force is set by temporary
  amendment. If the statute's own operative sentence can be stale, a summary table in a lesson has
  no chance, which is why the course teaches a four-step lookup method instead.
  **Free filing turns out not to be a program with a rule.** IRS Free File is a public-private
  partnership whose terms sit in a memorandum of understanding, and Article 3.1 sets the annual
  income limit as a target of making **approximately 70 percent of taxpayers eligible**, which is a
  percentile in a private contract rather than a policy figure. The lesson gives that limit twice
  with two dates for exactly that reason. VITA is an outgrowth of the Tax Reform Act of 1969 with
  its matching grants made permanent at 26 U.S.C. 7526A, and the number worth carrying out of it is
  the gap: roughly **67 million tax units eligible against about 1.6 million returns filed**. Direct
  File is quoted from Treasury's 2 October 2025 report to Congress, including its Step 2 suspension
  sentence, and the course states **no present-tense status** for it at all.
  **The last section is why this belongs in THIS catalog.** The IRS does not collect race, so the
  audit disparity had to be MEASURED rather than read off: Elzayn et al. (QJE 140(1), 113-163, 2025)
  imputed race by Bayesian Improved First Name Surname Geocoding and calibrated it against North
  Carolina voter records carrying self-reported race, at a 47 percent unique match rate over about
  2.5 million matched records, and partial identification is why the answer is a range, **2.9 to 4.7
  times**, rather than a headline number. GAO-24-106126 supplies the mechanism, and it is the
  cleanest one in the series: the no-change rate counts an unanswered notice as a change, so
  selecting on that metric selects for non-response, and nothing in the chain mentions race.
  **It gives no tax advice**, said in prose in three separate lessons per the \`surplus-funds-basics\`
  posture, and it hands the pricing of refund advances to MONEY-04 by name rather than re-narrating
  a lesson that already exists.
  **Standards: three rejections converted, no new framework created.** Texas §113.49(c)(3)(B) and
  (c)(3)(C) in FULL (the taxes deducted from a paycheck, and the gross-to-net calculation), North
  Dakota E.6_12.7.2 partial, and West Virginia Appendix A item 6 as a deliberately NARROW partial
  whose note says in terms that the federal form taught is the withholding certificate rather than a
  Form 1040. WV Appendix A item 8's claimIds were **extended rather than duplicated**, per the
  rebase that once produced two SSEPF9 entries in Georgia. **Georgia SSEPF5 was read and REFUSED**
  with its own \`notClaimed\` entry: element (a) names five taxes and this catalog teaches one,
  element (b) is a taxonomy the course never builds, and the stem reaches spending and saving
  choices the course will not advise on.
  6 sections, 18 teaching lessons, 6 section quizzes (74/64/67/62/69/82 serving 5) and a
  51-question final serving 10, for **469 pooled questions**, 54 reveal cards, and **zero findings**
  from \`pnpm audit:course taxes-and-filing --spec\`; always-pick-longest scores 0 or 1 percent on
  every bank. Every primary document was fetched and read on 2026-08-29. **Six research checks
  filed, five of them on an ANNUAL cadence** because that is what this domain does.
  Deliberately **not** in \`STAGED_COURSES\` yet.
- 🔧 **Predatory Products, Priced** (\`content/money-04-predatory-products\`, **Money & Property**,
  **MONEY-04**; NO migration, **re-run \`pnpm seed:courses\`**). The fourth course in the
  \`personal-money\` series ("Your Money, and Who Decides"), from
  \`plans/future-courses/money-and-property/2026-08-27-15-personal-finance-track-research.md\` §4.10.
  **The spine is a distinction, and it is what keeps this out of generic-avoid-scams territory: a
  predatory product is NOT a scam. It is legal, licensed, contractually enforceable, and its price
  is printed on the page.** A scam is illegal on its face and reaches fraud law; a legal product
  reaches only arithmetic and the disclosure rules. Teaching them as one thing leaves a reader unable
  to price the product they will actually be offered, and unable to say what recourse they hold when
  money leaves an account. Both halves are taught and the boundary between them IS the course.
  **The single most useful thing in it, and the reason the fraud half exists at all: Regulation E
  defines an "unauthorized electronic fund transfer" at 12 CFR 1005.2(m) as one initiated by a person
  OTHER THAN the consumer WITHOUT actual authority.** The error-resolution clocks at 1005.11, the
  liability caps at 1005.6, and the burden of proof on the institution at 15 U.S.C. 1693g(b) all hang
  on that definition being MET. **A transfer you were tricked into authorising yourself does not meet
  it, and none of that machinery starts.** Same loss, same victim, opposite rule, and almost nobody
  knows the line is there. The official interpretations sharpen it in both directions: furnishing your
  device to someone who then exceeds the authority leaves you fully liable until you notify the
  institution, while a device obtained from you through fraud or robbery still produces unauthorized
  transfers. Then the same loss under four rulebooks: credit card (15 U.S.C. 1643 plus the 12 CFR
  1026.12(c) claims-and-defenses right), electronic fund transfer, wire (excluded outright by 12 CFR
  1005.3(c)(3)), and cash. The pattern is that the rules are strongest where an intermediary holds the
  money, which is why the payment method a fraudster insists on is a choice about your remedy.
  **No national rate or cap is printed anywhere**, because small-dollar lending is state law and the
  states disagree completely. The course quotes two statutes reaching opposite answers (N.Y. Penal Law
  190.40 makes the same charge a class E felony; Fla. Stat. 560.404 licenses it with a 10 percent fee
  cap, a 7-to-31-day term, a rollover ban and a statewide one-at-a-time database) and teaches the
  four-step method for finding your own state's rule. The arithmetic runs on those real ceilings, so
  one Florida cap produces about 261 percent over fourteen days and about 521 percent over seven, and
  Virginia's 36 percent simple annual on a title loan sits beside Georgia's 25 percent per thirty-day
  pawn period, about 304 percent.
  **The rollover is taught from two federal courts rather than from assertion.** The Supreme Court in
  *AMG Capital* describes the fine-print auto-renewal in one sentence; the SDNY jury verdict of 13
  October 2017 supplies the arithmetic, a TILA box disclosing 650 dollars on a 500 dollar loan against
  1,925 dollars actually taken. **Every enforcement action carries its posture**, with the FTC's own
  boilerplate quoted: a complaint is filed on "reason to believe", a stipulated final order has the
  force of law when a judge signs it and establishes nothing about the allegations, and a verdict is a
  finding. Progressive Leasing and Harris Jewelry are always "what the Commission alleged". The
  Sentinel Data Book is used only after quoting the FTC's own caution that it rests on unverified
  reports and is not a survey, which disqualifies reading it as a census of harm.
  **No financial advice and no moralising in the other direction either**, said in PROSE in three
  lessons (Section 1 lesson 1, the overdraft lesson, the capstone), with MONEY-02's work on the FDIC
  survey as the corrective: the reasons households give for using nonbank services are reasons.
  6 sections, 21 teaching lessons, 6 section quizzes (68/90/71/72/90/90 serving 5) and a 52-question
  final serving 10, for **533 pooled questions**, 82 reveal cards, and **zero findings** from
  \`pnpm audit:course predatory-products --spec\`; always-pick-longest scores 0% on every bank.
  **Standards: 13 codes across 7 jurisdictions, and the first \`notClaimed\` rejection in the MONEY
  series converted to FULL.** West Virginia Policy 2520.4 Appendix A item 8, the savvy-consumer
  standard, was refused by MONEY-02 because the catalog then taught nothing about fraudulent practices
  or identity theft; all three of its parts now have a course behind them. **Three new codes**, each
  transcribed verbatim from a document fetched the same day: TX §113.49(c)(8)(A), (c)(13)(A) and
  (c)(13)(C), and GA SSEPF10. **Eight extensions** to codes MONEY-01 and MONEY-02 had claimed
  narrowly, each note rewritten to say what changed. **No new framework was created**, deliberately,
  because the previous bundle produced a duplicate framework id that only the isolation suite caught.
  **Claims refused and recorded as refused:** TX §113.49(c)(13)(B) and GA SSEPF10(a) and (d), all
  three of which ask for a taxonomy of schemes this course does not survey. **Six research checks
  filed**, four of them on state statutes and federal parts that move.
  Deliberately **not** in \`STAGED_COURSES\` yet.
- 🔧 **Retirement: the Plan, the Fee Disclosure, and the Floor** (\`content/money-07-retirement\`,
  **Money & Property**, **MONEY-07**; NO migration, **re-run \`pnpm seed:courses\`**). The seventh
  course in the \`personal-money\` series ("Your Money, and Who Decides"), from
  \`plans/future-courses/money-and-property/2026-08-27-15-personal-finance-track-research.md\` §4.6, which named it the
  highest-advice-risk build in the track. MONEY-01, 02, 03, 04 and 06 are on main; MONEY-05 is being
  authored in parallel.
  **The spine: a retirement account is a legal wrapper somebody else decides whether to offer you,
  and every term that matters is written in a document you are entitled to ask for.** This is
  explicitly **not a course about how to invest**. It names no fund, product, provider or
  allocation, states no savings rate, projects no return, and teaches nothing about risk, return or
  diversification. It says so **in prose in three separate lessons**, per the posture
  \`surplus-funds-basics\` established and MONEY-01 inherited.
  **Access is the subject, and the numbers are the argument.** No employer is required to sponsor a
  plan, so the course separates three things routinely miscalled coverage: access, participation,
  and take-up. From the March 2025 National Compensation Survey read through CRS IF13185 (18 March
  2026): 72 percent access and 53 percent participation overall, but **49 and 23 percent in the
  lowest-paid quarter** of private-sector occupations against **91 and 80 in the highest**, 47 and
  23 part-time against 81 and 62 full-time.
  **The teachable document is the participant fee disclosure** (29 CFR 2550.404a-5), the direct
  descendant of MONEY-01's adverse action notice and MONEY-06's Loan Estimate. It requires each
  alternative's cost **as a percentage AND as dollars per 1,000 invested**, an at-least-quarterly
  statement of what was **actually** charged with a description of what it bought, and a sentence
  the rule puts in the plan's own mouth: that the cumulative effect of fees can substantially reduce
  an account's growth. The compounding lesson then strips growth out **entirely** so no rate can be
  implied: 10,000 dollars at 1.00 percent leaves about 9,044 after ten years, at 0.25 percent about
  9,753, a gap of about 709, labelled a hypothetical in the lesson itself.
  **Annual figures are taught as a method, never as a table.** 26 U.S.C. 402(g)(1)(B) prints 15,000
  and 219(b)(5)(A) prints 5,000, each with its own base period and rounding rule, so a figure has
  three parts of which only the mechanism is stable. **No current limit is printed anywhere.**
  **Social Security is taught from the statute**, not a brochure: 42 U.S.C. 414(a) on insured
  status, 405(c) making an earnings record **conclusive** after three years, three months and
  fifteen days, 20 CFR 404.211 and 42 U.S.C. 415 for indexing, the five dropped years (which is
  where the familiar thirty-five comes from, **derived** rather than quoted) and the 90/32/15 bands,
  and 416(l)'s five-clause retirement age table. Then the finding that closes the loop: CRS R47341
  reports **61.5 percent of the bottom income quintile** relying on Social Security for 90 percent
  or more of household income, against almost none of the top two.
  **The last section answers the question almost nobody asks**: ERISA's functional definition of a
  fiduciary and the four duties quoted in full, against the Advisers Act read through *SEC v.
  Capital Gains Research Bureau* (1963) and Regulation Best Interest, with Form CRS (whose delivery
  is triggered by a **rollover recommendation**) and the two free public registration records.
  6 sections, 18 teaching lessons, 6 section quizzes (62/66/64/63/63/72 serving 5) and a
  50-question final serving 10, for **440 pooled questions**, 54 reveal cards, and **zero findings**
  from \`pnpm audit:course retirement-accounts --spec\`. Every primary document was fetched and read
  on 2026-08-29.
  **Standards: three rejections converted.** Texas §113.49(c)(7)(B) in **full** (sources of income
  in retirement: Social Security, individual savings, employer-sponsored plans) and (c)(6)(A) in
  part; Georgia SSEPF9 **extended** rather than duplicated, filling the "investments" clause of its
  element (a) that the file itself had listed as not taught; and Ohio Content Statement 18, that
  file's **first** personal-finance claim, partial on its cost half. **Refused and recorded**:
  Texas's four develop-a-strategy expectations and Georgia SSEPF3(d), the only state standard naming
  Roth IRA, 401(k) and 403(b) by name, because it asks for risk, return and diversification.
  **Seven research checks filed, five of them annual-cycle**, because a course that refuses to print
  a limit still owes a standing calendar for the year's published one. Deliberately **not** in
  \`STAGED_COURSES\` yet.
- 🔧 **Housing: the Lease, the Loan Estimate, and the Map** (\`content/money-06-housing\`,
  **Money & Property**, **MONEY-06**; NO migration, **re-run \`pnpm seed:courses\`**). The sixth
  course in the \`personal-money\` series ("Your Money, and Who Decides"), from
  \`plans/future-courses/money-and-property/2026-08-27-15-personal-finance-track-research.md\` §4.9. MONEY-01 and
  MONEY-02 are on main; MONEY-03 and MONEY-04 are being authored in parallel.
  **The spine: a housing decision is a choice between two contracts, and almost every term that
  matters is already written on a document somebody is legally required to hand you.** The course
  **refuses to say whether to rent or to buy**, in prose, in three separate lessons, because that
  answer depends on a household's income, work, health and expected length of stay. It teaches the
  comparison and its inputs instead.
  **"Renting is throwing money away" is taken apart as a conclusion with no arithmetic attached.**
  Section 4 builds the comparison as a seven-line procedure in which every input is either a
  document or a stated assumption, counts the transaction costs at BOTH ends (which is what makes
  the horizon the load-bearing variable rather than the interest rate), and ends on the step that
  makes the whole thing honest: change one assumption at a time, and if the answer flips you have
  found a coin toss with a spreadsheet around it.
  **The anchor is federally mandated paper the learner can hold, exactly as MONEY-01 used the
  adverse action notice.** Regulation Z defines an "application" as a CLOSED LIST OF SIX items
  (12 CFR 1026.2(a)(3)(ii)), which is what turns a conversation into a duty: three business days
  later the Loan Estimate is owed, and it must be out seven business days before consummation. The
  Closing Disclosure must be RECEIVED, not merely sent, three business days before the consumer is
  obligated. The disclosed closing costs are a CEILING, and the looser ten percent aggregate
  standard applies only where the money is not going to the creditor or an affiliate and the
  consumer could shop, which is a rule about self-dealing wearing the clothes of a rule about
  estimates. Section 2 first makes the learner run an amortisation schedule BY HAND on a labelled
  hypothetical rate, so that the form's In 5 Years, APR and Total Interest Percentage boxes land as
  arithmetic they have already done. **No market interest rate is printed anywhere in the course.**
  **Renting is taught as state law and no national rule is stated**, per the \`surplus-funds-basics\`
  posture. Section 1 teaches a four-question method for finding the governing statute and works it
  on ONE labelled state, Arizona (A.R.S. 33-1321 on deposits, 33-1368 on the five-day notices),
  chosen so that Section 6 can return to the same state's land records.
  **The last third is why this course belongs in THIS catalog and could not be lifted from a generic
  home-buying guide.** Appraising is written into the Fair Housing Act's own definition of a covered
  transaction at 42 U.S.C. 3605(b)(2), HUD's rule at 24 CFR 100.135(d) reaches the person who USES a
  valuation they should know is tainted, and 12 CFR 1002.14 gives every applicant a free copy of ALL
  written valuations promptly on completion. Then the covenant: **Shelley v. Kraemer (3 May 1948)
  disarmed the covenants without erasing them**, which is exactly why the University of Arizona's
  **Mapping Racist Covenants** project can still count them across Tucson subdivisions enacted
  1912-1968, and why Arizona's Uniform Unlawful Restrictions in Land Records Act (A.R.S. 33-533)
  gives an owner an instrument to strike one from their own parcel. The capstone runs on
  **12 U.S.C. 2801(a)**, which is not an allegation but a FINDING Congress enacted: that some
  depository institutions contributed to the decline of certain geographic areas by failing to lend
  to qualified applicants. \`what-they-built\`, \`the-county-committee\` and
  \`financing-without-access\` are cross-linked BY NAME in the lessons, and the course links rather
  than re-narrates their history.
  **Standards: three more rejections converted, no new framework created.** Texas
  §113.31(d)(19)(A) and §113.49(c)(4)(A) in FULL (both ask a student to evaluate the costs and
  benefits of renting against buying), §113.31(d)(19)(B) partial, Illinois SS.9-12.EC.FL.9's
  mortgage-lending clause filled (a hand-off MONEY-01's own note had written down), and Georgia
  SSEPF1 added with SSEPF9's element (c) growing from one named statute to three. Every code lands
  in a framework already on main, which is the collision the previous bundle had to fix by hand.
  **Two candidates were read and REFUSED** and are recorded in \`notClaimed\`: Texas §113.51's
  African American Studies standards, which name fair housing inside a "such as" list spanning a
  much longer arc, and §113.76(c)(6)(G), which was read in the same PDF but belongs to a pass that
  transcribes that whole course.
  6 sections, 18 teaching lessons, 6 section quizzes (70/71/76/73/73/78 serving 5) and a
  46-question final serving 10, for **487 pooled questions**, 54 reveal cards, and **zero findings**
  from \`pnpm audit:course housing-decisions --spec\`. Every primary document was fetched and read
  on 2026-08-28. **Six research checks filed**, including one that exists because the 2022 federal
  appraisal-bias action plan's published host did not resolve: the lesson says so and cites nothing
  rather than printing a dead link. Deliberately **not** in \`STAGED_COURSES\` yet.
- 🔧 **Banking, and Who Has No Bank** (\`content/money-02-banking\`, **Money & Property**,
  **MONEY-02**; NO migration, **re-run \`pnpm seed:courses\`**). The second course in a NEW series,
  \`personal-money\` ("Your Money, and Who Decides"), from
  \`plans/future-courses/money-and-property/2026-08-27-15-personal-finance-track-research.md\` §4.4. MONEY-01, the
  credit course, is authored in parallel and creates the series.
  **The catalog had no personal finance at all, and it said so about itself.** Nineteen of the
  fifty-one mapped jurisdictions carried a \`notClaimed\` entry whose stated reason was that this
  catalog teaches no personal finance, and those rejections are published to teachers as loudly as
  the claims. **This course converts five of them.** Nine standards across WV, GA, IL, TX and WY,
  every state document re-fetched and read on 2026-08-28 before a single code was claimed, and every
  rejection rewritten as **superseded rather than deleted**, now naming the standards still
  unclaimed. The strongest is **TX §113.31(d)(16)(D)**, claimed in FULL: "examine the types of
  accounts available to consumers from financial institutions and the risks, monetary costs, and
  benefits of maintaining these accounts", which is this course's outline. Texas's standalone
  Personal Financial Literacy elective **§113.49 gets a framework for the first time**, because until
  now it had nothing to claim.
  **The spine: an account is a product with a price and two gates, and both fall hardest on the
  smallest balances.** The first gate is **31 CFR 1020.220**, which requires four things (name, date
  of birth, address, identification number) and does NOT say driver's licence or Social Security
  number, an ITIN being a taxpayer identification number. The FDIC's 2023 survey splits that reason
  20.4 per cent among never-banked households against 4.8 per cent among previously banked ones, so
  the gate falls almost entirely on people who never got in. **The second gate is the one almost
  nobody knows exists**, and it is the lesson only this catalog would write: banks screen applicants
  through companies like ChexSystems and Early Warning Services, those companies are **consumer
  reporting agencies** under 15 U.S.C. 1681a(f) (which reaches credit information "or other
  information"), check writing history is one of the five nationwide specialty categories at
  1681a(x) by name, and a denied applicant therefore holds federal rights: the letter must name the
  agency under 1681m(a), the file is free once every twelve months under 1681j(a)(1)(A), and
  anything the agency cannot verify must go under 1681i(a)(5)(A).
  **And the distinction a careful person gets wrong, which also keeps this course out of MONEY-01's
  lane:** the right to be told the PRINCIPAL REASONS comes from Regulation B, which defines an
  application at 12 CFR 1002.2(f) as a request for an **extension of credit**. A checking account is
  not credit. Refused a loan and an account on the same afternoon, one person holds two different
  sets of rights.
  **The alternative-services economy is the subject, not a footnote.** Money orders, check cashing,
  prepaid cards and payment apps are priced from published sources (USPS's own fee page, New York
  DFS's Part 400.11 cap, the Regulation E prepaid short form) and the closing lesson of that section
  refuses "people do not know better", doing the arithmetic instead: predictability, availability
  and minimum balance decide it, and two households run identical arithmetic to opposite answers
  because they price different risk. **The market is also shrinking**, which keeps the story honest
  in both directions, while 66.2 per cent of unbanked households are cash only, which keeps it from
  being triumphant.
  **Every external figure was read on 2026-08-28 and carries that date IN the lesson**, per the
  \`surplus-funds-basics\` posture, and not-advice is stated in prose in five separate lessons rather
  than only in a registry. Two rules are taught as having a STATUS rather than in the present tense:
  the CFPB's December 2024 overdraft rule was nullified by **Public Law 119-10** (9 May 2025) and
  under **5 U.S.C. 801(b)(2)** cannot be reissued in substantially the same form; and the CFPB's own
  $5.83bn overdraft revenue figure is a **floor**, because its published caveat excludes banks with
  $1bn or less in assets and all credit unions. **Two things are stated as unresolved rather than
  smoothed:** ChexSystems publishes no retention period on the pages read, and the CFPB's Ask CFPB
  answer names two screening companies while its published list showed one.
  6 sections, 18 teaching lessons, 6 section quizzes (66/64/69/63/72/68 serving 5) and a
  54-question final serving 10, for **456 pooled questions**, 54 reveal cards, and **zero findings**
  from \`pnpm audit:course banking-and-the-unbanked --spec\`. **Six research checks filed**, more
  than any other course, which this domain makes correct rather than a smell. Deliberately **not**
  in \`STAGED_COURSES\` yet.
- ✅ **WELL-08 Context, Equity, and the Coaching Agreement** (\`feat/well08-context-and-equity\`,
  plans/67; PRIVATE, owner-only; **no migration**): the tenth WELL course, and the one the
  adversarial-review verification pass earned. Eight competency clusters in the 2026 NBHWC handbook
  had zero systematic treatment across the nine existing courses (3.9.9 adapting plans for social
  determinants; 3.8.3-3.8.5 supports, systemic barriers, health literacy and numeracy;
  1.2.2.1-1.2.2.4 history, power, cultural humility, own biases; 1.3.2.6-1.3.2.7 neutralizing power
  dynamics and repairing discord; 1.5.2 the coaching agreement; 2.9 Appreciative Inquiry). 15
  lessons, four section pools (57/55/100/82) serving 5, and a 40-question final serving 10. **Two
  lessons are NOT credential coverage and say so in their own prose**: implicit bias and group
  coaching appear zero times in the handbook and are in on BAM's request. The implicit-bias lesson
  teaches the null results (Oswald on IAT prediction, Forscher's 492 studies with trivial behavioral
  change and no mediation, Lai's nine interventions none of which survived a delay) and points at
  structural fixes instead of introspection. Every figure verified against the primary before
  writing; a source check is filed on the Appreciative Inquiry evidence label.
- ✅ **Lesson images that carry their own provenance** (\`feat/figure-directive\`): a new
  \`:::figure <url> ||| <alt> ||| <caption> ||| <credit>\` directive, plus \`pnpm check:figures\` in
  \`pnpm lint\` (a ratchet, no grandfathered list, and none should ever be added). Markdown's own
  \`![]()\` renders an image but has nowhere to put a CREDIT, and in this catalog an unattributed
  image is the visual equivalent of an uncited claim: for third-party media it is also how a takedown
  starts. The directive makes the credit structurally impossible to omit. The guard fails on a
  malformed or indented directive (which renders as literal text, so the failure is otherwise
  invisible in the app), on placeholder or missing alt/caption/credit, on alt duplicated as the
  caption (a screen-reader user hears one sentence twice and learns nothing about the image), and on
  any non-Cloudinary URL. **The first 10 figures are live** across Here Be Dragons courses 1, 2 and 3,
  all public domain or CC0, registered into /admin/media by the new \`pnpm register:media\` and
  awaiting approval. Renders a semantic \`<figure>\`/\`<figcaption>\` so the caption is
  programmatically tied to the image rather than merely near it. No migration.
- ✅ **The catalog's first CONCEPT entities** (\`feat/dragons-shared-surfaces\`, \`plans/58\` §5).
  Direct answer to what /admin/graph found: 20 of 22 categories were islands, because a case, a law
  or a place can only link courses that share a period and a geography. A CONCEPT links courses that
  share neither, which is the only edge type that can cross a category boundary. Four added, and two
  of them do exactly that: **what-would-change-my-mind** reaches Study Skills (WOOP states it as the
  third test of a real theory), and **discovery-as-a-word** reaches the precolonial track (Asia
  Before European Colonization says outright that the 1860s traveler did not discover Angkor, because
  Khmer people were worshipping in it). Plus **who-gets-believed** and **the-missing-actor**.
  Entity edges 12 → 25, courses touched 18. **Two proposed entities were DROPPED rather than shipped:**
  the Cardiff Giant and the Bone Wars are each taught in exactly one course, and the registry hides an
  entity with fewer than two, so they would have been invisible rows pretending to be connections.
  Every course listed was checked against the actual lesson text first. Also adds a second
  \`:::timeline\` lane pair to the catalog rail (**claim vs evidence**, free-form lane strings so no
  code change) and 7 globe pins. No migration.
- ✅ **Here Be Dragons: how we learned what the world is** (\`content/here-be-dragons-series\`,
  \`plans/58\`). **Five courses, 109 lessons**, Culture & History, aimed squarely at the grades 9-12
  **homeschool/teacher market**. Monsters at the Edge of the Map (20) · Giants, Dragons, and the
  Bones They Came From (22) · Deep Time and the Dinosaur Renaissance (25) · Wrong for Good Reasons
  (22) · Writing the World (20, the ELA capstone). **No migration**, seeds with \`pnpm seed:courses\`.
  **All five are FREE** (BAM, 2026-08-09): the series is the acquisition channel for the catalog
  rather than a product in itself. Expressed in code, not left to a manual step: the seeder now takes
  a \`priceType\` applied **on first insert only** (so a re-seed can never revert a price set by hand),
  and \`FREE_BY_DESIGN\` in \`src/lib/course-pricing.ts\` records WHY each is free, because a row
  reading price 0 otherwise means either "this is the funnel" or "nobody priced it yet" and those
  call for opposite actions. **10 public-domain/CC0 images** are uploaded to Cloudinary by the new
  \`scripts/upload-course-media.mjs\`, which rights-checks every asset against the Wikimedia license
  metadata, refuses anything it cannot classify as free-with-commercial-use, and verifies the target
  lesson slug exists before uploading. They await approval at \`/admin/media\` and do not render until
  the \`:::figure\` directive ships.
  **The rule the series is built on:** the obvious framing, "people thought the world was flat, then
  we got smart," is **factually wrong**, and shipping it would have been the worst possible failure
  for a catalog whose trust signal is that it checks claims. Educated Europeans knew the earth was
  round continuously from antiquity; the medieval flat-earth story is a 19th-century construction
  (Irving 1828, then Draper and White). So the series teaches the inverse: **people were usually
  reasoning well from what they had**, and the questions worth asking are what they had, who they
  would let speak, and what it took to change their minds, including ours. No condescension, ever,
  including toward the religious.
  Two lessons carry the weight. **Course 1 lesson 12** is the hinge: the monstrous-races device is
  the same rhetorical move later aimed at real people, stated as the narrow defensible claim (the
  frame did not create the interest, and the interest could not have been publicly defended so
  easily without it) and explicitly refusing both to overstate and to understate the mechanism. It
  bridges to \`training-the-colonizer\` and the precolonial courses. **Course 4 lesson 13** ("They
  laughed at Galileo") sits immediately after the Wegener pair with no quiz between, because those
  lessons would be irresponsible without it: five criteria separate a vindicated dissenter from a
  crank, and being rejected is not one of them.
  The series also **declines** things on purpose: NGSS is unclaimed because only HS-ESS1 was ever
  fetched verbatim; the griffin/*Protoceratops* thesis is taught as genuinely contested with each
  side's losing condition named; Chicxulub ends unresolved; popular figures (the Marsh/Cope species
  counts) were dropped rather than repeated; and four **research checks** were filed instead of
  shipping citations that could not be stood behind.
  Standards: **six new claims** in \`src/lib/standards/claims.ts\`, all hanging off the
  already-fetched Common Core ELA framework, so **no new publisher fetch**. Coverage ratchet moved
  115/119 → **120/123**. Images are deliberately absent: the \`:::figure\` directive and its guard
  have not shipped, and the public-domain scans are **operator task 243**. Every lesson stands on
  its text.
- ✅ **Course codes: a catalog that says where to start** (\`feat/storytelling-true-track\`,
  migration 0047, task 235). Courses and categories now render in **curriculum order by default**
  (category \`sort_order\`, then position within a series, then title; "Newest" is still one click
  away but it is an owner's view, not a learner's), and every course in a series carries a **code
  badge**, \`STORY-00\` or \`TASTE-02\`, on every card, everywhere a card appears. Grammar
  (\`src/lib/series-code.ts\`, guarded by \`pnpm check:series-codes\`): \`00\` start here, \`01\`-\`98\` a
  step on one linear path, **\`T1\`/\`P2\` a step on a parallel TRACK**, \`99\` capstone taken last.
  The letter is what a flat integer could never express: Storytelling forks into a True track and a
  Performed track that share a vocabulary but not a sequence, and numbering them 1-7 told a learner
  that Documentary requires Monodrama. \`/series/<slug>\` now draws the fork, states the
  parallel-tracks promise in words under each track, and explains how to read a code. The code is a
  **badge, never a title prefix**: the title is also the OG card, the JSON-LD name and the
  citation-list heading, so \`"STORY-TRU3 · Documentary"\` would break a search for "Documentary" in
  all of them. A half-coded series degrades to a plain list rather than to a page missing courses.
- ✅ **/series, the course-paths front door** (\`feat/storytelling-true-track\`). \`/series/<slug>\`
  could already explain one path, but nothing linked to it and nothing listed the others, so a
  learner had to already know a series existed to find the page explaining it: the menu-orphan
  failure one level up. \`/series\` now lists every series this tenant publishes with the two facts
  that matter, **where to start** and **whether the path forks**, and it is in the Explore nav. Every
  course card gains a "See the whole path" link. Tenant-scoped like any content read, because a
  series NAME is information about another school; two isolation cases added, one for the series
  list and one proving the curriculum sort's category join cannot pull a foreign sort_order (a leak
  whose only symptom would be a wrong ORDER, with no foreign course returned).
- ✅ **Storytelling series COMPLETE, ten courses** (\`feat/storytelling-true-track\`). Courses #6-#10
  finish both tracks and the capstone. **News storytelling** (\`T2\`): news may select and arrange
  but never invent, so the ethics are made of choices rather than lies. **Documentary** (\`T3\`):
  Nichols' modes as promises, consent as a process rather than an event, and an edit whose
  dishonesties (frankenbite, false chronology, reaction transplant, absent context) are all made of
  genuine footage. **Oral history** (\`T4\`): the only form whose primary evidence is a person
  remembering, built on Portelli's Terni finding that a memory diverging from the record is data
  rather than noise. **Digital and social** (\`D1\`): built on the CONSTRAINT, not on any platform,
  and it makes no claim about what any platform currently rewards. **Mockumentary** (\`99\`): the
  capstone, which reads the True track backwards and lands the series' hardest point, that a thing
  which looks unproduced was produced to look unproduced, so roughness is no grounds for belief and
  the real grounds are sourcing, disclosure, method and accountability.
- ✅ **Voice Acting: The Instrument** (\`content/voice-acting\`, plans/65 Phase 1). 18 lessons in
  Careers & Media, the career-craft sibling of \`broadcasting-break-in\`: how the voice works
  (power/source/filter, cited to Titze and NIDCD), vocal health with clinical referrals to SLPs,
  articulation (plosives, sibilance, over-enunciation, an honest lisp section), mic technique, room
  treatment on a budget, levels, script analysis (Berry's one-listener discipline), the genre map,
  and a business lesson that quotes NO rates (points at the GVAA community guide and SAG-AFTRA) and
  promises no coaching, community, or work, unlike the live-cohort school whose syllabus inspired
  it. Four shuffled 8-question banks, reveals + recall throughout, standards-excused as vocational.
  Seeded by \`pnpm seed:courses\`; citations staged AFTER seeding (the extractor reads the DB); gets
  code VOICE-01 when a second VOICE course ships. BAM sets price + vetted state in the admin UI.
- ✅ **She Did the Work and He Did the Work, wave 1** (\`content/did-the-work\`, plans/65 Phase 4.1
  and 4.4, which says the two launch together). Two paired Culture & History courses, both built as
  COHORTS rather than as biographies, because the research file's own test is whether a subject
  hands a student a transferable skill or only a story. **She Took the Seat and Held the Door**
  (19 lessons, 242 questions) is Course E from the She Did the Work proposals: twelve living
  sports-media figures taught as one argument about how a closed profession opens, through the trial
  contract, the credential stack, the pipeline program and the non-linear resume. Lesson 3 teaches
  the verification method the course was built with, because the source material carried fourteen
  factual errors about these women and the corrections are the load-bearing content (Mowins was
  FIRST on a nationally televised NFL game and SECOND ever on television after Gayle Sierens in
  1987; Burke's Finals firsts are radio in 2020 and television in 2024; Chaka was a line judge, not
  a referee, and left after 2023; Smith's degrees are from Case Western Reserve; King is at NCCU;
  the name is Chowdhury). Section 4 deliberately ends on the people who are no longer with the
  organization that hired them. **How the NAACP Learned to Win** (18 lessons, 225 questions) is the
  pair: four of the five names on the He Did the Work list, taught as one institution's four
  instruments (Du Bois and the press, Johnson and the branch network aimed at the Dyer bill, White
  and the investigations that beat the Parker nomination by two votes, Houston's ladder and
  Marshall's 29 wins in 32 arguments), plus Charles Hamilton Houston, who is not on the list and
  without whom the litigation section is not true. Both courses map to the Common Core literacy
  strands (RH.11-12.8, RH.11-12.9). No quotation appears in either course that could not be tied to
  a primary source; three checks are filed at \`/admin/research\` for what could not be settled,
  including the Mellody Hobson financial-literacy attribution that the calendar makes and no source
  supports. Seeded by \`pnpm seed:courses\`; citations staged AFTER seeding (the extractor reads the
  DB). BAM sets price + vetted state in the admin UI.
- ✅ **Acting: The Frame, the Stage, and the Read** (\`content/acting-course\`, source note
  plans/future-courses/careers-and-media/acting/2026-08-21-acting.md). The on-camera-and-stage companion to \`voice-acting\`, and
  the first course shipped under the **Tier 1** method in docs/course-method: BAM's note asked for
  research first, so a five-section dossier.md sits beside it and only its section 4 entered a
  lesson. 22 teaching lessons in Careers & Media across five sections, 472 pooled questions in six
  banks sized to the density spec (87/100/100/56/85 plus a 44-question final serving 10), all at 80
  to pass and shuffled, with \`pnpm audit:course acting --spec\` clean.
  The honest scope boundary is the point of the course and it is stated in lesson 1, not buried: an
  async text course has no reviewer, so it cannot judge a performance, and feedback is a CONDITION
  of practice rather than a bonus (Ericsson et al. 1993, with the 2019 Macnamara replication that
  failed to reproduce the headline taught alongside it). What it does teach is the half that
  survives the medium: script analysis, the shot-size vocabulary and what each size does to a
  performance, medium-by-medium adjustment as rules (stage, film, television, commercials, vertical
  and short form, narration), drama/comedy/physical, self-tape craft, and a self-critique protocol
  built on the Zell and Krizan finding that self-judgment is more accurate when it is specific and
  objective. Contested claims are taught WITH their contest: Kuleshov from the 2016 replication and
  the lost footage, never the film-mythology version. No coaching, community, or work is promised;
  no rates, no employment statistics, and no SAG-AFTRA self-tape numbers are quoted (that one is a
  filed research check, since sagaftra.org is unreachable to an automated fetch and the terms change
  each bargaining cycle). Standards-excused as vocational. Seeded by \`pnpm seed:courses\`; NOT yet
  staged for citations (stage it after seeding, since the extractor reads the DB). Recommendation to
  BAM, not applied: make this and voice-acting a **PERFORM** series, PERFORM-00 here and PERFORM-01
  for the voice course, which means recoding voice-acting and is his call.
- ✅ **BVC Sommelier series, course #1: Wine** (\`feat/bvc-sommelier-wine\`, plans/53). A skills sequel
  to BVC S2E9 "Wine: Blood of the Earth": that episode teaches wine's history, this one teaches
  tasting and choosing. 52 lessons in 12 modules at WSET-2-ish depth (the four-stage grid and six
  structural components, ~20 grapes sorted by structure, climate and an honest account of terroir,
  the cellar decisions that imitate grape character, AOC/DOCG/DO/Prädikat/AVA label law cited to the
  regulations, the regions, price and buying, service and the seven faults, pairing as mechanics,
  blind deduction, and an assignment capstone). 12 tasting flights with price bands, substitutes and
  a **required no-alcohol parallel drill** on every one, plus \`requiresAgeGate\`. Claims **no**
  affiliation with, and no exam preparation for, any certifying body, and says so in lesson 1.
  Ships with a shared scaffold (\`scripts/lib/sommelier.ts\` + \`seriesSlug\`/\`freePreviewCount\` on the
  authored-course seeder) that the chocolate, coffee, tea, beer, whiskey, rum and cannabis courses
  inherit. Seeded by \`pnpm seed:sommelier\`. BAM sets the price and the vetted state in the admin UI.
- ✅ **BVC Sommelier #2 and #3: Coffee and Chocolate** (\`feat/sommelier-coffee-chocolate\`). The first
  **un-gated** courses in the series, deliberately: wine sits behind a 21+ wall, so the series needed a
  front door that does not. **Coffee** (24 lessons, 8 flights, sequel to S1E1) teaches the cupping
  protocol, acidity as a virtue, extraction as something you can taste and correct, water as the
  ingredient nobody buys, and the C-price economics behind the \$5 cup. **Chocolate** (17 lessons, 6
  flights, sequel to S1E3) teaches melt and temper as data, why the percentage is a recipe ratio rather
  than a quality score, that the Criollo/Forastero/Trinitario framework is superseded by ten genetic
  clusters, and the labor and living-income facts with sources. Each carries a required parallel path
  for non-consumers (caffeine-free, dairy-free/lower-sugar) via the generalised \`Flight.alternate\`
  field on the shared scaffold. Both seeded by \`pnpm seed:sommelier\`.
- ✅ **"Also discussed in" on lesson pages, and a year brush on the globe** (plans/45 follow-ups). A
  lesson that NAMES a cross-course entity now carries a quiet "Also discussed in other courses" line
  linking to the entity page, matched by scanning the lesson text (no per-lesson tagging), tenant-scoped
  and shown only when at least two of the tenant's courses cover it. And the globe gained a year brush
  (plans/45 Idea 1): seven pins carry a documented year they enter the record (the business-district
  foundings 1888-1906, the Great Migration's 1916 start, the DC 1954 and Pittsburgh 1956 clearances),
  and an "as of" slider reveals the dated places over time while undated pins always show, so place and
  time move together. Years are a curated seed drawn from the courses; the set grows as more pins earn
  a defensible date.
- ✅ **Cross-course entities, surfaced in search** (plans/45 Part 3). Eleven people, cases, laws, and
  concepts the route series and its capstone argue about (Berman v. Parker, Milliken, Buchanan,
  Shelley, Kelo, the 1949/1956/1964 Acts, Unigov, Dillon's Rule, building-and-loans, North Carolina
  Mutual, the Great Migration) now have an ENTITY PAGE at \`/e/<slug>\` listing every course that
  touches them with each course's one-line take, and they surface in course SEARCH as their own result
  type (\`Milliken v. Bradley, appears in 3 courses\`) instead of scattered lesson hits. Tenant-scoped:
  a link only shows for a course the tenant publishes, and an entity is only 'cross-course' when the
  tenant has at least two of its courses. Curated seed in code (\`src/lib/entities.ts\`), so no
  migration; the DB-backed author-declared model stays the plans/45 follow-up. Timeline panel added to
  \`/globe\` too, the doctrinal-and-policy spine on one axis beside the map.
- ✅ **The explore globe** (plans/45, \`/globe\`). A rotating, draggable orthographic globe of the
  places our courses are about, where zoom controls pin DENSITY (semantic zoom, not just dot size): far
  out shows only tier-1 hubs, zoom in reveals the rest. Drag rotates, wheel/buttons/arrow-keys zoom, and
  a pin on the far hemisphere is culled with \`geoDistance > PI/2\`. It is a projection swap on the
  existing d3-geo stack (\`geoOrthographic\` + \`geoGraticule10\`), so no new dependency and it works
  offline. The plan's non-negotiables ship WITH it, not as a follow-up: a flat-map toggle, a spin
  pause, keyboard control, and the pin list rendered as REAL TEXT beside the globe, which is both the
  accessibility affordance and the no-JS fallback. Tenant-scoped: a pin only appears if the tenant
  publishes the course it points to. Linked from /explore (\`Spin the globe\`). Pins are a curated set
  of real course locations (\`src/lib/globe-pins.ts\`); coordinates are ordinary city/site coordinates,
  several reused from the verified How the Tools Traveled map, nothing invented.
- ✅ **Map time-slider** (plans/44 Option B). The map lesson gains an optional \`year\` on any marker,
  line, or polygon; when present, a Play button and a year slider appear and the map reveals elements
  as of the chosen year, so a learner watches the pins light up over time (diffusion). An element with
  no year always shows, so every existing map renders exactly as before. Play steps through the
  distinct event years, one cohort at a time. First use: **How the Tools Traveled**, where the six
  dated doctrinal markers now light up in order, 1917 Buchanan BEFORE the 1949 federal upstream, which
  is the course's own chronology point (an instrument that arrives after a practice is not its cause).
  All six years are verified from the course text. Next in plans/45: the explore-map globe.
- ✅ **Visual timelines: the \`:::timeline\` block** (plans/44 Option C, the cheapest first step). A
  fenced block inside any lesson body renders a vertical, dated list on one shared time axis, so a
  course can SHOW co-occurrence (two things happening at once) instead of asserting it. Syntax mirrors
  the \`:::reveal\` family: \`:::timeline Optional title\` then \`year | lane | text\` (or
  \`year | text\`) lines, closed by \`:::\`. Events with lanes (e.g. built vs done) each get a
  color and a legend, so the two tracks read at a glance and stay mobile-friendly. Pure data plus
  markup (offline-safe, no dependency, no new lesson type), parsed by \`src/lib/timeline.ts\` (unit
  tested) and rendered by \`TimelineBlock\`, wired into \`LessonBody\` beside the reveal/tool/field-log
  directives. The design rule holds in the author's text, not the renderer: co-occurrence is the claim,
  not balance. Next up (plans/44/45): the map time-slider (Option B) and the explore-map globe.

- ✅ **Both structural paths are complete** (\`plans/46\`): Path A "Who Has the Power?" is 9 of 9 and
  Path B "How a Business Is Formed" is 7 of 7. The **choropleth map layer** (\`plans/49\`) also shipped:
  map lessons gain a \`regions\` fill joined to the world topojson by ISO code, with a legend, so a
  comparative property renders as an AREA not a pin. **How Countries Constitute Themselves** is the
  first consumer, filling eight countries by executive family. Still open in \`plans/49\`: the US-state
  fill and the separate-sovereign tribal polygon layer (Tribal Nations ships a point-based stopgap
  until reservation geometry is wired). Both paths are the general case of something the catalog already teaches one
  instance at a time. **Who Has the Power to Do This?** (Civics, \`who-has-the-power\`, 19 lessons / 5 sections /
  4 quizzes / a map / a capstone) is the general case of the route series: given any government
  action, find the body, its enabling authority, the document that grants it, and who can overturn
  it. It teaches Dillon's Rule vs home rule and the special-district layer, and introduces tribal
  nations as a SEPARATE sovereign, not a rung on the ladder. It declines the apocryphal Andrew Jackson
  quote (teaching the refusal as method) and keeps Dillon's Rule vs the Cooley Doctrine an open split.
  **What a Business Entity Actually Is** (Civics, \`what-a-business-entity-is\`, 19 lessons / 5 sections
  / 4 quizzes / a capstone) is the general case of What They Built: an entity is a bundle of four
  decisions (liability, taxation, ownership/transfer, governance), and reading the formation documents
  as primary sources is the skill; it says plainly, repeatedly, that it is not legal or tax advice, and
  asserts no statute section or tax rate from memory. Both are mapped to the Common Core RH/WHST
  literacy strands and shuffle-by-default; all eight quiz banks score 25-31% on the length tell. A third course now joins them, **The
  Local Layer** (\`the-local-layer\`, 20 lessons), the deep Dillon's-Rule-vs-home-rule course: municipal
  forms (mayor-council, council-manager, commission), special districts (which outnumber cities and
  whose elections nobody votes in), town meeting, and Unigov as the creatures-of-the-state case, built
  ON the method course without repeating it. A fourth course, **Financing
  Without Access** (\`financing-without-access\`, 18 lessons), joins the business path: the bridge course
  on fraternal societies, industrial insurance, building-and-loans, ROSCAs worldwide (susu, tanda,
  chit fund, tontine) and Islamic finance, on the through-line that when the capital system excludes
  you, you invent an entity. It declines Islamic-finance market statistics rather than quote them
  loosely and teaches the form-vs-substance debate unresolved. Two more join now: **The US Forms**
  (\`us-business-forms\`, business path course 2: the US entity forms read through the four decisions,
  the S-corp taught as a tax ELECTION not an entity type) and **The Middle Layer** (\`the-middle-layer\`,
  government path course 4: states, provinces and regions on the federalism-vs-devolution distinction,
  entrenched co-sovereigns versus powers granted by statute). Four more join now: **Forms of
  Government, Honestly** (\`forms-of-government\`, government course 2: the classical forms, then reading
  a classification critically because V-Dem, Polity, Freedom House and the EIU rank the same countries
  differently on published methods, asserting no country's current score and mapping the measurers
  rather than the scores), **How Countries Constitute Themselves** (\`how-countries-constitute\`,
  government course 3: presidential/parliamentary/semi-presidential, written vs uncodified, federal vs
  unitary, and the four routes constitutions are made by, from the US 1787 to South Africa 1996),
  **Cooperatives** (\`cooperatives\`, business course 3: one-member-one-vote, the Rochdale Principles,
  Mondragon, rural electric co-ops and the credit union handed over by Financing Without Access), and
  **How Other Countries Form Businesses** (\`foreign-business-forms\`, business course 5: the four
  decisions applied to the UK, Germany with Mitbestimmung, France, Japan, the Nordics, China's SOEs and
  the VIE contractual structure, and India, on the point that the American set is not universal). All
  four map to the Common Core RH/WHST literacy strands and shuffle-by-default; every new quiz bank
  scores 23-35% on the length tell. Then four MORE join: **Tribal Nations and Indigenous Governance**
  (\`tribal-nations-governance\`, government course 6: sovereignty as pre-existing not delegated,
  treaties as supreme law, IRA 1934 vs traditional governance, McGirt, and Alaska Native corporations,
  authored under plans/46's care rules, teaching that/whose/why and reproducing no ceremonial or
  restricted detail, leading with nations' own words and Indigenous scholars, the Haudenosaunee held
  with care and the Constitution-influence claim taught as contested), **Governments Without States**
  (\`governments-without-states\`, government course 7: the EU as its own legal order, the UN and AU,
  contested states taught neutrally with attribution, and self-governing communities), **How Power
  Changes Hands** (\`how-power-changes-hands\`, government course 8: election systems that turn identical
  votes into different winners, then coups, revolutions, negotiated transitions and term limits, the
  worked example labeled hypothetical), and **Governance: Who Actually Decides** (\`business-governance\`,
  business course 6: boards, fiduciary duty, dual-class shares, the German two-tier board, and one share
  one vote vs one member one vote). All map to the RH/WHST strands; every new bank 23-35% on the length
  tell. Finally the two CAPSTONES land and **both paths are complete**: **Map Your Own Stack**
  (\`map-your-own-stack\`, government course 9 of 9: document every government with authority over your
  block from the primary record, most people find six to twelve and are surprised by half, the graded
  research capstone that synthesizes the whole path) and **Choose a Form and Defend It**
  (\`choose-a-form-capstone\`, business course 7 of 7: pick a form for a real scenario and defend it
  against the four decisions and a named alternative, not legal advice, stated in the assignment).
  **Path A is 9 of 9 and Path B is 7 of 7**; coverage 105/108. **Re-run \`pnpm seed:courses\`.**
- ✅ Languages es/fr/pt/it (tense spines); Ed.L.D., Cyber, US Civics 101, "How to Create a Course".
- ✅ **Pickleball, the first Sports course** (\`content/pickleball-course\`). New **Sports** category.
  "Play It, Question It, Build With It": **6 sections / 30 lessons / 6 quizzes × 15 questions**
  (banks >10 so the 10-question attempt cap actually rotates), 24 \`:::reveal\` checks, APA 7 +
  \`## Sources\` per lesson. Teaches the game (court, serve, kitchen, two-bounce rule, third-shot
  drop, dinking, doubles), then the parts a generic sports course skips. Two content traps drive
  the whole design: (1) **the rulebook is revised ANNUALLY** and the **2026** edition renumbered
  nearly everything, so every rule number is cited to the 2026 rulebook **by year** and none is
  asserted from memory, where a concept has no verified number, it's taught **without** one
  (e.g. the recommended court-BUILD area, which lives in USA Pickleball's court-construction
  guidance, not the rulebook); (2) **the "named after a dog named Pickles" story is DISPUTED**, so
  the course teaches the **dispute**, Joel Pritchard's own archived oral history says the dog came
  after the game, co-founder Barney McCallum told the dog story until he died, and the claim that
  would settle it (the dog's birth year) has **never been documented by anyone**, and turns it into
  a source-evaluation module. Same discipline on statistics: SFIA's coherent series (4.2M/2020 →
  24.3M/2025) is the one quoted, and a lesson teaches why SFIA said **8.9M** for 2022 while
  APP/YouGov said **36.5M** for the same year (different thresholds, neither lying). Rally vs.
  side-out scoring is presented as an **event-level choice** (Rule 15.C.2, rally scoring is a
  *provisional option* a TD may pick, and is barred from Nationals), never as one universal system.
  The strongest section is the entrepreneur angle: court conversion + the **noise litigation** that
  actually kills those projects, coaching/certification, leagues and events, the paddle industry's
  delamination → **PBCoR** arms race, and the pro tours' post-merger contract correction.
  Re-run \`pnpm seed:courses\`. No migration.
- ✅ BVC real 21-episode content (lessons + quizzes + maps + Coffee assignment).
- ✅ **Lacrosse: The Creator's Game** (\`content/lacrosse-course\`): new **Sports** category. 29
  lessons across 6 collapsible sections, 6 quizzes × **15 questions** each (90 total, every one
  carrying \`sourceLessonSlug\`), 22 \`:::reveal\` checks, 1 exercise. **Indigenous origins are
  foundational, not a footnote:** Section 1 is the Haudenosaunee game, led by the Onondaga Nation's
  own words and by an Indigenous historian (Allan Downey, Dakelh, *The Creator's Game*, 2018),
  with Indigenous-owned news (Windspeaker) carrying the current reporting. The course teaches
  **that** ceremonial medicine games exist, whose they are, and why they matter, and then stops:
  **no ceremonial procedure, songs, or ritual detail is reproduced**, and it tells the learner that
  the silence is deliberate. Men's, women's, box and Sixes are taught as the **four different games
  they are**; every rules lesson names the discipline AND the code before it gives a number, and
  every rule number was checked against the governing body's own PDF (WL men's field v1.1, women's
  field v1.1, Sixes/box v2.0, NCAA men's and women's). Haudenosaunee **Olympic eligibility for LA28
  is dated in-text** (IOC position as of March 25 2026; WL's qualification pathway as of July 1
  2026) and tells the learner to re-check rather than picking an outcome. Section 6 is the
  amateur/entrepreneur map, coaching, officiating, stringing, table crew, program-building, and
  Lesson 27 names the sport's access and equity problems honestly. **Re-run \`pnpm seed:courses\`.**
- ✅ **FAA Part 107, sectioned, quizzed, and click-to-reveal** (\`fix/faa-sections-quizzes\`). The
  import had seeded 90+ lessons as ONE flat list (\`seed-faa.ts\` never set \`section\`, so the course
  built zero modules), only 5 of its 14 modules had a quiz, and the audio "[CHECK]" beat rendered as
  a plain "Quick check" heading with the answer in prose right below the question. Now: all 14
  modules from the import's own metadata become collapsible SECTIONS (course page + lesson-page
  contents rail), every module ends with a quiz (6 imported + **10 authored**, 207 questions total,
  in the committed \`scripts/data/faa-part-107-quizzes.ts\`), all 92 quick checks are
  \`:::reveal\` click-to-reveal, and the 180 recall beats became self-graded recall cards.
  Authored explanations cite 14 CFR only where a real rule governs. Re-run \`pnpm seed:faa\`
  (\`--dry-run\` prints the breakdown without touching the DB).
- ✅ **The Indianapolis cluster: five more site courses** (\`bundle/indy-cluster-2026-07-23\`). The
  route-course series now has its full first metro: **The Gym and the Color Line**, **Two Racetracks**,
  **Mudsock**, **The President's House** and **Fort Harrison**, joining the Indiana Avenue pilot. Each
  applies the same six-beat template to one place, so the metro teaches clearance, school district
  lines, admission to a sport, suburban formation, federal land and a presidency as six views of the
  same civic machinery. Every one ships **without its 360 tour**: the Wanderlearn embed URL drops into
  the \`*-now-tour\` lesson later and a re-seed picks it up.
  The research changed the plan more than once, which is the point. The proposed Unigov spine was cut
  as a cause of Indiana Avenue's clearance because every instrument predates it. Course 2 refined what
  survives: Unigov did not segregate the schools, it made an existing segregation permanent at the one
  moment Indiana's own rule would have dissolved it. Course 3 could find no published rule barring
  Black drivers from the premier race, and a 1947 newspaper statement cuts the other way, so the claim
  became the documented mechanism of licensing and entry approval. Course 4 refused "where the tax base
  went" for lack of a longitudinal study. Course 5 declined to resolve Harrison into a hero. Where
  accounts disagree, these courses teach the disagreement.
- ✅ **The route series is complete: 14 courses, plus a positive track of 3**
  (\`bundle/route-series-complete\`). Five more metros joined the Indianapolis cluster,
  **Washington DC** (where the instrument was blessed), **Philadelphia** (the university and the
  block), **Pittsburgh** (where the playbook was written), **Baltimore** (the whole chain, 1910
  ordinance → covenant → redlining → renewal) and **Seattle** (the modern bookend), and **two
  capstones** close it: *How the Tools Traveled* tests the cross-city connections as claims rather
  than asserting them, and *Exported* asks what South Africa and Nazi Germany actually read of
  American race law, keeping those two on **separate evidentiary footings** and stating in its own
  text that it does not equate outcomes.
  **Then the shape problem got fixed.** Fourteen courses on clearance and exclusion can leave a
  learner concluding this history is only things done to people, which is false, and no amount of
  upbeat sentences inside those courses fixes it, because the argument is made by the CATALOG.
  So a second track runs beside it (\`plans/44\`): **The Schoolhouse Network** (the Rosenwald
  school-building program, where the finding is that communities contributed **more** than the Fund,
  16.5 vs 15.1 percent, which reframes a story usually told as philanthropy), **Where We Rested**
  (Black resort and beach communities as going concerns, establishing that Bruce's Beach returned
  **two lots and not the park**, that four other Black families in Block 12 got nothing, and that the
  land was sold back within about seven months), and **What They Built** (five business districts read
  as firms, out of charters and insurance filings, around the question nobody teaches: how do you
  capitalise a district when banks will not lend to you).
  **The governing rule is stated inside each course and enforced structurally:** never use a positive
  to soften a negative. The claim is **co-occurrence**, not balance, and it does not net out.
  Schoolhouse classifies every row of its co-occurrence table as causal, responsive or
  simultaneous-only and says Tulsa is simultaneous-only and must not be upgraded. Where We Rested
  ships a banned-sentence table ("but it wasn't all bad") and refuses the "civil rights hurt Black
  business" reading, naming the confounders instead. What They Built puts internal failures (the True
  Reformers embezzlement, Binga's charge) in the **achievement** column where they belong, and teaches
  no instruments of clearance at all, because the route series owns those.
  These courses also **cut** load-bearing claims rather than repeat them: Rosenwald's ubiquitous
  "$18.1 million in public funds" and Greenwood's "a dollar circulated 19 times", both cut on method,
  the second turned into the worked example of a claim to refuse. **Re-run \`pnpm seed:courses\`.**
- ✅ **The "longest option" tell: measured, guarded, and FAA fixed** (\`fix/longest-option-tell\`).
  The sibling of the answer-position tell below, and the same defect from the other direction: the
  right answer collects the qualifier and the "because" clause while the distractors stay short, so a
  learner can **click the longest option without reading the prompt**. \`shuffleOptions\` does NOT
  fix it, because length travels with the option text wherever the shuffle moves it.
  Measured properly for the first time, and the number is uncomfortable: **307 of 355 quiz banks**
  are over the limit, about 155 of them at 90-100 percent, across **138 files** and roughly 4,000
  questions. It is a house authoring habit, worst in the generated courses (the AI, labor and
  precolonial series sit at or near 100 percent) and absent from the hand-authored route series,
  which measures 0. The metric scores what a learner actually gets from "always pick the longest",
  against the **visibly** longest set (a one-character edge is not a tell), so a balanced bank scores
  the same as guessing.
  **FAA Part 107 is fully fixed**, first, because it is the highest-stakes content here: a learner
  who passes by length is told they are ready for a **real FAA knowledge test** they will then fail.
  All 13 banks are now under the limit and the largest, 20 questions, sits at 26 percent, which is
  guessing. About 117 edits, every one to option TEXT only: no prompt touched (\`questionKey\` hashes
  the prompt alone, so an edit would reset every learner's history), no option reordered and no
  \`correctIndex\` moved (stored attempts keep the chosen index). Verified mechanically across all
  203 questions. Distractors were checked to stay **wrong** under 14 CFR, not merely longer, and the
  best of them now teach: the alcohol question offers 4 hours/0.08 and 24 hours in parallel phrasing
  against the correct 8 hours/0.04, so it tests whether you know the number.
  \`pnpm check:longest-option\` runs inside \`pnpm lint\` as a **ratchet**: the 138 pre-existing files
  carry their measured score, may not get worse, and anything not on that list fails. The remaining
  sweep is planned in \`plans/47\`, AI series first.
- ✅ **Quiz answer positions are balanced, and guarded** (\`fix/quiz-answer-balance\`). A catalog-wide
  audit found **118 quiz banks** where more than 60 percent of correct answers sat at one option index
  with no shuffling, roughly 1,250 questions a learner could pass by always picking the same letter.
  All 118 now shuffle, so the stored index never reaches the screen as a fixed slot, and scoring is
  unaffected because it is by identity. **No prompt, option, correct answer or explanation changed**,
  so per-question history survives. \`pnpm check:quiz-balance\` runs inside \`pnpm lint\` and fails
  the build if a skewed unshuffled bank ever returns.
- ✅ **Saved offline courses know when they are out of date** (\`feat/offline-content-version\`,
  migration 0037). BAM asked the honest question: do offline courses sync when the professor updates
  them? The answer was half yes. Lesson PAGES are network-first, so an online learner always sees
  the new content, but downloaded MEDIA is cache-first with no revalidation, so replacing a lesson's
  audio at the same URL left everyone who downloaded it on the old file, forever, with no signal.
  Courses now carry a \`content_version\` that bumps whenever a lesson or module is created, edited
  or deleted (bumped in the query layer, so seeds and any future write path bump too, not just the
  authoring routes). A saved lesson records the version it downloaded; **/downloads** compares it
  against the live one and offers **Update available**, which re-downloads that course and evicts
  the stale media first so the refresh is real rather than the cache handing back the same bytes.
  Deliberately not \`updated_at\` (which moves on a price change and would cry wolf). The version
  check is the one network call on that screen and fails silently, so offline the page behaves
  exactly as before.
- ✅ **Readable authoring URLs** (\`feat/teach-readable-urls\`). The instructor pages were
  \`/teach/<uuid>\`, which is impossible to read, say out loud, or recognize in a browser history.
  They now accept the course **slug**: \`/teach/faa-part-107\`, \`/teach/faa-part-107/script\`,
  \`/teach/faa-part-107/submissions\`. **Every existing uuid link still works**, so nothing bookmarked
  breaks. No migration: \`courses.slug\` already existed for the public
  \`/{instructor}/{slug}\` URLs. Resolution is tenant-scoped like every other by-slug read (a foreign
  course 404s, never redirects), and because a slug is unique per instructor rather than per brand,
  an ambiguous slug deliberately resolves to nothing so the uuid stays the unambiguous way in.
- ✅ **Section quizzes can sit WITHIN a module** (\`fix/faa-section-quizzes\`). The FAA importer no
  longer forces every quiz to the module end: a quiz row in \`quizzes-import.csv\` may opt in with an
  \`after_lesson_order\` = the lesson \`n\` it should follow, and \`seed-faa.ts\` interleaves it right
  after that lesson (the module review still sits last). Untagged quizzes are unchanged, so this is a
  no-op until the data is tagged. The placement logic is a pure, unit-tested helper
  (\`scripts/lib/faa-quiz-placement.ts\`) that never drops or duplicates a quiz. Module 2 Regulations
  (the long one, 12 lessons, 3 quizzes all at the end today) is the intended first user: its
  Categories quiz maps to lessons 9 to 12. Actual tag values are a content decision for BAM (see
  \`plans/user-tasks/171\`); no data was retagged. Re-run \`pnpm seed:faa\` after any tagging.
  **Module 2 now ships this** as authored pools (next bullet) rather than CSV tags.
- ✅ **FAA Module 2 rebuilt as rotating per-section quiz pools** (\`fix/faa-m2-quiz-pools\`). Module 2
  Regulations had 3 quizzes stacked at the module end that between them tested only lessons 1 to 3
  (twice) and 9 to 11, leaving lessons 4 to 8 unquizzed. It is now 3 SECTION pools placed after the
  section each one tests: **Foundations** (16 questions, after lesson 3), **Certificate, Command and
  Core Rules** (20, after lesson 8, previously the untested gap), and **Operations Over People**
  (17, after lesson 11). Each serves a random subset per attempt (8, 9, 8) with shuffled options, so
  a learner retaking a quiz sees different questions instead of the same list. The 20 pre-existing
  questions are ported verbatim; the 33 new ones are each grounded in that lesson's own text with its
  real 14 CFR citation, and every answer key was verified against the lesson scripts. Authored
  quizzes now take precedence over the CSV import for any module they cover, because \`/content\` is
  gitignored and a local CSV edit would otherwise seed different quizzes on different machines.
  Re-run \`pnpm seed:faa\` to pick this up.
- ✅ **Quizzes score offline, integrity intact:** submitting a quiz with no network queues the attempt
  to the outbox (\`quiz-attempt\` kind) and scores it server-side on reconnect, so an attempt taken on a
  plane is never lost. The correct answers are still **never** sent to the device (server-scored as
  always), so nothing is exposed by taking the quiz offline. Instant local scoring for explicitly
  marked practice quizzes is the deliberate next step (it requires shipping answers, so it stays opt-in).
- ✅ **Quiz answer review:** the results page (\`/{user}/{course}/results\`) now replays your **latest
  attempt** per quiz, each question showing the option you chose vs the correct one (and its
  explanation), under a "Review your answers" toggle. Server-side only, so \`correctIndex\` is never
  exposed to a live quiz. Answers what learners asked twice ("review my scores AND answers").
- ✅ **Quizzes cap at 10 questions per attempt and rotate** (\`feat/quiz-rotation-cap\`). No attempt in
  ANY course now serves more than **10** questions: \`toSafeQuiz()\` in \`src/lib/quiz.ts\` is the single
  seam every quiz passes through on its way to a learner, so the cap covers authored quizzes, the
  CSV-imported FAA ones (the 24-question practice exam, the 11-question Regulation Quiz 4), and any
  course authored later, no per-course opt-in. An author asking for fewer than 10 still wins; more
  than 10 clamps. Scoring already graded the **served subset** by question identity, so \`passingScore\`
  keeps meaning what it says. To make the rotation actually vary, each of the **10 authored FAA banks
  grew from 6-8 to 15 questions** (+79, every one answerable from that module's own lesson text).
  Re-run \`pnpm seed:faa\` for the new questions.
- ✅ **FAA Part 107, the 11 module reviews the import was dropping** (\`feat/faa-review-lessons\`).
  Every module JSON carries a \`review\` key beside \`lessons\`, a ready-made recap, and
  \`seed-faa.ts\` had never read it, so the course shipped with none of them. All 11 (modules 1-11;
  modules 0/12/13 have \`review: null\` in the source) now import as a lesson at the END of their
  module, after the content lessons and **before the quiz**, review, then test. Their rapid-fire
  Q/A ("Question one. … Fact three. …") runs through the same \`:::reveal\` + recall-card conversion
  as the rest of the seed, so no answer is published in prose under its own question: **87 new
  click-to-reveal checks** (179 total) and 18 new recall cards, 0 left as prose.
- ✅ **Health/fitness courses migrated from CentOS + sectioned**: NASM CPT/CES/CNC, "Read Your
  Body's Data", ECS (Foundations/Fitness/Nutrition/Neuroscience) → Learn.WitUS; Speedway → ElementaryMBA.
  Gen-from-CentOS (\`pnpm gen:health\`), each course now has chapter/module/episode SECTIONS with
  section-scoped quizzes (≤10 Q). ECS copy-edited (em-dashes/AI-tells removed). \`pnpm seed:health\`/\`seed:speedway\`.
- ✅ **Speedway copy-edited** (em-dashes→clean, narration/production cues removed; citations preserved)
  and **ECS accuracy flags fixed** ("hundreds of millions of years"; the CECD sentence rewritten).
- ✅ **NASM CPT citations, resolved: cite the NASM CPT course as the primary source.** Every one of
  the 170 CPT lessons carries a \`## Sources & Further Reading\` block naming the **NASM Certified
  Personal Trainer (CPT)** curriculum + the National Academy of Sports Medicine (nasm.org) as its
  primary source, emitted by \`gen-health-data.ts\` (so a re-gen preserves it). Per-claim study
  citations remain a planned enhancement. (CES/CNC already carry real DOIs.) Re-run \`seed:health\`
  if the DB predates this. **Speedway S2/S3** still outline-only.
- ✅ **"Read Your Body's Data" metrics tracker, decided: keep on CentOS.** The course logs daily
  numbers in CentenarianOS's tracker (\`centenarianos.com/dashboard/metrics\`); the course now links
  learners there directly. witus does NOT build its own tracker (ecosystem: metrics live in CentOS).
- ✅ **Deepen the languages**: per-tense fill-in EXERCISES (forgiving on accents) +
  a **sentence-evaluating coach**: the learner writes a sentence and the AI checks grammar/word-order
  grounded only in the course, cites the rule, and gives a next prompt.
- ✅ **Language DIALOGUE lessons** (es/fr/pt/it): a "Dialogues" section per course with 3 realistic
  scenarios each (café order, asking directions, introductions): speaker-labeled transcript + English
  gloss + vocab list, a forgiving fill-in exercise, and a section quiz. Reuses only already-taught
  tenses (present, ser/estar·être/avoir·essere·ser/estar, ir+inf / futur proche, polite conditional).
  Wiring fix: \`seed:languages\` now routes authored courses through \`seedAuthoredCourse\` so
  \`section\`/\`exercise\`/\`quiz\` lessons actually persist (the old inline path only seeded text bodies).
  Next: civics depth.
- ✅ **Accent/special-character helper**: clickable accent bar on the exercise + sentence inputs
  (inserts é, ñ, ã, ç, è… into the focused field). Follow-up: per-language character sets.
- ✅ **BVC mezcal map point**: mezcal now has its own Commodity Map origin (Oaxaca / Santiago
  Matatlán), distinct from tequila's Jalisco (real CentOS geo data; cited Ep 12 + migration note).
  Beer (ep 8) and the tequila-mezcal course already exist, so **Season 2 (eps 8-14) is complete**.
- 🟡 Civics, ✅ **US Constitution 101**, ✅ **State vs Federal Power**, ✅ **How to Run for Office**,
  ✅ **How to Help a Campaign**, ✅ **Spotting Misleading Marketing**, ✅ **US/State/Local Government**
  all built (cited; National Archives / Constitution Annotated / FEC / FTC / FDA / NCSL / Census of
  Governments / Ballotpedia; case quotes verbatim; everything state-varying flagged + sourced, never
  asserted as universal). **Civics core complete.** Remaining: per-state template + US map (IN/AZ/AR).
- ✅ **Learning How to Learn** (cited cog-sci, retrieval/spacing/interleaving/metacognition; points to
  FlashLearn) + ✅ **Intro to Robotics & STEAM** (ElementaryMBA, cited NASA/JPL/micro:bit/Arduino/Code.org).
  Remaining: Ewe/Twi/Igbo (needs native review); per-episode BVC assignments; record audio.
- ✅ **AI courses F1-F4 BUILT**, F1 "AI Literacy" + F2 "Building with AI" (Learn.WitUS, cited NIST/
  OWASP/RAG); F3 "Young Makers: AI for Kids" (ElementaryMBA, grades 3-8, cited UNICEF/Common Sense/
  MIT Day of AI/Code.org/NIST); F4 "AI for Entrepreneurs" (ElementaryMBA, cited NIST + FTC + US
  Copyright Office + SBA). All coming-soon-gated. Next: the mastery ladders. Plan: \`docs/ai-curriculum.md\`.
- ✅ **LangGraph/LangChain courses** (\`feat/langchain-courses\`): 3 courses vetted + rewritten from
  the \`lang-chain/*\` source repos to the WitUS standard (no AI tells, hide-answer **recall cards**,
  Key Takeaways, per-module quizzes, hyperlinks to repo/app/tagged-files/docs, contractions), under
  **AI & Technology**. All built: **"LangGraph in Production: The WitUS Triage Agent"** (2 mod, 8
  lessons + 2 quizzes), **"Reflection Loops in LangGraph"** (wanderlearn, 7 mod, 43 lessons + 7
  quizzes), **"Multi-Agent LangGraph with Per-Agent RAG"** (centenarian, 7 mod, 28 lessons + 7
  quizzes). 79 lessons, 16 quizzes, 158 recall cards total. Seed \`pnpm seed:langchain\` (auto-discovers
  \`scripts/data/langchain/*\`). Pipeline gained \`recallContent\` + \`relatedProducts\` (cross-promo).
  Next: BAM builds the **learning path** Triage → Foundation (wanderlearn) → Project (centenarian).
- ✅ **Series membership on the course page** (\`feat/series-ordering-banner\`): a course that belongs to
  a learning path now shows a **"Part N of M in \<track\> (recommended order)"** banner with the ordered
  course list and a "Next in this track" link, so a learner knows the series exists and where this
  course sits (\`getPathsForCourse\` + the course page). Learn.WitUS's \`paths\` flag is flipped on
  (re-run \`pnpm seed:tenants\`); build the track at \`/admin/paths\` and it lights up. Closes the gap
  where the AI courses read as a loose pile instead of an ordered series.
- ✅ **Admin-managed stream settings** (\`feat/stream-settings\`): the persistent per-tenant stream
  (what would've been \`RTMP_STREAM_PLAYBACK_URL\` / \`STREAM_EMBED_CODE\` env vars) is now editable at
  **/admin/live**. Paste a provider embed (iframe-in-div) or a direct URL; the server **extracts the
  iframe src and allowlists its host** (\`src/lib/stream-embed.ts\`), storing only the URL in
  \`platform_settings\` (tenant-scoped, no migration). Renders on the Live page in a **sandboxed**
  iframe when no session is live. XSS-safe (never renders pasted HTML). Unit-tested. Falls back to
  \`RTMP_STREAM_PLAYBACK_URL\` / \`STREAM_EMBED_CODE\` env vars, so the value is set once. Viloud +
  Wave.Video hosts allowlisted. Multistream to socials = the \`stream-targets\` OBS-fan-out card.
- ⚪ **Paid streaming/media infra DEFERRED**: Mux / Cloudflare Stream (a thin media-library over a
  provider, spec \`plans/media-library-service.md\`) is **on hold until there are paying users**. Until
  then streaming stays **free**: the app embeds BAM's existing Viloud / Wave.Video player, no new spend.
- 🟡 **Admin/Operator workstream, branches 2-3** (branch 1 SHIPPED, see the consolidated /admin
  entry above): branch 2 = marketing consolidation under /admin/marketing (email campaigns beyond
  promo codes); branch 3 (optional) = richer branding self-serve (logoUrl/favicon/OG default, all
  already supported in TenantTheme). Deployment-identity flags (recruiting, surface, aiProvider,
  ecosystemSso, firstParty) stay deliberately owner-only, never tenant self-serve.
- ⚪ **Schools: Trade School + ElementaryMBA stay separate, bridged**: ElementaryMBA's HS end graduates
  into Trade School via a learning path (not merged).
- 🔧 **ElementaryMBA: one school, three tiers** (\`chore/emba-phase-0\`, no migration; after merge run
  \`pnpm seed:courses:prod\` then \`pnpm seed:speedway:prod\`). The plan is
  \`elementary-mba-emba-curriculum-plan\` in the future-work proposals. The school stays \`comingSoon\` until
  its courses are vetted.
  - **Foundations** (seeded): the kids' and teen ladders already on the school (STEAM, AI for Kids, the AI
    for Entrepreneurs E-ladder, Speedway), plus ✅ **How a Business Is Formed**: the seven
    business-formation courses shared whole from Learn.WitUS (ENTITY-01 to ENTITY-06, capstone ENTITY-99),
    the only Learn.WitUS courses ElementaryMBA gets in full (BAM, 2026-10-23;
    \`FULL_SHARE_TO_ELEMENTARY_MBA\` in \`scripts/lib/seed-registry.ts\`, enforced by its test).
  - **Business Core**: the FIRM series, FIRM-01 *Read the Statements* to FIRM-10, then FIRM-99. 🔧 FIRM-01
    is written (\`feat/course-firm-01-read-the-statements\`, see the entry under Platform); FIRM-02 on are
    ⚪ backlog. FIRM-01 also appears on Learn.WitUS as a preview, listed in \`src/lib/series-previews.ts\`
    (the automatic "This series continues on ElementaryMBA" link stays hidden while the school is coming
    soon; the course's own closing lesson names the school and links to its front page).
  - **Professional** (⚪ backlog): \`harvard-ed-l-d\` once it moves, and anything of that register later,
    on a shelf not named for any university.
  - ✅ **School-name disclaimer** (\`src/lib/school-disclaimer.ts\`): "not a degree, not a university, not
    accredited", on the front page, in the footer of every page, and on the certificate page and email.
- ⚪ **Documentarian program** (BVC): a course *family* teaching **trusted, cited documentation**, built
  from BAM's **Ghana trip** as the live case study. Shape: a shared **Foundations & Trust core** (ethics,
  consent, sourcing, representation) → a **standalone Archives & Records** course → a **medium ladder**
  (Words & Photo → Sound/Podcast → Motion/Film, lightest→richest tooling) → **medium × subject
  specializations** wired to the **CYOA** tool. Capstone: **one Ghana subject documented four ways**.
  Beginner-first; earns a gated specialization credential (see Platform backlog). Plan:
  \`plans/future/12-documentarian-program.md\`.
- ✅ **The Great Migration** (Culture & History): 12-lesson homeschool course covering the two
  waves, the three migration streams, the Black press, the Harlem Renaissance, music (blues→jazz→
  gospel), faith/foodways/mutual aid, civil rights, redlining, and the New Great Migration reversal,
  incl. the Pacific NW/Vanport Second-Migration thread. Cited (National Archives, Census Bureau,
  Smithsonian, BlackPast, Schomburg *In Motion*, Wilkerson/Gregory/Grossman); two claims flagged
  unverified in fact-checking (Philadelphia's "500%" figure, a Ray Atkeson 1943 photo attribution)
  were cut/softened rather than asserted. Ships with the **Great Migration map** (see Platform
  Maps). \`pnpm seed:courses\` picks it up. Companion to Hoodoo + Civics.
- ✅ **The Great Migration: How Six Million People Remade America (and the World)** (Culture &
  History, \`content/great-migration-world\`). A high-school-level companion to the homeschool
  Great Migration course above, built on Isabel Wilkerson's three-family frame (Ida Mae Gladney,
  George Starling, Robert Foster) with an explicit GLOBAL pillar. 8 sections, 29 lessons (20
  teaching, 8 section quizzes with 15-question banks, 1 whole-course exercise): the push (Jim Crow,
  sharecropping and debt peonage, racial terror, the boll weevil), the pull (WWI/WWII industry, the
  Chicago Defender, kinship chains), the routes and cities, the culture (Harlem Renaissance, Chicago
  blues, Motown, the Black church and press), the political power (A. Philip Randolph and Executive
  Order 8802, the Northern Black vote), the costs (redlining, Shelley v. Kraemer, the second ghetto,
  white flight, Sugrue's deindustrialization), and the world (jazz to Paris, Chicago blues to global
  rock, Dudziak's Cold War civil rights, the New Great Migration reversal). Cited throughout
  (Wilkerson, Lemann, Grossman, Marks, Hirsch, Dudziak, National Archives, EJI); contested figures
  hedged, and the Philadelphia "500%" flagged as a verify, do not repeat moment. \`pnpm seed:courses\`
  picks it up. Distinct slug (\`great-migration-and-the-world\`), file, and export from the course
  above; cross-links Hoodoo, History of Unions, and Pan-Africanism.
- ✅ **The Green Book: How to Read a Route** (Culture & History,
  \`content/green-book-read-a-route\`). **Opens the route-courses series**
  (\`plans/37-green-book-route-courses.md\`, Phase 1, course 1) and is the **prerequisite for every
  later site course** in it. Deliberately a METHOD course, not a site tour: high-school-and-up
  learners finish able to open a digitized edition, read a listing, chain listings into a real
  route, read a GAP as evidence, and research an address forward to what stands there today.
  7 sections, 20 lessons (13 teaching, 5 quizzes with 15-question banks, 1 map lesson with 22
  markers, 1 exercise), recall cards throughout. Teaches the four-level listing hierarchy
  (state, city, category, entry), the 1940 "under no circumstances do these listings imply that
  the place is recommended" disclaimer against the 1956 star legend, the 1956 category cut, and the
  three live readings of a gap (refusal vs absence vs reporting silence). Route worked example:
  Chicago to Los Angeles on U.S. 66 in the 1940 edition, where the chain breaks after Amarillo
  because New Mexico's entire section that year is ONE tourist home in Deming, off the corridor.
  Primary sources read directly from the digitized 1940 and 1956 editions (Schomburg Center,
  NYPL); framing from NPS (historic context, the 20 National Register Green Book properties,
  Route 66, Latimore Tourist Home), Title II read from 42 U.S.C. 2000a incl. the five-room
  owner-occupied exemption that describes a tourist home, the National Archives, Taylor (2020),
  Sorin (2020), Loewen (2005). The three circulating survival figures are given with owner, date
  and scope and explicitly NOT averaged, and the course states plainly that no complete national
  survey exists. A genuine source disagreement (which edition first carried the Latimore) is kept
  and taught rather than smoothed. Closes with a research assignment on a real address.
  \`pnpm seed:courses\` picks it up; no migration.
- ✅ **Indiana Avenue: A District and What Replaced It** (Culture & History,
  \`content/indiana-avenue\`). **The PILOT SITE COURSE of the route-courses series**
  (\`plans/37-green-book-route-courses.md\` §1) and course 1 of the Indianapolis cluster
  (\`plans/39-indianapolis-pilot-cluster.md\`). It is the first course to run the **six-beat site
  template** end to end, one beat per section (Then, Built, Powers, Now, Next, Write), so it is the
  pattern every later site course copies. Prerequisite: the Green Book method course above, which
  teaches HOW to read a route; this one APPLIES that method to one nine-block corridor.
  6 sections, 21 lessons (14 teaching, 3 quizzes with 15-question banks, 1 map lesson, 1 exercise,
  1 \`virtual_tour\` lesson), recall cards throughout. **Its 360 tour is PENDING:** beat 4 ships as
  a \`virtual_tour\` lesson with **no \`contentUrl\`**, because the Wanderlearn embed URL does not
  exist yet and a tour URL is authoritative external data that is never guessed. The player renders
  the "no media yet" notice above the authored body, so the lesson reads as pending rather than
  broken, and the body is the learner's observation brief for when the tour lands. Dropping the URL
  in later is a one-line edit plus \`pnpm seed:courses\`.
  **Section 3 (Powers) is the load-bearing one** and is the civics, planning and taxes curriculum:
  five named INSTRUMENTS, each tied to a body, a statute and a document. The blight designation
  (the 1945 Indiana act, Pat Ward's Bottom, clearance from 1948, the 1956 declaration of almost
  38 acres for the IU Medical Center); eminent domain (the documented Temple family condemnation,
  23,000 dollars offered 1965 to 50,000 dollars settled 1979); the highway alignment decision
  (1956 Federal-Aid Highway Act, the 1957 state announcement, I-65 built 1968 to 1971, the inner
  loop opened 1975); a university as land assembler (the 1958 joint IU and Purdue campus plan,
  Hoosier Realty Corporation formed 1962, 401 parcels bought July 1964 to August 1966, about 300
  acres); and jurisdictional redrawing (Unigov, passed 1969, effective January 1, 1970, the only
  major postwar consolidation done without a referendum, schools and four municipalities excluded).
  **Lesson 13 TESTS plan 39's proposed Unigov spine against a date table and reports that it partly
  FAILS**, which is the finding rather than a problem: every instrument that took the Avenue's
  buildings predates Unigov, so the course ships the weaker, checkable claim (Unigov did not clear
  the Avenue, it changed who governs the ground afterwards, with the Black share of the city
  falling from 27 to 17 percent overnight). The popular "the interstate destroyed Indiana Avenue"
  line is softened for the same reason, and the widely repeated 17,000 displaced figure is
  attributed to its owner (an Indianapolis Star article of October 15, 1976, per WRTV) and marked
  city-wide rather than adopted. Beat 5 is live civics: comprehensive plan vs zoning, the
  Metropolitan Development Commission, and the Indiana Avenue Certified Strategic Plan whose honest
  status is "announced February 2023, still unadopted, completion expected autumn 2026", plus an
  exercise that has the learner look up a real parcel in MapIndy and the Marion County Assessor's
  property cards. Green Book listings for the corridor are transcribed from Table 6 of the 2025
  Indiana DNR and NPS multiple property documentation form (Borland & Linebarger, Gray & Pape),
  never asserted from memory; framing from the Encyclopedia of Indianapolis, Wachter (2014) for the
  Abell Foundation, SAVI, Chalkbeat, Archer (2020) and Rothstein (2017). A genuine source
  disagreement (Lockefield's 748 vs 798 units) is kept and taught. The map lesson is deliberately
  NATIONAL and says so: the lesson map renders a world projection, so a nine-block corridor is
  smaller than one marker, and the limitation becomes the beat-5 lesson about matching map scale to
  question. \`pnpm seed:courses\` picks it up; no migration.
- ✅ **Training the Colonizer: The Knowledge That Was Taken** (Culture & History,
  \`content/training-the-colonizer\`). What enslaved and colonized people taught their enslavers, for
  high school students. 6 sections: rice and the **Black Rice debate** (Carney 2001 taught AS a debate
  beside Eltis, Morgan & Richardson 2007, no winner), indigo and cattle, building and ironwork,
  **Onesimus** and West African variolation in Boston's 1721 smallpox epidemic, and foodways and
  watercraft. The through-line, stated plainly: the knowledge was coerced, uncredited, and
  uncompensated. Cited (Carney, Wood, Littlefield, Dawson, Harris, Twitty); building attributions
  given as documented labor, not design. \`pnpm seed:courses\` picks it up.
- ✅ **Clean: A Global History of Bathing and Soap** (Culture & History, \`content/history-of-bathing\`).
  Bathing and soap across traditions, for high school students. 8 sections: Rome (oil and strigil, no
  body soap), the Islamic hammam and hard soap (Aleppo and Nablus), the Indus Great Bath and Japan,
  the Finnish sauna and the Mesoamerican temazcal, Europe's LATER retreat from bathing and slow
  return, the Crusade and Columbian encounters, and a payoff that puts the "medieval Europeans never
  bathed" myth on trial and refutes it (a \`:::reveal\` and quiz items test the nuance). Vivid-but-thin
  claims (Moctezuma "twice a day" per Andres de Tapia) are attributed and hedged. Cited (Ashenburg
  2007, Smith 2007, Brown 2009, UNESCO ICH). \`pnpm seed:courses\` picks it up.
- ✅ **The History of Unions: America and the World** (Culture & History, \`content/history-of-unions\`),
  the **anchor of the workers'-rights track**, for high school students. 7 sections · 22 teaching
  lessons · 7 quizzes (15-18-question banks, above the 10-question attempt cap so retries rotate) ·
  1 exercise. The US arc (Knights/AFL → **Haymarket** → Homestead/Pullman → **Triangle** → the
  **Wagner Act** → the CIO → **Taft-Hartley** → Randolph → **Memphis** → **PATCO** → the BLS density
  series) told **with the parts a comfortable course skips**: the NLRA's deliberate
  **agricultural/domestic carve-out** (29 U.S.C. § 152(3)) and why farmworker organizing had to
  happen outside the law; unions' **own** record of racial and gender exclusion (whites-only
  clauses, the apprenticeship chokepoint, segregated auxiliaries, *Steele v. L&N* (1944), the
  AFL-CIO declining to endorse the 1963 March); and the corruption chapters. **King was killed in
  Memphis because he was there for a strike**, said plainly. Then six genuinely different national
  models (Nordic/**Ghent**, German **co-determination**, Japanese **enterprise unions**, China's
  state-run **ACFTU**, **Solidarity**/**COSATU**, the Gulf **kafala** system) and the **ILO** floor,
  built on a transferable four-question frame. Accuracy posture is the point: **Haymarket's
  bomb-thrower is taught as unresolved** (the record never established who threw it; the lesson
  refuses to name one and flags that confident accounts in *both* directions exceed the evidence),
  as is Hoffa's disappearance; the NLRA exclusion splits **text** / **effect** / **motive**; every
  BLS, OECD, ILO and Gallup figure carries a **year** (incl. BLS's own caveat that the 2025 series
  is an 11-month average); and the standard PATCO folklore is corrected (permanent replacement was
  lawful from *Mackay Radio*, **1938**). Registered in \`seed-courses.ts\`; **no migration**,
  \`pnpm seed:courses\`. Cross-links to *Know Your Rights at Work*. Track proposal (11 country
  courses, 3 build waves) at \`/admin/future\`.
- ✅ **Germany: Workers on the Board** (Culture & History, \`content/labor-germany\`): **Wave 1** of
  the workers'-rights country track, hanging off the anchor above (it does **not** re-tell the
  anchor's German lesson, it cross-links it). 6 sections · 16 teaching lessons · 6 quizzes
  (15-question banks, above the 10-question attempt cap) · 16 \`:::reveal\` self-checks. The payload
  is a pair of numbers a US student misreads without help: union **density ~14.1% (2024, OECD/AIAS)**
  vs **collective-bargaining coverage ~49% (2024)**, because coverage rides on **employer-association
  membership** (TVG § 3(1)) and **not** on statutory extension (which Germany barely uses, that is
  France). Co-determination taken apart with **information / consultation / co-determination** kept
  strictly distinct (they are not synonyms): works councils under the **Betriebsverfassungsgesetz**,
  the **Mitbestimmungsgesetz 1976** supervisory board, with the chair's **casting vote** (§ 29(2))
  that makes "half the seats" overstate it, and the **Montan-Mitbestimmung of 1951**, which really
  was parity. **No fairy tale:** Section 5 is the erosion (coverage down ~25 points in the West since
  1998, **OT-Mitgliedschaft**, the east/west gap, ~40% of firms over 2,000 employees engineering out
  of the parity board, incl. **Wirecard**), and Section 6 is the honest verdict, the natural-
  experiment evidence that co-determination's measured effects are **modest** (Jäger, Schoefer &
  Heining 2021, QJE; Jäger, Noy & Schoefer 2022, ILR Review), then the efficiency critique from the
  right and the "golden cage" critique from the left. Cited to the German statutes themselves,
  Destatis, IAB, OECD/AIAS, ETUI and the Hans-Böckler-Stiftung. Registered in \`seed-courses.ts\`;
  **no migration**, \`pnpm seed:courses\`.
- ✅ **Mexico: The Protection Contract, and the Trade Deal That Came for It** (Culture & History,
  \`content/labor-mexico\`), **Wave 1 of the workers'-rights country track** and the **answer to the
  anchor's bleak ILO lesson** ("the floor is made of paper"). 5 sections · 10 teaching lessons ·
  5 quizzes (15-16-question banks, above the 10-question attempt cap so retries rotate) · 1 exercise.
  Teaches the **protection contract**, a real, registered collective agreement signed between a
  company and a union the workers never heard of, often before anyone was hired, which then legally
  **blocked** a genuine union, and rewires the student's core question from "*is there a union?*" to
  "**whose union is it?**". Then Mexico's **own 2019 labor reform** (personal/free/secret vote; the
  \`constancia de representatividad\`; the **legitimation** deadline of **1 May 2023**, when the great
  majority of ~139,000 registered contracts died for want of a worker vote) and the **USMCA Rapid
  Response Labor Mechanism**, the **only genuinely enforceable international labor tool in the whole
  track**, taught from the treaty text (**Annex 31-A**, US+Mexico only; a facility-specific **tariff
  penalty**; priority sectors **exclude agriculture**). Accuracy posture is the point: the RRM is
  taught as **leverage, not authorship** (Mexico's law came first, 1 May 2019, more than a year before
  USMCA entered into force 1 July 2020; the treaty text itself grounds the reform in a Mexican
  electoral mandate), and its **limits** are taught through the cases that went **badly**, the
  **San Martín / Grupo México mine** panel the US **lost** (13 May 2024: the RRM enforces a right, it
  cannot create one) and **Manufacturas VU / Piedras Negras**, where remediation was agreed and the
  company simply **closed the plant** (10 Oct 2023, ~400 workers). **GM Silao** (2021-22, SINTTIA) is
  the win; the **2026 Faurecia request** (18 May 2026) shows the tool survived a change of US
  administration; the **1 July 2026 joint review** (US declined the 16-year extension → annual
  reviews) is dated and left un-predicted. The scale of protection contracts is **deliberately not
  quantified** (no reliable count exists, and the course says so), and an unverifiable "BBB" petition
  named in an early draft was **cut rather than cited**. Registered in \`seed-courses.ts\`; **no
  migration**, \`pnpm seed:courses\`. Cross-links to the anchor and *Know Your Rights at Work*.
- ✅ **Sweden & Denmark: The Wage Floor That Isn't a Law** (Culture & History, \`content/labor-nordics\`),
  **Wave 1 of the workers'-rights track**, a country course hanging off the anchor, for high school
  students. 6 sections · 14 teaching lessons · 6 quizzes (14-15-question banks, above the 10-question
  attempt cap so retries rotate) · 1 exercise (diagnose-the-mechanism). The reframe: **neither country
  has a statutory national minimum wage, by design**; the floor is a collective agreement. Teaches the
  **Ghent system** (union-run unemployment funds → ~two-thirds density) with **Norway** as the natural
  experiment (no Ghent → ~half) and Sweden's **2007 a-kassa fee reform** (density fell ~77%→71%,
  2006→2008, per **Kjellberg**) as the strongest causal evidence; **self-regulation** (**Saltsjöbaden**
  1938; the **September Compromise** 1899); Danish **flexicurity** taught as a **trade under strain**
  (dagpenge cut 4→2 years, 2010); and the track's sharpest single contrast, **sympathy/secondary
  action is legal here and illegal in the US** (cross-links **Taft-Hartley §8(b)(4)**). The still-
  unresolved **2023 Tesla dispute** is taught **dated, contested, and with no winner**. Honest limits:
  falling density, the **Laval** case (CJEU C-341/05, 2007) and migrant/platform outsiders, and the
  **counterintuitive** payload, the Nordic unions themselves **fought the EU minimum-wage directive**
  (2022/2041; Denmark's CJEU challenge C-19/23, outcome **not asserted**), because a statutory floor
  would undercut bargaining. **Sweden is kept distinct from Denmark throughout.** Cited to OECD/AIAS,
  ETUI, Eurofound, Kjellberg, the national confederations, and the EU directive text. Registered in
  \`seed-courses.ts\`; **no migration**, \`pnpm seed:courses\`. Sibling of the (separately branched)
  Germany course; cross-links the anchor and *Know Your Rights at Work*.
- ✅ **Poland: Solidarność, When a Union Brought Down a State** (Culture & History,
  \`content/labor-poland\`), Wave 1 of the workers'-rights **country track**, for high school
  students. **6 sections · 13 teaching lessons · 1 exercise · 6 quizzes** (15-question banks, above
  the 10-question attempt cap so retries rotate; every question carries \`explanation\` +
  \`sourceLessonSlug\`). The one course in the track where a **trade union is the primary vehicle of
  a political revolution**: the 1980 Gdańsk strike, the **21 Demands** (demand #1 = free unions,
  citing ILO C87 Poland ratified in 1957 and ignored; the boards are on **UNESCO's Memory of the
  World** register), the Gdańsk Agreement, the **10 Nov 1980 Supreme Court registration fight**
  (taught precisely, the court's inserted "leading role of the Party" clause, the general-strike
  threat, the clause struck to a mere appendix), martial law (**13 Dec 1981**, nine miners shot dead
  at **Wujek**), the **Round Table** and **4 June 1989** landslide. **Told as the honest arc, NOT a
  triumph**: the union won the country and then **lost the workplace**, its own **Balcerowicz
  Plan** shock therapy (in force 1 Jan 1990) drove unemployment from an official 0 to **16.4% (1993,
  GUS)**, and today density is **~9% (2022)** and coverage **~12% (2023)** among the EU's lowest
  (OECD/AIAS), bargaining fragmented to the single firm. **Neutral + dated on live Polish politics**:
  states Solidarność's alignment with the national-catholic right (backed PiS, e.g. 2005) and names
  the contested **Wałęsa security-service file**, adjudicating neither. Teaches the **"junk
  contracts" (\`umowy śmieciowe\`) rhyme** with US misclassification + Mexican protection contracts,
  the track's payoff. Cited to UNESCO, the European Solidarity Centre, GUS, OECD/AIAS, ETUI and
  Eurofound. Registered in \`seed-courses.ts\`; **no migration**, \`pnpm seed:courses\`.
- ✅ **India: When Most Workers Have No Employer** (Culture & History, \`content/labor-india\`),
  **Wave 2 of the workers'-rights country track**, and the proposal's "single most important course
  in the track": the course where **"worker = employee with an employer" breaks**. **6 sections ·
  14 teaching lessons · 6 quizzes** (15-question banks, above the 10-question attempt cap so
  retries rotate; every question carries \`explanation\` + \`sourceLessonSlug\`; a \`:::reveal\` per
  teaching lesson). The headline number is **named, dated and defined**: **~90% informal
  employment / ~82% informal sector** (India Employment Report 2024, ILO + Institute for Human
  Development, on the government's own PLFS), the 82-vs-90 definitional split is itself taught.
  **Party-tied federations** (AITUC 1920 / INTUC 1947 / BMS 1955 / CITU 1970, last completed
  membership verification **2002**, stated as such) as a **third politics-and-labor entanglement**
  against Poland and China; the **9 July 2025 general strike's "over 250 million" attributed to
  its organisers, never asserted**. **SEWA** (Ela Bhatt, Ahmedabad, registered 12 April 1972) as
  the track's one **employer-less union model**, the 1972 registration fight, the method
  (identity card, substituted counterparties, member-built institutions), and the honest limit
  (**no counterparty, no contract**). The **four Labour Codes taught dated at every threshold**:
  enacted 2019/2020 (29 laws → 4) → **in force 21 Nov 2025** → Central Rules 8 May 2026 → **state
  rules uneven as of mid-2026** (labour is Concurrent-List); first statutory **gig/platform
  recognition** (SS Code 2020 § 2; aggregator 1-2%-of-turnover funding; Rajasthan 2023 and
  Karnataka 2025 state laws; e-Shram 309M+ registrations by July 2025, registrations, not
  benefits). **Caste and labor via parliamentary data**: 377 sewer/septic deaths 2019-23 (Rajya
  Sabha, July 2024) beside "no manual scavenging as defined by the 2013 Act", the definitional
  artifact taught as such; NAMASTE profiling **67.9% SC** (Lok Sabha, Dec 2024); child labor
  **dated** (census 12.7M 2001 → 10.1M 2011; the 2016 amendment's family-enterprise exception and
  83→3 hazardous list; no current count asserted, the 2021 census was postponed). Cited to the
  ILO/PLFS, the Codes' text, parliamentary answers, Supreme Court judgments and SEWA's own record.
  Registered in \`seed-courses.ts\`; **no migration**, \`pnpm seed:courses\`.
- ✅ **South Korea: Democracy, the Chaebol, and the Lawsuit as a Weapon** (Culture & History,
  \`content/labor-south-korea\`), **Wave 2 of the workers'-rights country track**, for high school
  students. **6 sections · 15 teaching lessons · 6 quizzes** (14-15-question banks, above the
  10-question attempt cap so retries rotate; every question carries \`explanation\` +
  \`sourceLessonSlug\`). The compressed century: **labor suppression as explicit development
  policy** under Park Chung-hee (the supervised FKTU, the Dec 1971 special-measures freeze, the
  Peace Market's teenage "sida"); **Jeon Tae-il's self-immolation (13 Nov 1970**, date verified;
  his reported last words *"We are not machines"* are **sourced to witness accounts via Cho
  Young-rae's biography (pub. 1983), not asserted as transcript**; Lee So-sun + the Cheonggye
  union); the women's unions of the 1970s (Dongil 1978, **YH → Bu-Ma → Park's assassination**,
  chain taught with hedged weights); the **1987 Great Workers' Struggle** (3,300+ strikes, ~1.2M
  workers, the **Poland cross-link with the causal arrow reversed**); FKTU vs **KCTU (founded
  1995, illegal until Nov 1999)** and chaebol **enterprise unions** (anchor's Japan lesson
  cross-linked); the **1997 IMF hinge** (letter of intent 3 Dec 1997, ~$58B package; Feb 1998
  layoffs + dispatch legalized) → the **regular/non-regular divide: 38.2% of wage workers /
  8.568M (Aug 2025, Statistics Korea)**, incl. **the movement's own blind spot** taught
  structurally (enterprise-union form; KTX attendants, Kiryung). **Question 4's modern form**:
  damages suits + **provisional seizure** (Ssangyong 2009, 77 days, ~4.7bn won awards, ~30
  deaths by 2018 with variance named, **Supreme Court June 2023** remand), the 2022 truckers'
  strike (**first-ever return-to-work orders, 29 Nov 2022**; ILO dispute taught both ways,
  **live**), and the **yellow envelope law** (passed 24 Aug 2025 after two vetoes, **effective
  Mar 2026, text + dates stated, no outcomes asserted**). Honest scorecard: **density 13.1%
  (2022, MOEL)**, the brief's "~10%" corrected, **coverage 14.8% (2018, OECD/AIAS)**,
  enterprise bargaining with **no extension mechanism**; ILO **C87/C98 ratified only 20 Apr
  2021**. Cited to Statistics Korea, MOEL, OECD/AIAS, ILO/NORMLEX, MOFA and the Korean + legal
  press. Registered in \`seed-courses.ts\`; **no migration**, \`pnpm seed:courses\`.
- ✅ **Brazil: State-Chartered Unions, a Union-Made President, and the 2017 Rupture** (Culture &
  History, \`content/labor-brazil\`), **Wave 2** of the workers'-rights country track, hanging off
  the anchor. **6 sections · 11 teaching lessons · 6 quizzes** (15-question banks, above the
  10-question attempt cap so retries rotate; every question carries \`explanation\` +
  \`sourceLessonSlug\`). **Corporatism written into the law**: the 1943 CLT's three locks
  (**unicidade**, still in art. 8, II of the 1988 Constitution, which is why Brazil **still cannot
  ratify ILO C87**; the ministry charter; the **compulsory union tax**), the dictatorship turning
  the machine's keys (arrocho, pelego, DIEESE's 1977 audit of the faked inflation index), the **ABC
  strikes 1978-80** capturing the official union from within (vs Solidarność going outside, the
  matched pair), and 1988 breaking one lock while keeping two. Then the track's cleanest natural
  experiment: **Lei 13.467/2017** made the tax voluntary → revenue collapse taught **with figures
  and scopes flagged** (unions: R$2.0bn 2017 → R$88.2M Jan-Nov 2019, Secretaria do Trabalho via
  Gazeta do Povo; whole structure: R$3bn 2017 → R$65.6M 2021, via Poder360; density 16.1% 2012 →
  8.9% 2024, IBGE, falling **before** 2017, and 'cartorial' paper unions named, so both tidy
  framings are refused). **Lula taught neutral + dated**: the 2017-18 conviction AND the 8 Mar 2021
  jurisdictional annulment (neither an acquittal nor a conviction on the merits, the course
  adjudicates neither), 50.89% runoff win 30 Oct 2022 (Agência Brasil). **Informality 39.0% (2024)
  / 38.1% (2025, IBGE)** with the definition; **STF Tema 1291 (app drivers) taught as PENDING**
  (pulled from the docket 24 Jun 2026 pending the new ILO platform-work instrument; PLP 12/2024's
  exclusions named); the **outside-the-category rhyme** named across US misclassification / Mexican
  protection contracts / Polish junk contracts. Honesty section: **trabalho análogo à escravidão**
  (Penal Code art. 149, conditions, not chains), the **GEFM** (68,000+ rescued since 1995; 2,772
  in 2025, +38%, Repórter Brasil reporting MTE data) and the public **"lista suja"** (Oct 2025:
  +159 employers). Registered in \`seed-courses.ts\`; **no migration**, \`pnpm seed:courses\`.
- ✅ **Chile: A Labor System Designed to Be Weak** (Culture & History, \`content/labor-chile\`),
  **Wave 2** of the workers'-rights country track, and the learner's recommended **LAST** country
  course. **6 sections · 14 teaching lessons · 6 quizzes** (15-question banks; every question
  carries \`explanation\` + \`sourceLessonSlug\`) **· 1 exercise** ("name the design"). The one course
  where a labor system is **DESIGNED, by a named author, with a stated goal**: the **1979 Plan
  Laboral** (DL 2756 unions / DL 2758 bargaining; eight decree laws, one 1978 + seven July 1979;
  José Piñera, appointed late 1978 amid the **AFL-CIO boycott threat**), bargaining locked to the
  **firm**, federations barred, pluralism-as-fragmentation, non-union \`grupos negociadores\`, and
  the strike engineered not to paralyze (replacement + the **59-day deemed-resignation trapdoor**,
  mirrored against *Mackay Radio* 1938). Before it: Iquique 1907 (toll taught **as contested**,
  official ~126 vs the Cantata's 3,600), the CUT (1953), the **34% density peak (1973,
  Fundación Sol)**; the destruction told from **Rettig Commission findings** (3,000+ killed or
  disappeared; CUT dissolved by **DL 12**, Sept 1973). The designers' case is **steelmanned in
  Piñera's own published words, then measured**: density **~16% (2023)** ≈ OECD average, coverage
  **~19.3% (2023)** among the OECD's lowest (avg ~33.5%), the **~3-point coverage-density gap as
  the firm-level fingerprint** (OECD/AIAS, in OECD 2025). Democracy keeps the design: 1990-91
  (Ley 19.069, trapdoor out, replacement kept) → **Ley 20.940** (in force 1 Apr 2017, replacement
  banned, \`huelga efectiva\`; **titularidad struck by the TC, Rol 3016-16**; level untouched).
  **Subcontratación** (Ley 20.123, 2007; the 2007 CTC/Codelco 37-day strike → Acuerdo Marco) named
  as Chile's **put-them-outside move** (rhymes: US misclassification, Mexican protection contracts,
  Polish junk contracts). Set **against the Nordics course**: same statutory silence on sectoral
  bargaining, **opposite cause**, the referee's silence vs the wall's. 2019 estallido + **both
  constitutional rejections dated, outcomes only** (4 Sep 2022: 61.86% Rechazo; 17 Dec 2023: 55.76%
  En contra; Servel). Cited to OECD/AIAS, BCN/LeyChile, Dirección del Trabajo, Memoria Chilena,
  Servel, Fundación Sol, Álvarez (2012) and Piñera (1990). Registered in \`seed-courses.ts\`;
  **no migration**, \`pnpm seed:courses\`.
- ✅ **South Africa: The Union That Helped End Apartheid, Then Joined the Government** (Culture &
  History, \`content/labor-south-africa\`), **Wave 2** of the workers'-rights **country track**, for
  high school students. ⚠️ **NEEDS A SOUTH AFRICAN REVIEWER BEFORE PROMOTION** (per the track
  proposal): Marikana is still litigated and the ANC-SACP-COSATU alliance is a live domestic
  political fight, seeding is fine, but BAM must have the Marikana lessons checked by a South
  African reviewer before promoting (same posture as the Hoodoo courses; see
  \`plans/user-tasks/123-seed-labor-south-africa.md\`). **6 sections · 14 teaching lessons ·
  6 quizzes** (15-question banks; every question carries \`explanation\` + \`sourceLessonSlug\`).
  The spine: the union movement that helped end apartheid **then joined the government it once
  fought**. Exclusion **by race, by statute**, the track's outside-the-category move undisguised
  (ICA 1924's "employee" definition excluding pass-bearers, the 1953 strike ban and "works
  committees", the 1926 Colour Bar Act that white labor itself demanded, the Rand Revolt taught
  honestly). Durban 1973's leaderless strikes (documented RANGE: ~61,000 per the IIE study /
  ~100,000 per SAHO), Wiehahn's control gamble, **Joe Foster's 1982 independence warning** planted
  as "a prediction whose test results come later", COSATU's 1985 launch (~460,000, SAHO), the 1987
  miners' strike (both sides' numbers), the Tripartite Alliance into 1994. Post-94: **LRA 66 of
  1995** (no farm/domestic carve-out, the anchor's NLRA move deliberately refused) vs **32.9%
  official / 43.1% expanded unemployment (Q1 2025, Stats SA QLFS)**, the insider/outsider critique
  steelmanned BOTH ways, and **labor broking** as the track's rhyme (s 198, s 198A of 2014,
  *Assign Services* [2018] ZACC 22). 🔴 **Marikana taught from the Farlam Commission's published
  findings** (report released 25 Jun 2015): what it FOUND (defective operation, materially
  untruthful police account, Lonmin/NUM/AMCU failures, Ramaphosa accusation rejected) vs what it
  did NOT find (no political-order finding, no convictions, no compensation award), scene 1/scene 2
  kept distinct, accountability dated **"as of 2026" and left open**, no adjudication beyond the
  record. NUMSA expelled 8 Nov 2014 (33-24) / Vavi Mar 2015 / SAFTU Apr 2017, steelmanned from
  each side's own documents (minimum wage Act 9 of 2018 vs Marikana as rival exhibits, no verdict);
  the Poland cross-link ("won the state, lost the workplace?") offered as a QUESTION with the
  counter-case stated. Cited to SAHO, the O'Malley Archives, the statutes, Stats SA, the ILO,
  Wilson (1972) and the Marikana Commission report. Registered in \`seed-courses.ts\`; **no
  migration**, \`pnpm seed:courses\` (after review sign-off for promotion).
- ✅ **Africa Before Colonization: The Documented Record** (Culture & History,
  \`content/africa-precolonial\`), the **anchor of the precolonial-Africa track** (from BAM's
  \`world.md\` queue). **7 sections · 16 teaching lessons · 7 quizzes** (15-16-question banks, above
  the 10-question attempt cap so retries rotate; every question carries \`explanation\` +
  \`sourceLessonSlug\`) **· 1 exercise** (name the people/place/period, the anti-flattening drill).
  **Opens with the claim in the deniers' own words**, Hegel 1837 ("no historical part of the
  World") and Trevor-Roper 1965 ("darkness is not a subject for history"), both quotes verified,
  then walks the record: **Kush** (Kerma, the 25th Dynasty c. 747-656 BCE, Meroë, Meroitic's
  read-but-not-understood script), **Aksum** (gold coinage c. 270 CE, Ezana's cross coins ~340s,
  Ge'ez, the 1937→2005 stele), **Ghana→Mali→Songhai** + Timbuktu's book trade, **Great Zimbabwe
  with the documented denial** (Mauch/Bent/Ancient Ruins Ltd → Randall-MacIver 1905 →
  Caton-Thompson 1929 → **Rhodesia's 1970 censorship law and Garlake forced out**, per Pikirayi
  2012), the **Swahili coast** (African towns, per the Shanga archaeology; Ibn Battuta on Kilwa,
  1331), **Benin** (Ife/Frobenius-Atlantis as the erasure pattern; the 2023 manilla isotope study;
  the **1897 looting with hedged counts** + dated restitution status) and **Ethiopia** (Lalibela;
  Wuchale Art. 17 → **Adwa 1896**; "never colonized" taught precisely WITH the 1936-41 occupation).
  **Accuracy posture is the point:** **Mansa Musa is taught as a source audit**, al-Umari's actual
  mithqal report via Levtzion & Hopkins, "richest ever" **refused** as unquantifiable (traces to a
  2012 listicle), the Cairo gold "crash" labeled **contested** (Schultz 2006), caravan head-counts
  "reported, not established"; the 1076 "Almoravid sack of Ghana" is contested (Conrad & Fisher
  1982); Timbuktu manuscript counts are reported estimates; "University of Sankore" is flagged as
  anachronistic; the Ark of the Covenant is church tradition, not artifact. **African participation
  in slavery and the slave trades is taught plainly** (Thornton, Lovejoy, Northrup; SlaveVoyages
  ~12.5M embarked / ~10.7M landed; Afonso I's 1526 letters as contemporary dissent WITHOUT
  dressing him as an abolitionist; the "sold their own people" gotcha corrected as anachronism),
  and **romantic overcorrection is taught as a trap equal to erasure**. Section 6 is the
  transferable "how we know" toolkit (radiocarbon/Jenne-jeno/Igbo-Ukwu, the Arabic corpus in
  scholarly translation, Vansina's oral-tradition rules, Ehret's linguistics, the convergence
  audit). Cited to the UNESCO General History of Africa, Gomez, Green, Fauvelle, Hunwick, museum
  records and UNESCO World Heritage documentation. Registered in \`seed-courses.ts\`; **no
  migration**, \`pnpm seed:courses\`. Track proposal (7 follow-on courses + build order) at
  \`plans/future-courses/completed/culture-and-history/2026-07-15-africa-precolonial-track-proposal.md\` → \`/admin/future\`.
- ✅ **Afrocentricity: How to Evaluate a Contested Paradigm** (Culture & History, \`content/afrocentricity\`),
  the **anchor of a proposed Afrocentricity track** (\`plans/future-courses/completed/culture-and-history/2026-07-15-afrocentricity-track-proposal.md\`,
  renders at \`/admin/future\`), for high school students. **6 sections · 15 teaching lessons · 6 quizzes**
  (15-question banks, above the 10-question attempt cap so retries rotate; 90 questions) · 15 \`:::reveal\`
  self-checks; every question carries \`explanation\` + \`sourceLessonSlug\`. Afrocentricity is a **specific,
  named, genuinely contested** academic paradigm (**Asante** coined the term; roots in **Diop**), and the
  course does the hard thing: it teaches it **as its proponents define it**, presents the strongest claims
  **from their own books**, AND the substantive academic criticism **from the critics' own books**,
  **without the course taking a side**, asserting in its own voice only what is settled. The real
  deliverable is the transferable skill: **how to evaluate a contested paradigm.** The two live debates are
  taught with **no winner declared** and both sides cited from primary sources: the **Kemet / "was ancient
  Egypt Black?"** question (Diop vs. mainstream Egyptology, with the **2017 Schuenemann et al. ancient-DNA**
  study **dated and its limits stated**, one northern site, late window, three genomes) and the **Black
  Athena** exchange (Bernal vs. Lefkowitz + Bernal's 2001 reply; the concede/don't-concede split reported).
  **Stolen Legacy** (James) is taught as **academically rejected on specifics** (the Library of Alexandria
  postdates Aristotle's death) **without erasing** the documented Egypt→Greece influence. **Rigorous
  scholarship is distinguished from pop-Afrocentric myth** (the melanin pseudoscience of **Welsing/Jeffries**),
  a line Afrocentrism's **own** critics (**Howe**, **Ortiz de Montellano**) draw, so naming it is not
  partisan. Critics (**Howe/Appiah/Gilroy**) are steelmanned from their own books, then the proponents'
  replies, with honest scorekeeping. **No invented citations or quotes.** Cited to Asante, Diop, Bernal,
  Lefkowitz, Howe, Appiah, Gilroy, mainstream Egyptology and the 2017 aDNA paper (APA 7 + a \`## Sources\`
  list on every lesson). Registered in \`seed-courses.ts\`; **no migration**, \`pnpm seed:courses\`. The
  natural home for BAM's source note \`plans/future-courses/culture-and-history/he-did-the-work/2026-07-14-Molefi-Kete-Asante.md\`.
- ✅ **Pan-Africanism: The Idea, the Movement, the Reckoning** (Culture & History,
  \`content/pan-africanism\`), the **anchor of the Pan-Africanism track**
  (\`plans/future-courses/completed/culture-and-history/2026-07-15-pan-africanism-track-proposal.md\`, renders at \`/admin/future\`), for high
  school students. **6 sections · 16 teaching lessons · 6 quizzes** (15-question banks, above the
  10-question attempt cap so retries rotate; 90 questions) · a \`:::reveal\` self-check per teaching
  lesson; every question carries \`explanation\` + \`sourceLessonSlug\`. The full arc: 19th-century
  roots (Cuffe vs the ACS, the 1817 Bethel AME rejection, Delany, Ethiopianism, **Blyden's "African
  personality"** with his documented flaws) → **Williams's 1900 London conference** (Du Bois's
  verbatim "colour line" address) → the Congresses (1919's "as fast as their development permits"
  baseline vs **Manchester 1945**, taught as the pivot: workers' composition, independence demanded,
  the Nkrumah/Kenyatta/Banda roll call, honest footnotes) → **Garvey taught honestly** (UNIA scale
  with membership as a CONTESTED number; the Black Star Line collapse, the never-acquired *Phyllis
  Wheatley*, the single-count 1923 conviction AND Hoover's 1919 "notorious negro agitator" memo
  predating any crime, both halves, neither canceling; the KKK meeting; Du Bois's May 1924
  "lunatic or a traitor" verbatim, Garvey's colorist counterattacks paraphrased per quote policy) →
  **Nkrumah, Ghana 1957** (midnight-speech transcription variance flagged), the year of Accra 1958,
  **OAU 1963** (Casablanca vs Monrovia; "unite now or perish" scored honestly both ways;
  non-interference + Cairo 1964 borders from treaty text; Liberation Committee credit AND
  "dictators' club" debit) → **AU 2002** (Sirte 1999 with **Gaddafi taught plainly as the awkward
  midwife**; Article 4(h) verbatim, non-interference → non-indifference; AfCFTA/Agenda 2063 dated
  from the instruments; the text-vs-practice audit) → **Négritude** (the Nardal-salon Harlem bridge;
  Césaire/Senghor/Damas; Sartre's "anti-racist racism"; Soyinka's tigritude PARAPHRASED because
  wording varies) → **Rastafari/Ethiopia as the symbol-vs-fact set piece** (the "Look to Africa"
  prophecy audited as UNVERIFIABLE and traced toward James Morris Webb per Hill 1983; Garvey's
  documented 1937 "great coward" attack on Selassie; the two-ledgers method) → **the reckoning**:
  five structural tensions + the strongmen named with hedged, attributed numbers (Nkrumah's PDA and
  Danquah's death in Nsawam; Touré's Camp Boiro, where **OAU first secretary-general Diallo Telli**
  starved in 1977; **Amin chairing the OAU in 1975**; Mobutu; Gaddafi), because a celebration-only
  course isn't credible, and the dissident half of the tradition (Soyinka, Ngũgĩ, the survivors)
  named the crimes first. **Quote policy: verbatim-verified or explicitly flagged, never
  reconstructed; every date sourced; contested numbers taught as contested.** Cross-links (never
  duplicates) the shipped *Africa Before Colonization* and *Afrocentricity* anchors. Cited to Adi
  (2018), Adi & Sherwood (1995), Padmore's 1947 Manchester report, Hill's Garvey Papers, Grant,
  Cronon, Lewis, Nkrumah's and Du Bois's and Garvey's own writings, the OAU Charter and AU
  Constitutive Act, Meredith, Schmidt, Chevannes, Edmonds, Kesteloot, and Sharpley-Whiting (APA 7 +
  a \`## Sources\` list on every lesson). Registered in \`seed-courses.ts\`; **no migration**,
  \`pnpm seed:courses\`.
- ✅ **Pre-Columbian Mesoamerica: Cities, Calendars, and the People Who Are Still Here** (Culture &
  History, \`content/precolumbian-mesoamerica\`), the **anchor of the Pre-Columbian Mesoamerica
  track** (7 follow-on courses proposed at
  \`plans/future-courses/completed/culture-and-history/2026-07-15-precolumbian-mesoamerica-track-proposal.md\`). **7 sections · 17 teaching
  lessons · 7 quizzes** (15-question banks, above the 10-question attempt cap so retries rotate;
  105 questions; every question carries \`explanation\` + \`sourceLessonSlug\`) **· 1 exercise** (name
  the people/place/period, the anti-flattening drill) · one \`:::reveal\` per teaching lesson.
  The spread: the **Olmec** with the mother-vs-sister-culture question taught **as a live debate**
  (Diehl/Coe vs. Flannery & Marcus; Cascajal Block labeled unprovenienced/contested); **Aguada
  Fénix** (Inomata 2020, the oldest Maya monument is also the largest, found by LiDAR, read by its
  excavators as collective labor without kings and hedged as their argument); **Teotihuacan as the
  humility lesson** (builders, language, real name, and government all stated as UNKNOWN; the 378
  CE Tikal entrada known only via Maya writing; the selective burning c. mid-500s contested);
  the **Maya** (no empire, city-states; Tikal vs. Calakmul from the deciphered record; script +
  positional zero + Long Count; **the 2012 "doomsday" traced to Tortuguero Monument 6**, a
  damaged period-ending passage, an odometer rollover, no prophecy, per Stuart 2011; the **Classic
  collapse taught specific AND debated**, last stelae Tikal 869/Toniná 909, Chichancanab +
  Kennett drought cores, Petexbatun fortifications, brittle divine kingship, while the north
  flourished); the **Mexica** (Tenochtitlan's engineering with Cortés/Díaz market claims
  ATTRIBUTED as hostile witnesses; the Triple Alliance as a tribute empire "cheap to run, quick to
  shatter" read from the Codex Mendoza; **sacrifice taught honestly**, the excavated **Huei
  Tzompantli** (INAH, 2015-present) is real, the Fifth Sun logic explained-not-endorsed, and the 80,400
  / 136,000 chronicle figures **refused** as "reported, not established," with Harner's protein
  theory dismantled per Ortiz de Montellano 1978); **Oaxaca + the Purépecha** (the empire that
  beat the Aztecs; language isolate; bronze); **Central America beyond Mexico** (Joya de Cerén as
  the commoner-life corrective; the **Diquís spheres** with purpose honestly unknown and the
  Atlantis-mongering defused; the Isthmo-Colombian gold country); the **conquest per Restall's
  Seven Myths** (Indigenous-ally armies, "a civil war among Mesoamerican powers"; siege not
  technology; Quetzalcoatl-story labeled a probable colonial elaboration; **Nojpetén fell 1697**,
  the completion myth broken); the **demographic catastrophe as a RANGE** (~15-30M central-Mexico
  estimates, Cook & Borah vs. critics, → ~90% collapse to ~1-2M within a century, never one
  number, with guardrails against both minimizers and maximizers); and the **"how we know"
  methods lesson** (Landa's 1562 Maní burning quoted from his own Relación + the **~4 surviving
  codices**; the **Knorozov → Proskouriakoff → Coe** decipherment drama with Thompson as the
  authority-is-not-evidence caution; **PACUNAM LiDAR ~61,480 structures**). Closes with **"They
  are still here"**: ~7M Maya, ~6M speakers of ~30 Mayan languages, >40% of Guatemala (2018
  census), ~1.65M Nahuatl speakers (INEGI 2020), Caste War, CEH 1999 findings, Menchú's Nobel
  WITH the Stoll controversy reported, Guna Yala, Berta Cáceres, and why the "vanished
  civilization" trope harms living people. Cited to Coe & Houston, Miller-adjacent art-history
  sources, Martin & Grube, Cowgill, Smith, Restall, Townsend, INAH reporting, Nature/Science
  papers, the Popol Vuh and Florentine Codex in scholarly translation, and UNESCO. Registered in
  \`seed-courses.ts\`; **no migration**, \`pnpm seed:courses\` (task 109).
- ✅ **Asia Before European Colonization: The Center of Gravity** (Culture & History,
  \`content/precolonial-asia\`), the **anchor of the precolonial-Asia track** (from BAM's
  \`world.md\` queue), for high school students. **7 sections · 17 teaching lessons · 7 quizzes**
  (15-question banks, above the 10-question attempt cap so retries rotate; 105 questions, every one
  carrying \`explanation\` + \`sourceLessonSlug\`) **· 1 exercise** (name the civilization/person/place,
  the anti-flattening drill) · a \`:::reveal\` per teaching lesson. **Orientation depth by design**
  (a map and a frame; depth belongs to the track's 8 proposed follow-ons): the zones, South Asia
  (Indus with the script taught as **UNDECIPHERED**, incl. the Farmer/Sproat/Witzel-vs-Parpola
  dispute over whether it encodes language at all; Ashoka's Kalinga edict with its figures flagged
  as the king's own; **zero cited link by link**, Aryabhata 499, Brahmagupta 628, Khmer 683,
  Gwalior 876, Bakhshali radiocarbon **contested** per Plofker et al. 2017; the Mughals as Central
  Asian **outsiders**), East Asia (Han census 2 CE as a different KIND of evidence; the An Lushan
  "36 million dead" **rejected** as a census artifact; Diamond Sutra 868; the Song revolution with
  primary sources named and Hartwell's iron figure labeled his estimate; Genji "often called" the
  first novel; sakoku as managed trade; **Jikji 1377 metal movable type before Gutenberg** stated
  precisely; Hangul's named inventor), **Southeast Asia given a full section** (Angkor per Evans et
  al. 2007 "largest preindustrial settlement complex," the Mouhot "discovery" refused; Srivijaya
  reassembled by Coedès 1918 as a lesson in what forgetting proves; Majapahit's Nagarakretagama
  read as court panegyric), and the connective tissue (Silk Roads per Hansen's revision + the
  Belitung wreck; the Baghdad translation movement with the **House of Wisdom hedged** per Gutas;
  the Mongols **neither only-barbarian nor only-Pax**, chronicle death tolls read as expressions of
  catastrophe, not counts). 🔴 **The thesis is cited, not asserted**: Maddison's (2007) shares
  (China+India ≈ **roughly half of world output as late as 1820**) taught as attributed
  reconstructions with caveats and NO false precision; **Pomeranz (2000) vs Broadberry/Guan/Li
  (2018)** taught as a live debate, **no winner declared**. **No utopia**: caste between the two
  myths (neither eternal essence nor British invention, per Bayly), Joseon **nobi** (Palais's ~30%
  attributed as his estimate), Khmer temple bondage (Zhou Daguan eyewitness), the Indian Ocean
  slave trade (Campbell; Malik Ambar), and **conquest before colonization** (Chola 1025, Ming-
  Vietnam 1407-27, Imjin 1592-98, Japan's 1910 annexation of Korea), "European colonization"
  taught precisely (enclaves 1510-1571 vs **Plassey 1757**; Japan/Korea/Siam/most of China never
  European colonies). Registered in \`seed-courses.ts\`; **no migration**, \`pnpm seed:courses\`.
  Track proposal (8 follow-on courses + build order) at
  \`plans/future-courses/completed/culture-and-history/2026-07-15-precolonial-asia-track-proposal.md\` → \`/admin/future\`.
- ✅ **Golf: Play It, Know It, Work In It** (**Sports**: a new category), 42 lessons in 6 sections
  (How to Play · The Rules · Strategy · History · Tours & Leagues · Opportunities), for high school
  students. Rules cited to the 2023 code the USGA and The R&A write jointly; the World Handicap
  System taught from the verified figures (launched Jan 2020, max Index 54.0, 54 holes for an
  initial index, Index = average of the **lowest 8 of the last 20**, i.e. potential, not average).
  The **History** section is the spine: the PGA's Caucasian-only clause (1934-Nov 1961, acknowledged
  but never apologized for) and the three documented evasions institutions used to stay segregated,
  rename the tournament an "Invitational," lease the municipal course to a sham "private club," or
  sell it, plus the statutory reason they worked (**Title II does not list golf courses at all**;
  42 U.S.C. § 2000a(b), and § 2000a(e) exempts private clubs), which is why desegregation ran
  through the **Fourteenth Amendment**. Centerpiece is a **primary-source lesson**: students read the
  **January 1962 *Golfdom*** trade report of the repeal and find it credits "difficulties in making
  tournament arrangements" and names none of Sifford, Spiller, Rhodes, or Mosk, the article isn't
  false, it's *emptied*. Corrections carried deliberately against widely published error (incl. the
  PGA TOUR's own site): *Holmes* was **vacated**, not reversed; the Greensboro Six did **not** lose
  5-4 (*Wolfe*, 1960, dismissed the appeal); *Palmer v. Thompson* is a **pool** case. **Opportunities**
  is the payload: the **2022 amateur-status rewrite legalized sponsorship/endorsement/NIL/expenses/
  free equipment** (paid instruction is the one door still shut, and non-cash payment counts), and
  the **U.S. Open is genuinely open**, any amateur at a **0.4** Handicap Index may enter, and the
  USGA accepted a record **10,202 entries** for the 2025 U.S. Open. No unverifiable figure is printed
  (no NGF standalone Black-participation %, because none exists, the absence is taught as the
  finding; no U.S. Women's Amateur handicap limit, because it couldn't be verified).
  \`pnpm seed:courses\` picks it up. First of the five sports courses.
- ✅ **Croquet** (\`content/croquet-course\`, Sports): 36 lessons across **8 sectioned modules**
  (28 teaching + 8 section quizzes, each quiz a **15-question bank** so the 10-question attempt cap
  actually rotates; every question carries \`sourceLessonSlug\`). The load-bearing constraint:
  **croquet is not one game.** Golf Croquet and Association Croquet (WCF), American Six-Wicket
  (USCA) and informal garden croquet have different courts, turn structures and scoring, so **every
  rules lesson names the code it teaches in bold in its first line** and the one lesson that compares
  them says so explicitly. Handicaps are taught **per code**, incl. the trap that American and
  Association handicaps are **different scales** (the USCA says add two), and the course **refuses
  to quote a numeric range** for the American scale because the USCA publishes no floor.
  **Every rule number was re-read in the governing body's current rulebook**, not recalled: 42 of 45
  verified verbatim, three corrected (AC choice-of-ball is **Law 2.6.1**, not 2.3; the USCA shot
  clock is **Rule 13.8** with its "in a time limit game" qualifier restored, not "13.8(a)"; USCA
  **17.1 is "Option to Play Either Ball"**, an experimental rule). Where **no** rule number exists the
  course says so instead of inventing one, "break" is not defined in the AC Laws, "jump" appears
  **zero** times in the GC Rules, "carryover deadness" appears **zero** times in the USCA rules.
  Sections 6-8 do the part croquet courses skip: **history you can actually check** (incl. a
  "stories we cut" lesson that shows its own working, the All England Croquet Club was founded on
  the **Strand**, not at Wimbledon; the croquet women were **not** the first female Olympians), the
  club/handicap ladder, and the real openings for an amateur or entrepreneur. Unsourceable folklore
  (a Boston croquet "ban") was **cut**, not softened. \`pnpm seed:courses\` picks it up; **no
  migration**.
- ✅ **Know Your Rights at Work** (Civics): the **labor-side sibling** of *The Bill of Rights: Know
  Your Rights*, and the educational layer under Work.WitUS's union-contract product. 19 lessons across
  **6 sections** (13 teaching · 2 exercise · 6 quizzes, banks of **15** so the 10-question attempt cap
  actually rotates; every question carries an \`explanation\` + \`sourceLessonSlug\`). Six women, one
  argument in six movements: **Addie Wyatt** (what a contract *is*, the seniority clause that saved her
  job at seventeen) · **Dolores Huerta** (building power outside the room) · **Crystal Lee Sutton** (what
  retaliation *costs* the person who absorbs it) · **Sara Nelson** (leverage) · **Fran Drescher +
  Meredith Stiehm** (AI likeness, residuals, and an employer restructuring the job so the old contract
  stops mapping onto it). **The law is quoted, never guessed**: NLRA §7 (29 U.S.C. § 157), the §2(3)
  exclusions + §2(11) "supervisor" (§ 152), §8(a)(1)/(3)/(4) (§ 158), §10(b)'s **six-month** charge clock
  and §10(c)'s **make-whole-not-punitive** remedy (§ 160), 29 C.F.R. § 102.9 ("**any person** may file"),
  and the **Railway Labor Act** (45 U.S.C. § 156 + the NMB's own release/30-day-cooling-off process),
  because flight attendants are *excluded* from the NLRA, which is the whole reason Nelson's leverage
  lesson works. \`NLRB v. Washington Aluminum\`, 370 U.S. 9 (1962) anchors protected concerted activity:
  **no union required**. At-will employment **varies by state**, so the course says so and names Montana
  as the statutory exception rather than asserting one state's rule as universal. **Five calendar errors
  corrected on purpose**: Wyatt was one of **twelve** women on Time's 1975 cover (Time named "American
  Women" *collectively*), her 1976 election was to the **Amalgamated Meat Cutters** (UFCW didn't exist
  until 1979), Sutton's mill was **Roanoke Rapids** (and the union was the **TWUA**, not ACTWU), Drescher
  and Stiehm are **former** presidents (both left office Sept 2025), and Nelson's unverifiable "Time 100"
  credit is **dropped and said so in-lesson**. **Sutton's court case does not exist**, a published-
  opinions search returns no case bearing her name, so the course teaches retaliation from the statute and
  **says so out loud** instead of inventing a citation. The **Huerta/Chavez** record (March 2026) is
  addressed **directly and cited** (AP/NPR/CalMatters), dated, adjudicating nothing and inventing no
  quote: *a movement is not a saint; the person who built the power can also be harmed inside it.*
  \`pnpm seed:courses\` picks it up; **no migration**.
- ✅ **Tennis: Play It, Read It, Work In It** (Sports): 41 lessons across **8 sections**, each with
  its own quiz (banks of **15-16** questions, so the 10-question attempt cap actually rotates):
  the rules · **hitting the ball** (grips, strokes, footwork) · **strategy** (the First 4 Shots,
  Serve +1, court geometry, doubles) · origins & amateurism · **the people** · how the sport is
  organized · opportunities for amateurs · opportunities for entrepreneurs. **Governance is stated
  correctly**: the **ITF publishes the Rules of Tennis**; the **ATP/WTA tours and the four Slams
  layer their own conditions on top, and the Slams are run by their national federations and the
  Grand Slam Board, not by the tours.** Rule numbers are read out of the ITF 2026 PDF, never guessed
  (tie-break is Rule 5(b), not a rule of its own; service let is Rule 22; No-Ad/No-Let/match
  tie-breaks are Appendix VI), and formats that **vary by event** are named as varying rather than
  asserted as universal. The **equal-prize-money timeline is the honest one**: US Open **1973**
  (first, via a boycott threat + a Bristol-Myers cheque), Australian Open **1984** → **reverted to
  paying men more by 1996** citing TV ratings → restored **2001**; Wimbledon **2007** (22 Feb, last
  to offer *any* equal pay); Roland-Garros **2006 champions only → 2007 full draw** (16 Mar, last to
  *full-draw* equality), a **34-year** climb, with the WTA's rest-of-tour pathway still pledged for
  **2027/2033**. Covers the segregated **American Tennis Association**, **Althea Gibson**, **Arthur
  Ashe**, **Billie Jean King**, the **Original 9**, the founding of the **WTA**, and the **Open era
  (1968)**. **No invented statistics**: where full per-round prize-money distribution data doesn't
  exist, the course says so instead of fabricating a table. \`pnpm seed:courses\` picks it up.
- ✅ **Football: Play It, Read It, Work In It** (Sports): 42 lessons across **8 sections**, each with
  its own quiz (banks of **15**, so the 10-question attempt cap actually rotates; 120 questions, every
  one carrying an \`explanation\` + \`sourceLessonSlug\`). The game the US calls soccer, called
  **football** throughout at BAM's instruction: the game & the pitch · **how to play** (first touch,
  dribbling, finishing, defending, goalkeeping) · **the Laws** · **strategy** · **history** · who runs
  what & the leagues · money & labor · **opportunities for amateurs and entrepreneurs**.
  **Governance is stated correctly, and this is the load-bearing part**: the **Laws of the Game are
  written by THE IFAB, not FIFA**, FIFA holds **4 of 8 votes**, a change needs a three-quarters
  majority (**6**), so FIFA *cannot change a Law alone*. There are **17 Laws**, revised annually, and
  every Law statement is read out of the official **Laws of the Game 2026/27** PDF (effective 1 July
  2026) with its Law number, never guessed. **Offside is Law 11** (hands/arms are not considered),
  **handball sits inside Law 12** (the current text, the old "accidental handball anywhere in the
  build-up voids the goal" clause is **gone**, and the course says so), and **VAR is Law 5 §4**
  (including the *new* 2026/27 competition-option corner-kick review). **Contested numbers are taught
  AS contested, never resolved to a headline**: the Dick, Kerr Ladies' Goodison Park crowd (c.
  46,000-53,000) and **Qatar 2022**, where four figures are shown to answer four *different* questions,
  the Guardian's **6,500** (all-cause, five nationalities, a decade), Qatar's **37** (stadium sites
  only), Al-Thawadi's own **400-500** (tournament-connected projects), and the **ILO's 50** (work-
  related, 2020), landing on the honest finding that the toll is unknown *because the deaths were not
  investigated*. History is told honestly: **ball games long predate England** (FIFA's own careful
  cuju claim, with **no** fake family tree to Wembley), the **1863** codification, and a full lesson on
  **the FA's 1921 ban on women's football, which lasted 50 years**, the resolution quoted verbatim
  ("quite unsuitable for females"). The entrepreneur section is concrete and cited: **refereeing** as a
  real paid job from age **13** (one association's *published* pay scale, \$30-\$90/game), the coaching
  license ladder, the **pay-to-play** problem (Aspen/Project Play: soccer ≈**\$1,188**/child/season;
  **24% vs 40%** participation by household income), and the honest odds (**NCAA's own** table: **1.4%**
  of HS boys and **2.8%** of girls reach D-I, and the NCAA publishes **no** HS→pro figure for soccer,
  which the course explains rather than inventing). **No fabricated statistics, quotes or people**; the
  "soccer" etymology is verified as a **British** coinage and the undocumented Wreford-Brown
  attribution is explicitly **not** repeated. \`pnpm seed:courses\` picks it up.
- ✅ **Chess: Play It, Study It, Build With It** (Sports, \`content/chess-course\`): 34 lessons
  across **6 sections**, each with its own quiz (banks of **15**, so the 10-question attempt cap
  actually rotates; 90 questions, every one carrying \`explanation\` + \`sourceLessonSlug\`), 28
  \`:::reveal\` checks (one per teaching lesson), spaced recall cards, APA 7 + \`## Sources\` throughout.
  How to play (board, the six pieces, check/mate/stalemate, castling, en passant, promotion,
  algebraic notation) · **the FIDE Laws of Chess with VERIFIED article numbers**, touch-move is
  **Art. 4.3**, and the claimed-vs-automatic draw distinction most summaries miss is taught
  head-on (threefold **9.2** / fifty-move **9.3** are CLAIMED; fivefold **9.6.1** / 75-move
  **9.6.2** are AUTOMATIC; flag-fall **6.9** with its no-possible-mate draw exception; rapid/blitz
  bounds from **Appendices A/B**; where a sub-claim couldn't be pinned to a number it's taught
  without one · strategy (opening principles over memorization, forks/pins/skewers, discovered
  attacks, endgames, piece values flagged as **coaching convention, not law**) · **verified
  history**: chaturanga (~6th-c. India) → shatranj → the c. 1475 "mad queen" revolution (Murray
  1913; Yalom 2004), Steinitz-Zukertort **1886**, FIDE takeover **1948**, Menchik **1927**,
  Fischer **1972**, Kasparov **1985**, and the Deep Blue story kept EXACTLY right (**Kasparov WON
  1996 Philadelphia 4-2; Deep Blue won the 1997 NYC rematch 3½-2½, Game 6 on 11 May 1997**),
  AlphaZero **2017** (+28 =72 −0 vs Stockfish; *Science* 2018), and the **2020 boom on Netflix's
  own numbers** (62M households/28 days; Chess.com new players ×5) · organized chess (FIDE/US
  Chess pyramid, **Elo explained**, US Chess 1960, FIDE 1970, GM/IM/FM/CM thresholds + the
  27-game norm system from Handbook B.01, Olympiad since 1927, Swiss system, **chess.com vs
  Lichess as a business-model exhibit**) · and an **honest amateur/entrepreneur economy**: almost
  nobody earns a living *playing*, the course maps coaching + the scholastic pipeline, content,
  TD/arbiter/organizer work, and **fair play as a new profession**, with the **Carlsen-Niemann
  case stated precisely** (100+ likely ONLINE games per Chess.com's 2022 report, **no
  determinative OTB evidence**; suit dismissed June 2023; resolved Aug 2023) and **no invented
  rates or salaries**, numbers carry a year + source or were cut. Re-run \`pnpm seed:courses\`;
  **no migration**.
- ✅ **/explore is a landing page now** (\`feat/explore-landing\`): the Commodity Map page was an
  \`<h1>\`, one sentence, and the map: a tool page that explained nothing and asked for nothing. It
  now answers **what is this → what will my student learn → why trust it → what next**, for the
  people who actually buy (parents, teachers, homeschoolers), each addressed on their own terms.
  **The map is still the centerpiece**, short hero, map immediately below it, both CTAs pointing
  back at it. **Every figure on the page is a count of the tenant's own rows** (episodes, origins,
  seasons, belt countries, lessons, courses, free courses, cited sources, verified sources, tracked
  claims, named instructors) via a new tenant-scoped \`src/db/queries/explore.ts\`, \`course_sources\`
  / \`course_claims\` carry no \`tenant_id\`, so every aggregate INNER JOINs \`courses\` and filters
  \`courses.tenant_id\`; that join IS the boundary. **No invented stats, no efficacy claims, no
  testimonials**; the one pedagogical claim carries three real, verified APA 7 citations rendered
  on the page (Smith 2002; Sobel 2004; McGrew et al. 2018). The FAQ answers only what the repo can
  answer truthfully (cost is derived from \`price_type\`), time commitment is still **deliberately
  absent** pending BAM (\`plans/user-tasks/72\`); **age range is now confirmed (high school)** and
  **standards alignment now ships** (see below), so both have been removed from that list. Hero
  copy is per-tenant overridable via \`platform_settings\`
  (\`explore_headline\`/\`explore_subhead\`/\`explore_intro\`) with brand-neutral defaults, **no
  migration**. Metadata/OG/JSON-LD tenant-scoped. Mobile-first (no 320px overflow; ≥44px targets).
- ✅ **/explore: pricing conversation + the map fixes** (\`feat/explore-pricing-contact\`): closes
  three of the four open questions from \`plans/user-tasks/73\` and three map reports.
  **Age range: answered**, "Designed for high school students" now sits under the \`<h1>\` and in the
  FAQ, per-tenant overridable via \`platform_settings.explore_audience\` (**no migration**).
  **Time commitment: still TBD, and the page SAYS so** rather than deriving an hours-per-week figure
  from \`lessons.duration_seconds\`, a parent plans a school year around that number, so a wrong one
  is worse than none. **Standards alignment: still absent**, with a marked insertion point for the
  separate \`src/lib/standards.ts\` work. **Pricing: a "contact us for pricing" form** (\`#pricing\`),
  name / email / role / students / message, **Zod-validated server-side**, tenant resolved from the
  HOST, honeypot + a per-IP sliding window (the \`/api/v1\` limiter, extracted to
  \`src/lib/rate-limit.ts\` and now shared rather than duplicated). No captcha dependency, and **no
  price is stated anywhere**, that is the point. It **persists the lead FIRST and emails second**:
  a Mailgun failure logs loudly and returns \`notified: false\`, but the enquiry is already in
  \`leads\` and readable at \`/admin/leads\`, because a lost lead is a lost sale. **Migration:
  \`0034\` adds \`leads.inquiries\` (jsonb, append-only)**, the (tenant, email) unique constraint
  meant a repeat enquiry was being silently dropped by \`ON CONFLICT DO NOTHING\`; it now appends.
  **Map fixes:** the season filter is **gone** (it was a hardcoded \`SEASONS\` array carrying ONE
  brand's episode titles into a multi-tenant component, and it hid 2/3 of the pins from a first-time
  visitor), season survives as a data-derived heading in the episode list; clicking an episode
  **no longer navigates away** but opens a shared \`<EpisodeDetail>\` panel in place (lessons, cited
  sources, then an explicit "open the episode" second step), keyboard-openable with Escape + focus
  return; and **sharing /explore now previews the actual map** (\`/api/og?map=1\` renders the tenant's
  OWN pins via d3-geo → SVG → data URI, falling back to the branded card if it has no pins).
- 🎉 **All 51 jurisdictions mapped: the academic-standards fan-out is COMPLETE** (\`feat/standards-nd-sd\`, \`feat/standards-vt-wy\`, \`feat/standards-sd\`, \`feat/standards-wy\`). The finder and matrix now cover every US state plus the District of Columbia, and \`NEXT_UP\` is empty. The final four: **North Dakota (34 standards, 19 full, 15 partial)**, bespoke social studies with no-registration voting and a low-threshold initiative; **South Dakota (34 standards, 29 full, 5 partial)**, whose revised 2023 \`9-12.C.17\` anchors South Dakota and Native American government nearly 1:1 to \`state-civics-sd\`; **Vermont (17 standards, 5 full, 12 partial)**, the social-studies edge case that adopted the national C3 Framework rather than publishing its own codes (mapped honestly onto the general civics indicators, with the Vermont-specific gap documented), plus its independent-republic origin and 1777 adult-slavery ban; and **Wyoming (17 standards, 5 full, 12 partial)**, whose \`SS12.1.5\` names both the United States and Wyoming constitutions, giving the flagship a real home (the 1889 constitution, the five-officer plural executive with no lieutenant governor). No migration, no seed.
- ✅ **West Virginia + Maine mapped** (\`feat/standards-wv-me\`); the standards finder now covers **43
  jurisdictions**, and \`/academic-standards?state=WV\` and \`?state=ME\` flip from "not mapped yet" to
  real pages. **West Virginia** is mixed and mostly bespoke: it adopted THEN repealed the Common Core
  (2015 to 2016), so its ELA is now West Virginia's own (codes ELA.11.x, mapped bespoke and never
  aliased to the shared Common Core file). Mapped: the WVCCRS **Civics** course (WVBE Policy 2520.4,
  SS.C.1 through SS.C.22 plus two Economics standards), transcribed verbatim from the WVDE Social
  Studies resource booklet, where SS.C.20 (state and local government) and SS.C.13 (state judicial
  systems) host West Virginia's own government (Constitution of 1872, plural executive with no
  Lieutenant Governor, 100 Delegates and 34 Senators, the 2015 switch to nonpartisan judicial
  elections and the 2022 Intermediate Court of Appeals, 55 counties), and SS.C.17 hosts the BVC
  media-literacy method; plus a bespoke **Grade 11 ELA** framework (Policy 2520.1A). West Virginia
  **science** is deferred honestly (its NGSS-derived standards are only available as image-only scans,
  so verbatim-or-nothing keeps it in "what we don't claim"). **Maine** is mixed: it adopted the
  **NGSS** verbatim in 2019 (LD 283), so the shared NGSS file is adopted with no aliases, but its ELA
  and social studies are Maine's own. Mapped: the **Maine Learning Results** Civics and Government
  (Civics and Government 1 and 2) and History (History 1 and 2) strands, Grades 9 to Diploma,
  transcribed verbatim from the 2019 Maine DOE strand PDFs, hosting Maine's own government (Constitution
  of 1820 and the split from Massachusetts, the Governor as the only statewide-elected official with
  the Attorney General, Secretary of State, and Treasurer elected by the Legislature, first-in-nation
  ranked-choice voting, the citizen initiative and people's veto, the appointed Law Court, town
  meeting, and Nebraska-style split electoral votes); plus a bespoke **Grade 9 to Diploma ELA**
  framework (Maine reorganized and reworded the Common Core into its own strands, so it is mapped
  bespoke rather than aliased). Maine's Economics and Geography strands are deferred to a later pass.
  \`NEXT_UP\` advances to **North Dakota and South Dakota**. No migration, no seed.
- ✅ **Rhode Island + Alaska mapped** (\`feat/standards-ri-ak\`); the standards finder now covers **43
  jurisdictions**, and \`/academic-standards?state=RI\` and \`?state=AK\` flip from "not mapped yet" to
  real pages. **Rhode Island (19 civics standards, 5 full, 14 partial)** is inherit-heavy: it adopts
  the shared Common Core ELA (adopted July 1, 2010) and NGSS (Rhode Island was the first state to
  adopt NGSS, spring 2013) verbatim, and maps the bespoke **Rhode Island Social Studies Standards
  (2023)** High School Civics frame (SSHS.CVC), transcribed verbatim from RIDE. SSHS.CVC.4.5 (state,
  local, and tribal governments) is the \`state-civics-ri\` flagship's home for the
  no-county-governments, 2004 separation-of-powers, life-tenure Supreme Court, and 2020 name-change
  lessons, while SSHS.CVC.3.2/2.4 (ratification) and SSHS.CVC.6.3 (the Dorr Rebellion) carry Rhode
  Island's own history. **Alaska (5 Government and Citizenship standards + 6 bespoke ELA standards, 6
  full)** is bespoke-heavy because Alaska is a notable non-adopter of the Common Core: its **Government
  and Citizenship** content standards (A to G) anchor the \`state-civics-ak\` flagship at Standard C
  ("the character of government of the state") for boroughs and the Unorganized Borough, the strong
  governor, the Permanent Fund, merit-selection courts, and the top-four/ranked-choice election
  system; its **2012 ELA** standards are Alaska's own (its informational-text strand is edited away
  from the Common Core), so they are mapped as an own framework, not an alias; and its **2019 science**
  standards reproduce NGSS HS-ESS3-1 verbatim, so NGSS is adopted. Both states publish honest reject
  lists (tribal governance, international affairs). NEXT_UP advances to North Dakota + South Dakota.
- ✅ **Delaware + Montana mapped** (\`feat/standards-de-mt\`); the standards finder now covers **43
  jurisdictions**, and \`/academic-standards?state=DE\` and \`?state=MT\` flip from "not mapped yet" to
  real pages. **Delaware (20 standards, 8 full)** is inherit-heavy with a bespoke social-studies
  frame: the mapped codes are the Grades 9-12 End of Cluster Expectations of the **Delaware Social
  Studies Standards** (Civics, Economics, Geography, and History strands), transcribed verbatim from
  the University of Delaware DSSEP mirror (education.delaware.gov is JavaScript-rendered and returns
  no benchmark text). The Civics strand's four anchor standards (Government, Politics, Citizenship,
  Participation) give the \`state-civics-de\` flagship a home for Delaware's signature civics: the
  only state that amends its constitution with no public vote, the Court of Chancery corporate
  capital, the constitutional major-party balance on its bench, and its three counties. Delaware also
  adopts the Common Core for ELA (2010; text verbatim, canonical CCSS codes, code-print style
  unverified and labeled as a fallback) and the NGSS (7th state to adopt, September 2013; verbatim).
  **Montana (23 standards, 5 full)** is bespoke across the board and shaped by **Indian Education for
  All**: the mapped codes are the Grades 9-12 civics/economics/geography/history standards of the
  **Montana Content Standards for Social Studies** (adopted November 2020, effective July 2021),
  Montana's own IEFA-rewritten Grades 11-12 ELA/literacy standards (Common Core numbering but
  Montana's own text, so cited bespoke rather than aliased), and Montana's own 2016 Earth and Space
  Science standards. Civics-and-government (1)(e), (1)(i), and (1)(j) host the \`state-civics-mt\`
  flagship's 1972 constitution (clean-and-healthful-environment, privacy, and right-to-know rights),
  its biennial 90-day citizen Legislature, and its strong direct democracy. Every tribal-sovereignty
  and American Indian standard and clause is faithfully rejected, because the catalog teaches neither
  tribal governments nor American Indian history, and published loudly under "What we don't claim."
  **NEXT_UP advances to North Dakota and South Dakota.**
- ✅ **Iowa + Mississippi mapped** (\`feat/standards-ia-ms\`); the standards finder now covers **34
  jurisdictions**, and \`/academic-standards?state=IA\` and \`?state=MS\` flip from "not mapped yet" to
  real pages. **Iowa (23 standards, 14 full, 9 partial)** is inherit-heavy with a bespoke
  social-studies frame: the mapped codes are the High School Civics/Government (SS.9-12.Gov) and
  Inquiry (SS.9-12) standards of the current **Iowa Academic Standards for Social Studies (January
  2026)**, transcribed verbatim from the Iowa DOE. SS.9-12.Gov.18 (the government of the State of
  Iowa), Gov.20 (Iowa's local governments), and Gov.13 (Iowa election law, the Iowa Caucuses, and
  redistricting) give the \`state-civics-ia\` flagship a near 1:1 home for its caucuses, nonpartisan
  Legislative Services Agency redistricting, Missouri-Plan judiciary, 99 counties, and
  no-citizen-initiative lessons, while the Inquiry source-evaluation anchors (SS.9-12.3, SS.9-12.4)
  carry the media-literacy method. Iowa's 2024 ELA standards are Common-Core-derived but Iowa revised
  RI.11-12.6 ("artistry" not "beauty") and WHST.11-12.8 ("credible... recognition of bias" not
  "authoritative"), so the six RH/RI/WHST grade 11-12 codes are transcribed from Iowa's own document
  rather than aliased. **Mississippi (12 standards, 7 full, 5 partial)** is bespoke-leaning: the
  mapped codes are the **2018 MS College- and Career-Readiness Standards for the Social Studies** US
  Government course (USG) plus the Mississippi Studies course's MS.10, transcribed verbatim from MDE
  (a browser-user-agent fetch; the site returns 403 to a plain fetch). MS.10 (the structure and
  function of local and state government in Mississippi) gives the \`state-civics-ms\` flagship a 1:1
  home for its 1890 constitution, unusually powerful Lieutenant Governor, struck-down 2021 citizen
  initiative, 82-county board-of-supervisors layer, and nonpartisan elected judiciary, while
  USG.6.7/6.8 host the media-literacy method. MS's 2025 literacy standards are Common-Core-derived but
  MS revised RH.11-12.6 ("author's" singular, not "authors'"), so the five RH/WHST grade 11-12 codes
  are transcribed from MS's own document rather than aliased. Honest gaps published per state: Iowa's
  science (NGSS as a 2015 lead state, but documented Iowa revisions, so HS-ESS3-1 not confirmed
  verbatim) and math, and Mississippi's science (its own 2018 standards, NOT NGSS), math, and
  RI.11-12.6 (in MS's separate ELA document) are deferred rather than blind-aliased. \`NEXT_UP\`
  advances to **Idaho and West Virginia**. No migration, no seed.
- ✅ **New Mexico + Nevada mapped** (\`feat/standards-nm-nv\`); the standards finder now covers **34
  jurisdictions**, and \`/academic-standards?state=NM\` and \`?state=NV\` flip from "not mapped yet" to
  real pages. Both states INHERIT Common Core ELA (adopted 2010) and NGSS (New Mexico's 2018 NM STEM
  Ready!, Nevada's 2014 NVACSS), mapped once in \`shared/\`, and add bespoke social-studies frames.
  **New Mexico (34 standards across 5 frameworks, 11 full):** the **2022 New Mexico Social Studies
  Standards** (adopted February 2022, effective 2023) supply three bespoke courses (High School
  Civics, Economics, World History); three civics standards are specifically about New Mexico
  (9-12.Civ.29 its constitution, 9-12.Civ.30 its diverse populations, 9-12.Civ.31 its government
  entities), giving the \`state-civics-nm\` flagship a genuine home for the bilingual 1912
  constitution and the only unpaid state legislature in the nation. **Nevada (38 standards across 5
  frameworks, 8 full):** the **2018 Nevada Academic Content Standards for Social Studies** fold
  civics into one Grade 9-12 Civics & Economics course, plus U.S. History (1877-Present) and World
  History (1300-Present); SS.9-12.CE.19 (compare the U.S. and Nevada constitutions) and CE.18
  (Nevada politics) host the \`state-civics-nv\` flagship's 1864 "Battle Born" constitution, the
  "None of These Candidates" ballot, gaming regulation and the no-income-tax structure, and the
  two-election amendment rule. Provenance: New Mexico's PED site is captcha-blocked and Nevada's DOE
  now serves a single-page-app shell, so both social-studies documents were transcribed verbatim
  from byte-faithful government/district mirrors (recorded in each file header; \`sourceUrl\` is the
  canonical DOE link). Coverage is honest full/partial with a per-state "What we don't claim" reject
  list. \`NEXT_UP\` advances to **Idaho and West Virginia**. No migration, no seed.
- ✅ **Nebraska mapped** (\`feat/standards-ks-ne\`); the standards finder now covers 34 jurisdictions,
  and \`/academic-standards?state=NE\` flips from "not mapped yet" to a real page (8 standards in 1
  bespoke framework, 5 full, 3 partial). Nebraska is a notable NON-adopter of the Common Core, so it
  is bespoke-heavy: no shared framework is adopted. The mapped codes are the **High School Civics**
  standards of the **Nebraska Social Studies Standards (2019)** (approved by the State Board of
  Education on November 8, 2019), transcribed verbatim from NDE's own PDF. Unlike Kansas's skills-only
  design, Nebraska's civics standards NAME government content: **SS HS.1.1.e** (state government) even
  lists "bicameral/unicameral" in its own example set, so the \`state-civics-ne\` flagship's headline
  gets a 1:1 home, Nebraska's one-house, officially nonpartisan **Unicameral** of 49 senators (with
  its guaranteed public hearing for every bill, three-stage debate, and no conference committee),
  plus its merit-selection judiciary, its status as the only all-public-power state, and its
  Maine-style split of presidential electoral votes by congressional district (the Omaha "blue dot").
  SS HS.1.1.d hosts Nebraska's local government (93 counties, natural resources districts, and elected
  public-power boards) and the SS HS.1.2 standards host civic participation and the BVC media-literacy
  method (SS HS.1.2.f). Honest gaps published: Nebraska's ELA and math (Nebraska's own, not Common
  Core) and its 2017 science (Nebraska's own, NGSS-influenced but not verbatim) are deferred rather
  than blind-aliased. \`NEXT_UP\` advances to **Idaho and West Virginia**. No migration, no seed.
- ✅ **Kansas mapped** (\`feat/standards-ks-ne\`); the standards finder now covers 33 jurisdictions,
  and \`/academic-standards?state=KS\` flips from "not mapped yet" to a real page (15 standards across
  3 frameworks, 7 full, 8 partial). Kansas is UNUSUAL: the **Kansas Standards for History,
  Government, and Social Studies (2013)** are deliberately skills, not content. Five thematic
  Standards (1 "Choices have consequences" through 5 "Relationships are dynamic"), each with four
  benchmarks, and KSDE states outright that assessments focus on the Standards and Benchmarks, not
  specific content. So Kansas publishes no code that names its own government. The **High School
  United States Government** course (Kansas Course Code 04151) applies those benchmarks, so the
  \`state-civics-ks\` flagship teaches Kansas's structure (its plural executive, its 125 and 40
  Legislature, its merit-selection Supreme Court, its lack of a citizen initiative, its strong home
  rule, and its 105 counties, all rooted in Bleeding Kansas and the still-in-force free-state
  Wyandotte Constitution of 1859) as the content that exercises the benchmark skills. Eight benchmarks
  are mapped verbatim (Standards 1, 2, 4, 5). Unlike Oklahoma, Kansas KEPT the Common Core: its ELA is
  the Kansas College and Career Ready Standards (verbatim Common Core, printed under bare RH and WHST
  codes, so the shared file is adopted with Kansas aliases), and its science is the NGSS, adopted
  verbatim in 2013 (one claim, HS-ESS3-1, partial). Math is not taught, and a 2020 revision of the
  social-studies standards is flagged for teachers to confirm current codes. No migration, no seed.
- ✅ **Alabama + Louisiana mapped, both bespoke-heavy** (\`feat/standards-al-la\`); the standards
  finder now covers 28 jurisdictions, and \`/academic-standards?state=AL\` and \`?state=LA\` flip from
  "not mapped yet" to real pages. **Alabama (16 standards, 3 full, 13 partial)** writes its own
  standards and adopts neither Common Core nor NGSS: the mapped codes are the two required grade-12
  courses of the **2010 Alabama Course of Study: Social Studies** (ALSDE), United States Government
  and Economics, transcribed verbatim from ALSDE's own PDF. Standard USG.5 names "the Constitution of
  Alabama of 1901" and the comparison of state and local government, so the \`state-civics-al\`
  flagship gets a 1:1 home: the world-longest constitution and its 2022 recompile, weak home rule, the
  large plural executive, the partisan-elected judiciary, and the 67 counties. **Louisiana (26
  standards, 8 full, 18 partial)** replaced Common Core with its own standards: the mapped codes are
  the **2022 Louisiana Student Standards for Social Studies** High School Civics course, transcribed
  verbatim from the LDOE PDF. Louisiana names its own government in three expectations and the
  \`state-civics-la\` flagship maps 1:1 onto each: C.9.i (the Louisiana State Constitution), C.9.j
  (Civil Law and the Napoleonic Code), and C.11.k (parishes, police juries, and home rule charters),
  alongside the jungle primary, the 1974 constitution, and the seven-officer plural executive. Honest
  gaps published per state: Alabama's ELA (2021), math (2019), and science (2015, NOT NGSS) and
  Louisiana's ELA, math, and science (2017, NGSS-based but Louisiana's own) are deferred rather than
  blind-aliased, because the rule is compare-before-aliasing and those documents were not fetched this
  pass. \`NEXT_UP\` advances to **Iowa and Mississippi**. No migration, no seed.
- ✅ **Kentucky + Oregon mapped** (\`feat/standards-ky-or\`); \`/academic-standards?state=KY\` and
  \`?state=OR\` flip from "not mapped yet" to real pages. **Kentucky (14 standards, 7 full, 7
  partial):** the **Kentucky Academic Standards (KAS) for Social Studies (2019)**, Kentucky's own
  inquiry and C3-based framework, transcribed verbatim from KDE's document. Its High School Civics
  strand carries a dedicated **Kentucky Government** cluster (HS.C.KGO.1-3) naming Kentucky's own
  Constitution of 1891 and government, so the \`state-civics-ky\` flagship's structure lessons (the
  large plural executive, the simple-majority-override veto, the nonpartisan elected judiciary, no
  citizen initiative, 120 counties) have a genuine home. Kentucky was an NGSS lead state and adopted
  the NGSS verbatim, so one science claim (HS-ESS3-1, partial) comes through the shared NGSS mapping;
  Kentucky's own 2019 reading and writing standards replaced its Common Core adoption and are
  deferred rather than blind-aliased. **Oregon (16 standards, 6 full, 10 partial):** the **2024
  Oregon Social Science Standards** (State Board Adopted June 7, 2024, the current revision of the
  2018 and 2021 ethnic-studies-integrated standards), transcribed verbatim. Its High School Civics
  indicators HS.C.PI.3 and HS.C.IR.8 name the government of the United States and Oregon, so the
  \`state-civics-or\` flagship's Oregon lessons (the Oregon System, vote-by-mail with automatic
  registration, no Lieutenant Governor, the 30 and 60 day Legislature, nonpartisan judges, and
  land-use planning) have a real home. Oregon adopted the Common Core for ELA in 2010 (kept through
  its June 2019 literacy revision, four strands verbatim and 11-12.RH.6 carrying Oregon's asterisk
  revision to "differing perspectives") and the NGSS for science as a lead state (one aliased claim,
  HS.ESS3.1, partial). No migration, no seed.
- ✅ **Oklahoma + Utah mapped** (\`feat/standards-ok-ut\`); the standards finder now covers **28
  jurisdictions**, and \`/academic-standards?state=OK\` and \`?state=UT\` flip from "not mapped yet" to
  real pages. **Oklahoma (bespoke-heavy, 36 standards across 5 frameworks, 12 full):** the **Oklahoma
  Academic Standards for Social Studies (adopted 2019)**, transcribed verbatim from OSDE's own PDF.
  The grade-12 **United States Government (USG)** course anchors the \`state-civics-ok\` flagship and
  reaches Oklahoma's OWN government: USG.3.3 names the national, state, tribal, and local
  relationships and USG.3.4 names tribal sovereignty and the Major Crimes Act (the constitutional
  question in McGirt v. Oklahoma), so the flagship's two-high-courts, plural-executive, initiative,
  and tribal lessons get a real home. The World History, U.S. History, Economics, and World Human
  Geography courses map the Commodity Map plus the labor and Great Migration catalog. Oklahoma
  withdrew from the Common Core in 2014, so its ELA, its math, and its 2020 science (NGSS-influenced,
  not verbatim) are Oklahoma's own and are deferred fetch-or-don't-cite rather than blind-aliased.
  **Utah (mixed inherit and bespoke, 17 standards across 3 frameworks, 5 full):** the **United States
  Government and Citizenship** course (Utah Core Standards for Social Studies, revised September
  2016), transcribed from USBE's standards via the Utah Education Network and cross-checked against
  the subset-font-encoded canonical PDF. U.S. GOV Standard 3.3 (how people organize to participate)
  is a genuine home for Utah's distinctive dual-path (caucus-convention or signature) nomination
  system, and the flagship also teaches the 45-day citizen Legislature, the plural executive, merit
  selection with a Judicial Performance Evaluation Commission, and all-mail elections. Utah adopted
  the Common Core for ELA, and its disciplinary-literacy strands (RH.11-12.6/8/9 and WHST.11-12.7/8)
  are verbatim, mapped as OWN frameworks; but its 2023 ELA revision reworded RI.11-12.6, so the
  shared Common Core file is not adopted wholesale, and Utah's SEEd science is not verbatim NGSS and
  is deferred. **NEXT_UP advances to Iowa and Mississippi.**
- ✅ **Maryland + Colorado mapped** (\`feat/standards-md-co\`); the standards finder now covers 22
  jurisdictions, and \`/academic-standards?state=MD\` and \`?state=CO\` flip from "not mapped yet" to
  real pages. **Maryland (bespoke civics, inherited ELA and science):** the **High School American
  Government Framework** (MSDE, revised June 2025), transcribed verbatim from MSDE's own PDF via a
  browser-user-agent fetch (the site returns 403 to a plain fetch). GOV.2.1.a names the **Maryland
  General Assembly**, and the structure indicators name "Federal and Maryland State Government," so
  the \`state-civics-md\` flagship's own-government lessons get a real home: the nation-strongest
  executive budget power, the compact plural executive, the 2022 Supreme Court of Maryland renaming,
  the petition-to-referendum-with-no-initiative, and the independent City of Baltimore. ELA adopts
  the **Common Core** (Maryland College and Career Ready Standards) with codes aliased to Maryland's
  printed bare form, verified word-for-word against MSDE's June 2023 Disciplinary Literacy Framework;
  science adopts **NGSS** verbatim (Maryland was an NGSS lead state); math is unclaimed.
  **Colorado (bespoke, concept-based civics):** the **2020 Colorado Academic Standards**, Social
  Studies Standard 4 (Civics), transcribed verbatim from CDE's P-12 booklet. Colorado's civics
  standard names "American government," not Colorado's own institutions, so the \`state-civics-co\`
  flagship's Colorado-specific lessons (TABOR, the initiative/referendum/recall, the GAVEL amendment,
  merit-selection judges, all-mail elections, the Denver/Broomfield city-counties) map as genuine
  instances of the generic outcomes. Colorado writes its OWN ELA (Reading, Writing, and
  Communicating) and its OWN science (NGSS-influenced, not adopted verbatim), so both are deferred
  rather than blind-aliased. Honest gaps published per state: Maryland's budget power and Colorado's
  TABOR have no state code of their own (each claimed through the nearest structure outcome and
  published in its \`notClaimed\`); Maryland's US and World History and Colorado's History, Geography,
  and Economics standards are deferred (fetch-and-verify-or-don't-cite). **\`NEXT_UP\` advanced past
  MD/CO to AL/LA.** No migration, no seed.
- ✅ **Minnesota and Wisconsin mapped, both fully bespoke** (\`feat/standards-mn-wi\`).
  \`/academic-standards?state=MN\` and \`?state=WI\` flip from "not mapped yet" to real pages.
  **Minnesota (16 standards, 10 full, 6 partial)** maps the **2021 Minnesota Academic Standards in
  Social Studies**, Citizenship and Government strand, high school, transcribed verbatim from MDE's
  own learning-progression PDF: 9.1.4.7 (the powers and operations of Minnesota's own government)
  and 9.1.4.8 (local government in Minnesota) host the \`state-civics-mn\` flagship, with the general
  civics ladder on 9.1.4.1 through 9.1.4.5 and the media/source-literacy method on 9.1.1.3.
  Minnesota is the notable framework case: it did NOT adopt the Common Core for math (it kept its
  own), and its once-Common-Core ELA has since been replaced by Minnesota's own 2020 ELA standards,
  so ELA is deferred rather than aliased. **Wisconsin (13 standards, 5 full, 8 partial)** maps the
  **2018 Wisconsin Standards for Social Studies** Political Science, Inquiry, and History strands
  (verbatim from DPI): SS.PS3.c.h (the structure and functions of Wisconsin's own government) hosts
  the \`state-civics-wi\` flagship (the Wisconsin Idea, the "Frankenstein" partial veto, nonpartisan
  spring court elections, the strong recall, and no citizen initiative), and the source-literacy
  method maps to the Inquiry and History source-analysis indicators. Wisconsin's science (2017,
  NGSS-based but its own reorganization) and its own ELA are published as honest deferred gaps, not
  aliased. \`NEXT_UP\` advances to **AL/LA**.
- ✅ **Missouri mapped, fully bespoke** (\`feat/standards-mo-md\`). \`/academic-standards?state=MO\`
  flips from "not mapped yet" to a real page. Missouri withdrew from the Common Core, so its ELA and
  math are Missouri's own and its science is Missouri's own (not NGSS); the mapped codes are all
  **High School Government** Grade Level Expectations from the **Missouri Learning Standards for
  Social Studies** (2016), transcribed verbatim from DESE's machine-readable export and cross-checked
  against the 6-12 GLE PDF. **13 standards (11 full, 2 partial)** onto the \`state-civics-mo\` flagship
  (the Missouri Plan for judges, the plural executive, initiative and referendum, the independent
  City of St. Louis) plus the civics ladder; ELA and science are published as honest deferred gaps.
  **Maryland was deferred** (the pass ended before MD) and re-queued at the front of \`NEXT_UP\`. No
  migration, no seed.
- ✅ **Connecticut + South Carolina mapped** (\`feat/standards-ct-sc\`). \`/academic-standards?state=CT\`
  and \`?state=SC\` flip from "not mapped yet" to real pages. **Connecticut is inherit-heavy**: it kept
  the Common Core (as the CT Core Standards, 2010) for ELA and adopted the NGSS (2015) for science, so
  both shared frameworks are adopted verbatim, and its one bespoke frame is the 2015 Social Studies
  Frameworks High School Civics and Government course (CIV 9-12, transcribed verbatim from the CT SDE
  PDF). **14 standards (5 full, 9 partial)** onto the \`state-civics-ct\` flagship (abolished counties,
  the town as the local workhorse, legislative appointment of judges, no citizen initiative) plus the
  Common Core ELA and NGSS strands. **South Carolina is bespoke-heavy**: it withdrew from the Common
  Core (2015), so its ELA and math are its own and its science is its own (2021, not NGSS); the mapped
  codes are the grade-12 **United States Government** indicators (USG.1.ER to USG.4.IP) from the **SC
  Social Studies College- and Career-Ready Standards** (2019), transcribed verbatim from the SC DOE PDF.
  **11 standards (4 full, 7 partial)** onto the \`state-civics-sc\` flagship (the legislative state, the
  Legislature electing judges, the large plural executive, Home Rule counties) plus the civics ladder,
  with ELA and science published as honest deferred gaps. \`NEXT_UP\` advances to Alabama and Louisiana.
  No migration, no seed.
- ✅ **Illinois + Michigan mapped, states #10 and #11, both heavy inheriters** (\`feat/standards-il-mi\`),
  \`/academic-standards?state=IL\` and \`?state=MI\` flip from "not mapped yet" to real pages. Both
  states adopted the shared multi-state frameworks, so we **INHERIT** rather than re-map: Illinois
  adopted the Common Core for ELA (June 24, 2010) and the NGSS for science (Jan 2014, an NGSS lead
  state), both **verbatim, no aliases**; Michigan adopted the NGSS as the Michigan Science
  Standards (Nov 10, 2015, **verbatim**) and the Common Core for ELA (2010). **Michigan is the
  ALIAS case**: its ELA document reproduces the CCSS wording word-for-word but prints the strands
  under the **bare codes** (\`RH.11-12.6\`, \`WHST.11-12.7\`) with no \`CCSS.ELA-Literacy\` namespace,
  so each shared code is aliased to Michigan's printed form (compared against Michigan's own doc,
  Wayback 2025-04-30, before aliasing). **Illinois: 32 standards (16 full, 16 partial) across 7
  frameworks**, the bespoke work is the 2017 **Illinois Social Science Standards** (isbe.net),
  which are disciplinary CONCEPTS not course benchmarks, so all five strands are mapped: Civics
  (SS.CV), History (SS.H), Economics (SS.EC), Geography (SS.G), and Inquiry Skills (SS.IS);
  \`state-civics-il\` is the 1:1 flagship (the 1970 Constitution, the plural executive with BOTH a
  Comptroller and a Treasurer, the uniquely narrow Legislative-Article initiative and 1980 Cutback
  Amendment, strong home rule). **Michigan: 22 standards (17 full, 5 partial) across 3 frameworks**,
  the bespoke work is the 2019 **Michigan Social Studies Standards** High School Civics (C
  strand), whose C3.2 cluster gives \`state-civics-mi\` a genuine home (C3.2.3 state/local structure,
  C3.2.6 initiative/referendum/recall, the Independent Citizens Redistricting Commission is the
  standard's own "case study"). Honesty published on the pages: Illinois's concept standards name
  no state's structure (so the flagship maps to abstract institution/participation standards);
  Michigan's era-based World/US History and Economics strands are **deferred** (their multi-column
  PDF layout risks non-verbatim transcription, verbatim-or-nothing), and tribal governments are
  not taught (C3.2.3 partial, C3.2.4 not claimed). \`NEXT_UP\` advances to **NC/VA**.
- ✅ **Cross-state standards explorer + route rename** (\`feat/standards-matrix\`). The per-state
  finder moved from \`/standards\` to **\`/academic-standards\`** (a 308 redirect keeps old links and
  shares working), and a companion **\`/academic-standards/matrix\`** now flattens **every
  (state x standard x course)** alignment this tenant can back into one browsable table. It answers
  the question the per-state page cannot: *across ALL mapped states, which course meets the most
  standards, and where?* One **fuzzy search** box (a compact, dependency-free subsequence+substring
  matcher, no new library) covers code, standard text, course, state, and subject; multi-select
  **state / subject / coverage** filters plus a **course** dropdown; **sort by any column**; and
  **per-course and per-state rollup counts** ("course X meets N standards across M states"). The
  table **scrolls inside its own container** and **degrades to stacked cards below \`sm\`** (44px
  targets throughout), and reuses the finder's **print + copy-as-plain-text** for filings. Same
  tenant boundary, reused not re-implemented: \`flattenAlignments()\` consumes the output of
  \`scopeAlignments()\`, so a row can only exist for a course THIS tenant publishes; a new
  \`tests/isolation/standards-matrix.test.ts\` proves a course another tenant owns never appears and
  that a multi-course standard splits into rows for only the tenant's courses. A tenant with zero
  mapped-catalog overlap gets an **honest empty state**, not a 404. Both routes are linked from the
  **Teach** menu (instructors / admins). Also stripped the **em/en dashes** from the finder's own
  copy and fixed a real cross-state bleed: a hardcoded "Indiana publishes two editions" example that
  rendered on **every** state's shared framing box is now state-generic (the Indiana specifics still
  live on Indiana's own page, in \`data/in.ts\`). Nothing hardcoded per state, so OH/GA appear the
  moment their data files land. **No migration, no seed.**
- ✅ **Standards alignment** (\`feat/explore-standards\`): a \`/academic-standards\` page, linked from
  \`/explore\`, answering the one question a teacher or a reporting homeschooler asks first: *which
  requirements does this meet, and which lesson meets them?* **41 standards (21 fully covered, 20
  partially) across 9 frameworks in 2 jurisdictions**, each with its **exact code**, the
  standard's **verbatim text**, a link to the
  **publisher's own document**, the **lessons** that cover it, and a \`full\` | \`partial\` flag,
  partials must state what is missing (a unit test enforces it). Indiana: Economics (2026), Geography
  and History of the World, World History and Civilization, U.S. History, ELA 9-10 and 11-12 (all
  2023 IDOE). Washington, D.C. resolves to **three** frameworks, because DC has no homegrown set:
  **Common Core** (ELA, adopted Jul 2010), **NGSS** (science, adopted Dec 2013) and **DC's own K-12
  Social Studies Standards** (Jun 2023), all three confirmed on OSSE's own pages. The page states,
  above the claims, that **we** did the mapping (nobody endorsed it), the **date every standard was
  fetched**, and that standards get revised. Honest omissions are published too: **no mathematics**,
  **almost no science** (one NGSS PE, partial, there is no lab work here and we say so), and no DC
  citation for Prohibition/mass incarceration because DC's standards contain none. Tenant-scoped:
  the table is keyed by course **slug** and \`db/queries/standards.ts\` resolves slugs against
  **this** tenant's published courses, so a Season-1-only school (Learn.WitUS, ElementaryMBA) can
  never surface a Season 2/3 standard, and a tenant hosting none of the curriculum **404s**.
  Printable + one-click copy-as-plain-text for state filings. **No migration.**
- ✅ **State-standards finder + Indiana across the whole catalog**
  (\`feat/standards-finder-indiana\`), \`/academic-standards\` is now the tool the note asked for: a teacher,
  homeschooler, or admin **picks their state** and sees which courses meet which of that state's
  standards, filterable by **subject** and **course** (server-rendered link filters, shareable,
  printable), each standard still carrying its exact code, verbatim text, source link, per-framework
  **retrieved date**, and honest \`full\`|\`partial\` flag. States we haven't mapped render as a real
  "not mapped yet" page (**Arizona and Arkansas flagged next**), never an empty error. **Indiana is
  now mapped across the whole catalog, not just the Commodity Map: 64 standards (31 full, 33
  partial) across 9 frameworks**, U.S. Government 2023 (18 standards; the civics ladder plus
  \`state-civics-in\`, which was written FROM Indiana's materials, the flagship of the 50-state
  civics pattern), U.S. History 2023 (Great Migration, History of Unions, labor-Mexico/Poland),
  World History 2023 (Solidarność → Cold War's end), **Health & Wellness 2023** (dental, Read Your
  Body's Data, WOOP) and **High School PE 2023** (six sports courses, knowledge indicators only,
  and each entry says an online course cannot demonstrate motor performance). Everything fetched
  from IDOE **via the Wayback Machine** (in.gov blocks us; snapshots recorded in \`data/in.ts\`), and
  the 2026-vs-2023 **two-editions problem is still flagged on the page**, the 2026 U.S. Government
  edition currently exists only as a Google Drive link, so we cite the durable 2023 PDF and say so.
  Rejections are published per state under "What we don't claim" (e.g. USG.3.9 Benjamin Harrison,
  USG.1.6's named principles, deindustrialization for the unions course; AI/languages/study-skills
  deferred until their Indiana frameworks are fetched). **The data model is now the concept-hub**
  that makes states 3-51 cheap: \`src/lib/standards/claims.ts\` holds ~100 framework-agnostic
  **course claims** (the catalog analyzed once, with lesson evidence); each state file
  (\`data/in.ts\`, \`data/dc.ts\`) maps ITS codes → claim ids; **NGSS and Common Core are mapped once**
  in \`shared/\` and *adopted* by states (verbatim or with local code aliases, DC demonstrates it);
  and \`pnpm gen:standards\` auto-discovers state files into a committed generated index, so adding
  Arizona is one new data file + regenerate, **zero hand-edited code change**. 18 isolation tests
  incl. claims-fully-wired and filter-never-readmits proofs. **No migration, no seed.**

- ✅ **North Carolina + Virginia mapped, both fully bespoke** (\`feat/standards-nc-va\`),
  \`/academic-standards?state=NC\` and \`?state=VA\` flip from "not mapped yet" to real pages: two new
  data files + \`pnpm gen:standards\`, zero code change. **North Carolina: 31 standards (7 full, 24
  partial)**, the NC Standard Course of Study is North Carolina's OWN framework (not Common Core, not
  NGSS). The one framework is the **graduation-required "Founding Principles of the United States of
  America and North Carolina: Civic Literacy"** course (NCDPI 4318, approved Feb 4 2021; CL.* codes
  across Behavioral Sciences, Civics & Government, Economics, Geography, History, and a content-neutral
  Inquiry strand). CL.C&G.4.1/4.3 name "the United States **and North Carolina**" judicial systems and
  constitutions, and CL.C&G.2.2/2.3/3.7 reach federalism, local government, and elections, so the
  \`state-civics-nc\` flagship has a genuine home (mapped partial). **Virginia: 38 standards (15 full, 23
  partial)**, the Virginia SOL are famously Virginia's OWN (never Common Core / never NGSS). The one
  framework is **"Virginia and United States Government" (2023 SOL, Board-approved 4/20/2023; Skills +
  GOVT.1-GOVT.14)**; **GOVT.10** ("the state and local governments as described in the Constitution of
  Virginia") is where a state SOL names Virginia's structure squarely, so \`state-civics-va\` maps
  **FULL** there (the one-consecutive-term governor, legislature-elected judges, 95 counties + 38
  independent cities). Both DOEs block tooling (dpi.nc.gov/files.nc.gov 403; VDOE portal refused), so
  each was transcribed from a **byte-faithful mirror of the DOE's own titled PDF** (App State for NC;
  the Board-approved 4/20/23 doc for VA), \`sourceUrl\` set to the canonical DOE page. Honest gaps
  published per state: NC's Civic Literacy standards have **no lawmaking-process objective**, so the
  flagship's signature bill-becomes-law lesson (veto only since 1997, 3/5 override) has no code to cite;
  VA's GOVT.3g ("the amendment process") is a real match but under the isolation suite's ~40-char floor,
  so VA's amendment path is cited via GOVT.10b/1c; **both states' ELA and Science standards were not
  retrievable from an acceptable source this pass** (fetch-or-don't-cite). **NEXT_UP advanced OH/GA →
  WA/NJ** (⚠️ merge-coordinates with the other in-flight standards branches, which also edit that line).
  **No migration, no seed.**
- ✅ **Arizona + Arkansas mapped, states #3 and #4, proving the concept-hub price**
  (\`feat/standards-az-ar\`), \`/academic-standards?state=AZ\` and \`?state=AR\` now render real pages: two new
  data files + \`pnpm gen:standards\`, zero code change, exactly as the model promised. **Arizona: 46
  standards (22 full, 24 partial) across 6 ADE frameworks**, the 2018 History & Social Science
  anchor standards (\`state-civics-az\` is the 1:1 civics flagship; HS.G1.1 is near-verbatim what the
  Commodity Map is for), Arizona's own 2016 ELA (not Common Core), the 2018 Science Standards
  (**verified NOT NGSS**, NRC-Framework-based, so the shared NGSS file correctly does not apply),
  Health (Spring 2010 Strand/Concept/PO), and PE (May 2015). All five documents fetched via the
  **Wayback Machine** (azed.gov 403s us; snapshots recorded in \`data/az.ts\`). **Arkansas: 59
  standards (28 full, 31 partial) across 11 DESE frameworks**, the December 2022 course-based
  social studies revision (Civics, U.S. Government, Economics, World Geography, World History,
  U.S. History Since 1929, **African-American History**, the AR course that actually names the
  Great Migration), the 2023 K-12 ELA, the 2016 Earth Science (NGSS-derived, Arkansas's own codes
  and clarification statements), and the PFL/Recreational Sports PE course frameworks, all fetched
  from dese.ade.arkansas.gov directly. Honesty highlights published on the pages: Arkansas's 2022
  civics standards are **overwhelmingly federal**, so the Arkansas flagship's structure lessons
  (1874 constitution, seven elected executives, elected Supreme Court) have **no code to cite** and
  say so; Arizona's HS.C2.5 (AZ-vs-US rights comparison) is rejected despite being the flagship's
  home framework; U.S. History Since 1929 starts too late for the Gilded Age labor units. **No
  migration, no seed.**
- ✅ **Ohio + Georgia mapped, states #10 and #11** (\`feat/standards-oh-ga\`, task 130),
  \`/standards?state=OH\` and \`?state=GA\` flip from "not mapped yet" to real pages: two new data
  files + \`pnpm gen:standards\`, zero code change. **Ohio: 50 standards (25 full, 25 partial) across
  7 frameworks**, all six of Ohio's Adopted-2018 high-school social-studies courses as their own
  frameworks (American Government, the \`state-civics-oh\` flagship's 1:1 home, because Ohio's
  Content Statements 16/17 NAME Ohio's own government, unlike AR/CA; American History; Modern World
  History; Economics & Financial Literacy, **CS 4 is the economic-systems standard AZ/CA lacked**;
  Contemporary World Issues, CS 3 is the media-literacy home; World Geography, the Commodity Map),
  plus Ohio's own Adopted-2017 ELA (RI.9-10/11-12, bespoke, NOT Common Core). **Ohio science
  EXCLUDED and documented**: Ohio publishes its HS science courses as bare topic outlines
  ("ENV.GP.3: Climate change"), not citable content statements, so the climate/resource content maps
  to Ohio social studies instead. **Georgia: 40 standards (13 full, 27 partial) across 6 frameworks**,
  the current GSE social studies (Approved 2016, **Updated Nov 2, 2023**): American
  Government/Civics SSCG (the \`state-civics-ga\` flagship maps to **SSCG17**, "state and local
  government described in the Georgia Constitution"), World History SSWH (names the **Opium Wars**
  SSWH16c and **Haiti** SSWH14b), U.S. History SSUSH (Great Migration + Debs named in SSUSH15b),
  World Geography SSWG (SSWG5e names "plantation farming in Africa and Central/South America"),
  and Economics (SSEIN1 trade / SSEF3 systems), plus Georgia's **NEW K-12 ELA Standards (Approved
  May 2023, in force SY2025-26**, which retired the Common Core-derived GSE ELA), mapped bespoke.
  **Georgia science deferred** (GA's own GSE Science, verified NOT NGSS, not fetched this pass, like
  TX/FL). education.ohio.gov and gadoe.org/georgiastandards.org all refuse our tooling (DNS/redirect)
  and web.archive.org was down, so every document was transcribed from **faithful district mirrors**
  of the states' own PDFs (provenance recorded in \`data/oh.ts\`/\`data/ga.ts\`); **every cited
  standard is genuine verbatim text**. **NEXT_UP advanced OH/GA → MI/IL** (⚠️ one-line conflict risk
  vs the parallel \`feat/standards-matrix\` branch, which may also edit that line). **No migration,
  no seed.**
- ✅ **Massachusetts + Tennessee mapped, states #10 and #11, both fully bespoke** (\`feat/standards-ma-tn\`),
  \`/academic-standards?state=MA\` and \`?state=TN\` flip from "not mapped yet" to real pages: two new
  data files + \`pnpm gen:standards\`, zero code change. **Massachusetts: 35 standards (18 full, 17
  partial) across 7 frameworks** from the **2018 History and Social Science Framework**, Massachusetts
  writes its own social studies and revised Common Core into its **2017 ELA & Literacy Framework**
  (verified: the grades 11-12 Reading literacy standards RCA-H.6/.8/.9 are word-for-word CCSS but MA
  relabels the codes and revised the writing standards, so mapped as MA's own). The \`state-civics-ma\`
  flagship's fullest home is real: the **grade 8 Civics** course "United States and Massachusetts
  Government and Civic Life" (Topic 6 names the General Court, the Supreme Judicial Court, open town
  meeting, and the Massachusetts Constitution) plus the **US Government & Politics elective** (Topic 2).
  Also Economics, US History I & II, World History II (the Opium-trade imperialism standard), and the
  grades 11-12 literacy standards. **Tennessee: 34 standards (18 full, 16 partial) across 4 frameworks**
  from the **2019 Tennessee Academic Standards for Social Studies**, Tennessee withdrew from Common
  Core and writes its own K-12 standards. The \`state-civics-tn\` flagship maps to the **US Government and
  Civics** course's dedicated **"Tennessee State and Local Government" strand (GC.28-GC.30)**, plus
  Economics, World History (the Opium Wars), and US History (labor movement, the Great Migration,
  Prohibition, the Harlem Renaissance). doe.mass.edu (403) and tn.gov both block tooling, so both
  documents were transcribed from **Wayback byte-faithful mirrors** of the DOEs' own titled PDFs
  (mirror URLs in \`data/ma.ts\` / \`data/tn.ts\`; \`sourceUrl\` is the canonical DOE link); TN's
  two-column bulleted standards were de-interleaved deterministically. Honest gaps published per state:
  neither state's own science standards were fetched (fetch-or-don't-cite); TN's ELA/math are its own
  (not Common Core) and deferred; and the flagships' most distinctive facts with no state code, MA's
  Governor's Council / indirect initiative / VOTES Act / abolished counties, TN's Attorney-General-by-
  Supreme-Court / weak veto / no-initiative / voting rules, are published loudly in each \`notClaimed\`
  list. **NEXT_UP advanced past MA/TN → MO/MD** (⚠️ merge-coordinates with the other in-flight standards
  branches, which also edit that line). **No migration, no seed.**
- ✅ **Texas + Florida mapped, states #8 and #9, both fully bespoke** (\`feat/standards-tx-fl\`),
  \`/academic-standards?state=TX\` and \`?state=FL\` flip from "not mapped yet" to real pages. **Texas: 56
  standards (31 full, 25 partial) across 8 TEKS frameworks**, Texas writes its own TEKS for every
  subject and has **never** adopted Common Core or NGSS. Confirmed the current social-studies TEKS
  are the **Nov-2022 SB3-aligned "Adopted 2022"** version (effective Aug 1, 2024, each section's
  TexReg source line checked): US Government §113.44 (the \`state-civics-tx\` flagship maps to
  (d)(7)(H)/(d)(9)(A), which name state & local govt), World Geography §113.43 (the Commodity Map's
  strongest home), World History §113.42, US History §113.41, Economics §113.31, English II §110.37,
  Health I §115.38, and PE §116.62/64 (knowledge-side only), all from the **TEA "currently in effect"
  rule PDFs**. **Florida: 42 standards (25 full, 17 partial) across 7 frameworks**, Florida is
  bespoke twice over: **B.E.S.T.** (ELA/math, 2020) and **NGSSS** (🔴 NGSSS ≠ NGSS) for
  science/social studies. Civics & Government SS.912.CG (2023; \`state-civics-fl\` flagship maps to
  CG.3.15/3.10/2.9; CG.2.11 "bias, omission, emotional appeal" is the media-literacy home), World
  History SS.912.W (Opium Wars via W.6.7; the trans-Atlantic slave trade; fall of communism),
  American History SS.912.A (the labor movement A.3.9), **African American History SS.912.AA, the
  politically live 2023-added strand, cited factually and dated** (triangular trade, Great Migration,
  Harlem Renaissance), Geography SS.912.G, Economics SS.912.E, and B.E.S.T. ELA Grade 10 (2020).
  flrules/CPALMS are bot-walled and fldoe.org Akamai-blocks tooling, so both docs were transcribed
  from **Wayback** captures (snapshots recorded in \`data/fl.ts\`); **every benchmark retrieved
  verbatim, none excluded**. Honest gaps published per state: neither state's science standards
  fetched (fetch-or-don't-cite); TX Grade 7 Texas History §113.20 and FL Grade 7 Civics SS.7.CG (the
  flagships' fullest homes) deferred; TX has no citizen-initiative standard and FL no
  direct-democracy benchmark. **NEXT_UP advanced NY/PA → OH/GA** (⚠️ merge-coordinates with
  \`feat/standards-ny-pa\`, which also edits that line). **No migration, no seed.**

- ✅ **New York + Pennsylvania mapped, states #6 and #7** (\`feat/standards-ny-pa\`),
  \`/academic-standards?state=NY\` and \`?state=PA\` now render real pages: two new data files +
  \`pnpm gen:standards\`, zero code change. Every document fetched **directly from the DOEs** (no
  Wayback, nysed.gov and pdesas.org both served us). **New York: 43 standards (16 full, 27 partial)
  across 7 frameworks**, the K-12 Social Studies Framework mapped as five grade-level courses (Global
  History I & II, U.S. History & Government, Participation in Government, Economics), NY's own **Next
  Generation Literacy Standards** (RH/WHST, revised 2017), and **NGSS** (adopted as NYSSLS).
  **Pennsylvania: 29 standards (8 full, 21 partial) across 5 frameworks**, the June 2009 Academic
  Standards for Civics & Government,
  Economics, Geography, and History, plus **PA Core** literacy (8.5/8.6). The **inherit-vs-bespoke
  call was the whole job, made per framework and documented in each file header:** NY ELA is
  **bespoke** (NY renumbered RH.11-12.6→RH6 and revised it, dropped "differing", so aliasing the
  shared Common Core file would misrepresent it); NY science **inherits NGSS** (HS-ESS3-1 verbatim);
  PA ELA is **bespoke** even though PA Core 8.5/8.6 is *verbatim* Common Core (PA kept "differing"),
  because PA renamed every code and the shared file bundles an RI standard PA revised; PA has **no
  NGSS** (STEELS is its own), so PA science is unclaimed and the climate/resource content maps to PA
  Geography instead. Rejections published per state (NY: the Opium Wars and Haitian Revolution, NY's
  framework names neither; PA: science, and the flagship's uncoded structure). PA's civics standards
  **name the Pennsylvania Constitution** (5.1.12.D/E), giving that flagship a better home than CA/NY.
  \`state-civics-ny\`/\`state-civics-pa\` flagship claims added to \`claims.ts\`. Gates green
  (tsc/lint/test/build all 0). **No migration, no seed.** Next up flagged: **Texas, Florida.**
- ✅ **Standards before filters** (\`feat/standards-above-filters\`): on a mapped state page
  (\`/academic-standards?state=XX\`) the alignment itself now sits **above** the filter controls. A
  teacher who picks their state used to scroll past subject chips and a by-course \`<details>\` before
  seeing a single standard; filters are refinement, not content. New order: header (state, intro,
  the four count tiles, print/copy) → the **honesty disclaimer**, still above every claim, because a
  teacher acting on a stale mapping is the harm this page can do → **the standards** → "What we
  don't claim" → **"Narrow this list"** (the filters, with a \`#narrow\` jump link beside the count
  tiles so a reader who wants to narrow does not hunt) → the CTA. The "showing N standards" feedback
  moved **into the header** as an accented **"This list is filtered. Showing N ... out of M mapped
  for <state>"** notice, so anyone arriving on a filtered link (every course page links here as
  \`?state=..&course=..\`) learns in the first screenful that the counts are a narrowed view; it is
  deliberately **not** \`print:hidden\` (a printed filing must say what it left out), only its reset
  link is. Filters stay plain \`searchParams\` links, so every view is still server-rendered,
  shareable, bookmarkable and \`print:hidden\`. Tenant scoping untouched: \`getAlignedCourses\` is
  still the boundary and \`filterGroups\` still only narrows what \`scopeAlignments\` allowed. Scope is
  the per-state view only; the picker and the matrix are unchanged. **No migration, no seed.**

- ✅ **Owner library** (\`feat/admin-library\`, **migration 0048**): an owner-only \`/admin/library\`
  reading room for the private job-prep ebooks (interview prep, the commercial playbook) that live
  as local markdown outside this public repo. \`node scripts/sync-library.mjs <files...>\` upserts
  them into \`library_documents\` (platform-level, deliberately no tenant_id); list + reader render
  through the shared safe \`<Markdown>\` pipeline and both sit behind \`requirePlatformOwner()\`, so
  no school ever sees them. Mirrors witus.online's \`/admin/library\`. **Migration 0048, no seed;**
  content arrives only via the sync script, never git.

## Operator
- 🟡 All branches merged as of 2026-08-17 (none remain open) → \`db:migrate:prod\` →
  \`seed:bvc:real\` / \`seed:map\` / \`seed:owner\` → regen embeddings. Set
  \`PLATFORM_OWNER_EMAIL=<owner email>\`.
- ⚪ Health/vetting work merged: \`pnpm gen:health\` → \`seed:health\` / \`seed:speedway\`.
- ✅ **Authoritative-values rule**: added to ecosystem + repo CLAUDE.md (never assert guessed external
  values; born from the DNS A-record false-negative). Still TODO: commit the ecosystem copy in \`gemini/\`.
- ⚪ Inform CentOS that witus-learn hosts BVC.
- ✅ **Future classes & features** (\`feat/admin-future-work\`, **migration 0036**): an owner-only
  \`/admin/future\` board for everything proposed but not yet built: the **She Did the Work** course
  proposals (9 courses A-I, the build order, the 14 factual errors in the source calendar, the
  rights/permissions table) plus a **research seed per subject** (29, 5 that carry a course alone,
  Sage Steele cut, Mary Bassett deferred to the health vertical), the extra **civics** courses, and
  the **Travel & Living Abroad** track. Each item renders its full markdown and takes a **note** →
  \`future_work_notes\` → read from a terminal with **\`pnpm future:list\`** (no copy-paste; same shape
  as \`reports:list\`). The content is **committed** (\`src/lib/future-work-content/*\`, generated from the
  gitignored \`plans/future-courses/\` notes by \`pnpm gen:future-work\`), so the page renders in
  production, nothing reads \`plans/\` at runtime.
- ✅ **Download a course as an EPUB or a PDF** (\`feat/course-epub-export\`, \`feat/course-export-buttons\`,
  no migration). BAM wanted to read courses on his e-reader (2026-10-27). \`pnpm export:epub <slug>\` and
  \`pnpm export:pdf <slug>\` build a book from \`scripts/data\` with no database; two admin-only buttons on
  \`/teach/[courseId]\` (**Download EPUB**, **Download PDF**, on every course, shown to everyone that page opens
  for: the owner, the course's own instructor and the school's brand_admin since 2026-11-05, when BAM found Two
  Racetracks without them) build the same book from the published lessons in the database through
  \`/api/admin/courses/[id]/epub\` and \`/pdf\`. The PDF is pure JavaScript (\`@react-pdf/renderer\`), no
  browser in the function: title page with the course's existing notices, contents with page numbers from a
  two-pass layout, one lesson per section with running header and footer, a bookmark per lesson, and the
  quiz, check-yourself and recall answers on a page at the end of each lesson, as in the EPUB.
`;
