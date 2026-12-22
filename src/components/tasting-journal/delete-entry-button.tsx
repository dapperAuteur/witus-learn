"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

/** Delete one journal entry for good, after a confirmation. With recordings (the owner's, plan 108) the
 *  confirmation says their files go too. */
export function DeleteEntryButton({ entryId, recordings = 0 }: { entryId: string; recordings?: number }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const onClick = () => {
    const also = recordings > 0 ? ` Its ${recordings === 1 ? "recording" : `${recordings} recordings`} will be deleted from storage too.` : "";
    if (!window.confirm(`Delete this entry? It cannot be brought back.${also}`)) return;
    startTransition(async () => {
      const res = await fetch(`/api/journal/entries/${entryId}`, { method: "DELETE" });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        setError(res.status === 502 && body?.error ? body.error : "Could not delete. Try again.");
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
