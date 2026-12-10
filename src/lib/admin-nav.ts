// Single source of truth for the admin navigation — used by the admin sidebar shell and the
// /admin landing. Owner-only items (cross-school live, roadmap) are filtered for brand admins.
export interface AdminNavItem {
  href: string;
  title: string;
  desc: string;
  /** Emoji marker shown in the sidebar. */
  icon: string;
  ownerOnly?: boolean;
  /** An absolute https link into another WitUS app, rendered as a plain link that opens in a new tab
   *  (the sidebar and the landing grid check this; the active-item match never fires for it). */
  external?: boolean;
}

/**
 * The vetting queue is ONE destination reached from TWO menus — the admin rail (ADMIN_NAV, below)
 * and the site header's "Teach" dropdown + mobile drawer (site-header.tsx). Both read the href and
 * the label from here so the two menus can never drift into reading like two different places.
 *
 * It is not an `/admin/*` page: the queue is `/teach` with its status filter preselected, which is
 * where the bulk "Mark vetted" / "Mark unvetted" buttons already live. Those buttons are platform
 * -owner-only server-side, so both menu entries are owner-gated too (`ownerOnly` here, `owner` in
 * the header) — a brand admin offered the link would land on a queue they cannot act on.
 */
export const VETTING_QUEUE = {
  href: "/teach?status=unvetted",
  label: "Courses to vet",
} as const;

