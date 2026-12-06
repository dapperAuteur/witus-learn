/**
 * Class names for a filter chip: a pill that narrows a list. Used by the catalog's category row
 * (`/courses`) and the teacher catalog's status row (`/teach`).
 *
 * Why this exists. The chosen chip used to differ from the others by font weight alone, and BAM
 * reported that a chosen category "looks like all others after being chosen" (2026-12-05). The
 * chosen chip is now FILLED, and each caller puts a check mark inside it (`<ChosenMark />`), so the
 * state rests on fill, weight and a shape together, never on hue alone.
 *
 * The fill is neutral on purpose, not the tenant accent. An accent is tenant-supplied, so white
 * text on it has no guaranteed contrast, and a white-label school must not ship a chip nobody can
 * read. White on neutral-900 and neutral-900 on neutral-100 are both above 15:1.
 *
 * The focus outline names its color for the same reason: the default outline color is the text
 * color, which on the chosen chip is white, and a white ring on a white page is no ring.
 */

const BASE =
  "inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 pointer-coarse:min-h-11 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 " +
  "dark:focus-visible:outline-neutral-100";

const IDLE =
  "border-neutral-300 hover:border-neutral-500 hover:bg-neutral-100 " +
  "dark:border-neutral-700 dark:hover:border-neutral-400 dark:hover:bg-neutral-800";

const CHOSEN =
  "border-neutral-900 bg-neutral-900 font-semibold text-white " +
  "dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900";

/** The full class list for one chip. `chosen` is the filter the list is showing right now. */
export function filterChipClass(chosen: boolean): string {
  return `${BASE} ${chosen ? CHOSEN : IDLE}`;
}
