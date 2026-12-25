"use client";

import { useCallback, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { PendingRecording } from "@/lib/recording-store";
import { formatSeconds } from "@/lib/recording-media";
import type { RecordingView } from "@/lib/tasting-recordings";
import { TASTING_STORE_GROUP, tastingStoreKey, uploadTastingTake } from "@/lib/tasting-recording-upload";
import { TakeRecorder, type TakeRecorderCopy } from "@/components/take-recorder";

const TASTING_COPY: TakeRecorderCopy = {
  whileRecording: "Saved on this device while you record; uploads privately to this entry when you stop.",
  uploaded: "Uploaded ✓, saved privately to this entry.",
  again: "Record another",
};

// The owner's recordings of one tasting (plan 108). The page renders this only for the platform owner; every route
// behind it checks again. Players point at /api/journal/recordings/[id]/media, which redirects to a signed link, so
// no playable link is ever written into the page.
export function TastingRecordingsPanel({
  entryId,
  recordings,
  ready,
}: {
  entryId: string;
  recordings: RecordingView[];
  /** False when the server has no Cloudinary key and secret: the list still shows, recording does not. */
  ready: boolean;
}) {
  const router = useRouter();
  const uploadTake = useCallback(
    (rec: PendingRecording, onProgress: (percent: number) => void) => uploadTastingTake(entryId, rec, onProgress),
    [entryId],
  );
  const onUploaded = useCallback(() => router.refresh(), [router]);

  return (
    <section
      id="recordings"
      aria-labelledby="recordings-heading"
      className="mt-10 scroll-mt-4 border-t border-neutral-200 pt-6 dark:border-neutral-800"
    >
      <h2 id="recordings-heading" className="text-lg font-semibold">
        Recordings
      </h2>
      <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
        Only you see this section. Recordings are stored as private files and play only here. Deleting one removes the
        file from storage.
      </p>

      {recordings.length ? (
        <ul className="mt-4 space-y-4">
          {recordings.map((r, i) => (
            <RecordingItem key={r.id} recording={r} number={i + 1} onDeleted={onUploaded} />
          ))}
        </ul>
      ) : null}

      <div className="mt-6">
        <h3 className="text-sm font-semibold">Record this tasting</h3>
        {ready ? (
          <>
            <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
              Audio is the smaller file; video runs roughly 15 to 25 MB a minute. Anyone else in the room is on the
              recording too, so ask first.
            </p>
            <TakeRecorder
              storeKey={tastingStoreKey(entryId)}
              storeGroup={TASTING_STORE_GROUP}
              uploadTake={uploadTake}
              downloadName={`tasting-${entryId.slice(0, 8)}`}
              copy={TASTING_COPY}
              onUploaded={onUploaded}
            />
          </>
        ) : (
          <p className="mt-1 text-sm text-amber-700 dark:text-amber-400">
            Recording is not set up on this server yet: it needs a Cloudinary API key and secret that may upload and
            delete.
          </p>
        )}
      </div>
    </section>
  );
}

function RecordingItem({ recording: r, number, onDeleted }: { recording: RecordingView; number: number; onDeleted: () => void }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const label = `${r.kind === "video" ? "Video" : "Audio"} ${number}`;
  const onDelete = () => {
    if (!window.confirm(`Delete ${label.toLowerCase()}? The file is removed from storage and cannot be brought back.`)) return;
    startTransition(async () => {
      const res = await fetch(`/api/journal/recordings/${r.id}`, { method: "DELETE" });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        setError(body?.error ?? "Could not delete. Try again.");
        return;
      }
      onDeleted();
    });
  };

  return (
    <li className="rounded-lg border border-neutral-200 p-3 dark:border-neutral-800">
      <p className="text-sm font-medium">
        {label}
        {r.durationSeconds ? `, ${formatSeconds(r.durationSeconds)}` : ""}
        <span className="font-normal text-neutral-600 dark:text-neutral-400"> · {r.createdAt.slice(0, 10)}</span>
      </p>
      {r.complete ? (
        <>
          {r.parts.map((part) => {
            const src = `/api/journal/recordings/${r.id}/media?part=${part}`;
            const name = r.partCount > 1 ? `${label}, part ${part} of ${r.partCount}` : label;
            return r.kind === "video" ? (
              <video key={part} controls preload="none" playsInline src={src} aria-label={name} className="mt-2 max-h-80 w-full rounded bg-black" />
            ) : (
              <audio key={part} controls preload="none" src={src} aria-label={name} className="mt-2 w-full" />
            );
          })}
          {r.partCount > 1 ? (
            <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">A long take, saved in {r.partCount} parts: play them in order.</p>
          ) : null}
        </>
      ) : (
        <p className="mt-1 text-sm text-amber-700 dark:text-amber-400">
          Upload not finished: {r.parts.length} of {r.partCount} parts. It carries on from the device it was recorded on.
        </p>
      )}
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onDelete}
          disabled={pending}
          className="min-h-11 rounded-md border border-red-300 px-3 text-sm text-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 dark:border-red-900 dark:text-red-300"
        >
          {pending ? "Deleting…" : "Delete recording"}
        </button>
        {error ? (
          <span role="alert" className="text-sm text-red-700 dark:text-red-300">
            {error}
          </span>
        ) : null}
      </div>
    </li>
  );
}
