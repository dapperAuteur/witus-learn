import { SUPPORT_CHECKED, SUPPORT_GROUPS, type SupportContact, type SupportResource } from "@/lib/support-resources";

// The /support page body (src/app/(tenant)/support/page.tsx). Pure and server-rendered so the tests
// render it directly. Every entry links to its organization's own page, shows the address in text
// (a printed page still says where to go), and gives each phone number a tel: link and each text
// line an sms: link. A text line whose organization asks for a keyword prefills it
// (sms:741741?&body=HOME; React writes the & as &amp; in the attribute, which the browser reads back
// as &). Values and their sources: src/lib/support-resources.ts.

export const SUPPORT_TITLE = "Help and hotlines";

const BUTTON =
  "inline-flex min-h-11 items-center justify-center rounded-md border border-transparent px-4 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-neutral-500";
const BUTTON_STYLE = { backgroundColor: "var(--accent)", color: "var(--accent-fg, #fff)" } as const;

function ContactLink({ contact }: { contact: SupportContact }) {
  return (
    <a href={contact.href} className={BUTTON} style={BUTTON_STYLE}>
      {contact.label}
    </a>
  );
}

function ResourceEntry({ resource }: { resource: SupportResource }) {
  return (
    <li className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
      <h3 className="text-lg font-semibold">
        <a
          href={resource.url}
          className="inline-flex min-h-11 items-center underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          {resource.org}
          {resource.service ? `: ${resource.service}` : ""}
        </a>
      </h3>
      {resource.region ? (
        <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">{resource.region}</p>
      ) : null}
      <p className="mt-1 text-neutral-700 dark:text-neutral-300">{resource.description}</p>
      <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
        Website: <span className="break-all font-mono">{resource.site}</span>
      </p>
      {resource.contacts.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {resource.contacts.map((c) => (
            <ContactLink key={`${c.kind}:${c.href}`} contact={c} />
          ))}
        </div>
      ) : null}
    </li>
  );
}

export function SupportResourcesView({ brand }: { brand: string }) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 text-neutral-900 dark:text-neutral-100">
      <p className="text-sm uppercase tracking-widest text-neutral-600 dark:text-neutral-400">{brand}</p>
      <h1 className="mt-1 text-3xl font-bold">{SUPPORT_TITLE}</h1>
      <p className="mt-3 text-neutral-700 dark:text-neutral-300">
        Help for alcohol and drug use, and for anyone in crisis: who to call or text, where to find treatment, and
        support for family and friends. Each entry links to the organization&apos;s own site.
      </p>

      <div
        role="note"
        className="mt-6 rounded-lg border-2 bg-neutral-50 p-4 dark:bg-neutral-900"
        style={{ borderColor: "var(--accent)" }}
      >
        <p className="font-semibold">If someone is in danger right now, call 911.</p>
        <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">
          This page is information, not medical advice. Services are in the United States unless marked.
        </p>
        <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">
          Checked <time dateTime={SUPPORT_CHECKED}>{SUPPORT_CHECKED}</time>: every number and address here was read
          that day on the organization&apos;s own site or on an official page that lists it. Numbers can change, and each
          organization&apos;s own site is the final word.
        </p>
      </div>

      <nav aria-label="On this page" className="mt-6">
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {SUPPORT_GROUPS.map((g) => (
            <li key={g.id}>
              <a
                href={`#${g.id}`}
                className="inline-flex min-h-11 items-center underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {g.heading}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {SUPPORT_GROUPS.map((g) => (
        <section key={g.id} aria-labelledby={g.id} className="mt-10">
          <h2 id={g.id} className="scroll-mt-20 text-2xl font-bold">
            {g.heading}
          </h2>
          {g.intro ? <p className="mt-1 text-neutral-700 dark:text-neutral-300">{g.intro}</p> : null}
          <ul className="mt-4 space-y-4">
            {g.resources.map((r) => (
              <ResourceEntry key={`${g.id}:${r.id}`} resource={r} />
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