export const ADMIN_NAV: AdminNavItem[] = [
  {
    href: "/admin/overview",
    title: "Operator overview",
    desc: "Open reports, curriculum feedback, recent leads + enrollments, migration status.",
    icon: "📡",
    ownerOnly: true,
  },
  {
    href: VETTING_QUEUE.href,
    title: VETTING_QUEUE.label,
    desc: "Courses awaiting review, showing learners a Coming soon page until you mark them vetted.",
    icon: "🔍",
    ownerOnly: true,
  },
  { href: "/admin/dashboard", title: "Dashboard", desc: "Learners, enrollments, completions + roster.", icon: "📊" },
  { href: "/admin/teachers", title: "Teachers", desc: "Who teaches here; make someone a teacher so they can run classes.", icon: "🧑‍🏫" },
  {
    href: "/admin/users",
    title: "Users",
    desc: "Everyone with a role here: name, username, email, role, joined, last sign-in. Assign a teacher to a course; decide course requests.",
    icon: "👥",
  },
  { href: "/admin/gradebook", title: "School gradebook", desc: "Every learner's enrollments, lessons, quiz average + cohorts. Export CSV.", icon: "🧮" },
  { href: "/admin/settings", title: "Brand settings", desc: "Accent, branding, gamification, AI tutor (course chat), age-gate.", icon: "🎨" },
  { href: "/admin/categories", title: "Categories", desc: "Add, rename, or remove course categories.", icon: "🗂️" },
  { href: "/admin/domains", title: "Domains", desc: "Map a custom domain to your school.", icon: "🌐" },
  { href: "/admin/api-keys", title: "API keys", desc: "Mint/revoke read keys for embedding your courses in another app.", icon: "🔑" },
  { href: "/admin/marketing", title: "Marketing", desc: "Promo codes, course announcements, email drafts, demand + share stats.", icon: "📣" },
  { href: "/admin/leads", title: "Interest & leads", desc: "Who is waiting for which course, track, or bundle. Filter and export.", icon: "🎯" },
  { href: "/admin/reports", title: "Problem reports", desc: "In-app bug/idea reports to triage.", icon: "🐞" },
  { href: "/admin/paths", title: "Learning paths", desc: "Sequence courses into guided paths.", icon: "🧭" },
  {
    href: "/admin/graph",
    title: "Connection graph",
    desc: "What each course is connected to, and which ones connect to nothing. Rebuilt live on every load.",
    icon: "🕸️",
    ownerOnly: true,
  },
  { href: "/admin/live", title: "Live", desc: "Schedule and run live sessions.", icon: "🔴", ownerOnly: true },
  {
    href: "/admin/teacher-age",
    title: "Teacher age rule",
    desc: "Teachers must be adults: the platform-wide switch and per-person exceptions.",
    icon: "🛡️",
    ownerOnly: true,
  },
  { href: "/admin/documentarian", title: "Documentarian", desc: "Course-family build tracker, check off + leave notes.", icon: "🎬", ownerOnly: true },
  { href: "/admin/future", title: "Future classes & features", desc: "Proposed courses + features to review, leave notes Claude reads.", icon: "🔮", ownerOnly: true },
  { href: "/admin/follow-ups", title: "Release follow-ups", desc: "The blog post and the tasks that fall due when a course reaches the catalog or goes live.", icon: "📣", ownerOnly: true },
  { href: "/admin/research", title: "Source checks", desc: "Facts needing a primary source Claude cannot reach; answer one and it fixes the lesson.", icon: "🔎", ownerOnly: true },
  { href: "/admin/downloads", title: "Downloads", desc: "Branded PDFs you can hand to someone outside the platform.", icon: "📄", ownerOnly: true },
  { href: "/admin/ebooks", title: "Ebooks", desc: "Marketing ebooks, private until you approve them; then a free download on their landing page.", icon: "📘", ownerOnly: true },
  { href: "/admin/citations", title: "Citations", desc: "Every source cited by a staged course: does it exist, resolve, and say what the lesson claims?", icon: "📚", ownerOnly: true },
  {
    href: "/admin/quiz-integrity",
    title: "Quiz integrity",
    desc: "Every course's quizzes, worst first: option shuffle, length balance, links back to the lesson, and explanations.",
    icon: "⚖️",
    ownerOnly: true,
  },
  { href: "/admin/cross-links", title: "Cross-course links", desc: "Where one course mentions another: approve the mention as a link before any learner sees it.", icon: "🔗", ownerOnly: true },
  { href: "/admin/media", title: "Media verification", desc: "Preview every uploaded image, video, audio file and document, check its rights, approve or reject it before the course is live.", icon: "🖼️", ownerOnly: true },
  { href: "/admin/tpt-plan", title: "Teachers Pay Teachers plan", desc: "Which packets to post, in what order and at what price, to optimize sales.", icon: "🛒", ownerOnly: true },
  { href: "/admin/pricing", title: "Proposed pricing", desc: "Fair, competitive price recommendations for every course, current vs proposed.", icon: "💵", ownerOnly: true },
  { href: "/admin/bundles", title: "Bundles", desc: "Course bundles sold at one price; publish and price them.", icon: "📦", ownerOnly: true },
  { href: "/admin/school-billing", title: "School billing", desc: "Sell each white-label school at its own price, a subscription or a one-time lifetime payment.", icon: "🏫", ownerOnly: true },
  { href: "/admin/library", title: "Library", desc: "Private ebooks synced from local markdown. Your reading room, invisible to schools.", icon: "📖", ownerOnly: true },
  {
    // BAM, 2026-12-09: "put in stream wit us admin and put link to it in learn for me". The page and its data
    // live in stream-witus (its admin), so this is the nav's one external item; stream.witus.online is that
    // app's canonical base (its src/lib/env.ts).
    href: "https://stream.witus.online/dashboard/admin/library-cards",
    title: "Library cards & media apps",
    desc: "On Stream.WitUS: library cards you can get from a distance, reciprocity programs, and the apps they unlock for movies and music, with your status per card. Opens in a new tab.",
    icon: "🪪",
    ownerOnly: true,
    external: true,
  },
  { href: "/admin/roadmap", title: "Roadmap", desc: "Internal progress tracker.", icon: "🗺️", ownerOnly: true },
  { href: "/admin/rebuild", title: "Course rebuilds", desc: "Every pre-method course rebuilt to rubric v1.7, in your order: stage, what you do, what Claude does, who waits on whom, and your notes.", icon: "🏗️", ownerOnly: true },
  { href: "/admin/commands", title: "Commands", desc: "CLI reference, migrations, seeds, feedback:list…", icon: "⌨️", ownerOnly: true },
  { href: "/admin/source-chat", title: "Course chat", desc: "Course chat config + test (per course): who may use it, agents, grounding.", icon: "💬", ownerOnly: true },
  {
    href: "/admin/source-chat-history",
    title: "Saved course chats",
    desc: "Your saved course-chat conversations across courses: filter, read, delete.",
    icon: "🧾",
    ownerOnly: true,
  },
  {
    href: "/admin/rag",
    title: "Source chat index",
    desc: "Courses whose course-chat source index is new or out of date: Run one, or Run all.",
    icon: "🧲",
    ownerOnly: true,
  },
];

export function adminNavFor(isOwner: boolean): AdminNavItem[] {
  return ADMIN_NAV.filter((i) => isOwner || !i.ownerOnly);
}
