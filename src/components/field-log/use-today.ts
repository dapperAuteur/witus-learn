import { useSyncExternalStore } from "react";
import { localDate } from "@/lib/field-log-contacts";

/** Today as YYYY-MM-DD in the reader's time zone; null on the server, whose clock is UTC. Rechecked when
 *  the tab comes back into view, so a page left open overnight does not keep yesterday's due dates. */
export function useToday(): string | null {
  return useSyncExternalStore(
    (onChange) => {
      document.addEventListener("visibilitychange", onChange);
      return () => document.removeEventListener("visibilitychange", onChange);
    },
    () => localDate(new Date()),
    () => null,
  );
}
