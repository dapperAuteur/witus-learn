"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

/** Delete one journal entry for good, after a confirmation. */
export function DeleteEntryButton({ entryId }: { entryId: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const onClick = () => {
    if (!window.confirm("Delete this entry? It cannot be brought back.")) return;
    startTransition(async () => {
      const res = await fetch(`/api/journal/entries/${entryId}`, { method: "DELETE" });
      if (!res.ok) {
        setError("Could not delete. Try again.");
        return;
      }
      router.push("/journal");
      router.refresh();
    });
  };
  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={onClick}
        disabled={pending}
        className="min-h-11 rounded-md border border-red-300 px-4 text-sm font-medium text-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 dark:border-red-900 dark:text-red-300"
      >
        {pending ? "Deleting…" : "Delete entry"}
      </button>
      {error ? <span role="alert" className="text-sm text-red-700 dark:text-red-300">{error}</span> : null}
    </span>
  );
}
