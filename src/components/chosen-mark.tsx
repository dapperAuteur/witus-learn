/**
 * The check mark inside a chosen filter chip (see `src/lib/filter-chip.ts`). It is decoration for
 * sighted readers: the state itself is announced by `aria-current` on a link or `aria-pressed` on
 * a button, so the mark is hidden from assistive technology.
 */
export function ChosenMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="size-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8.5l3.2 3.2L13 4.8" />
    </svg>
  );
}
