"use client";

import { useCallback } from "react";
import type { PendingRecording } from "@/lib/recording-store";
import { modeFromMime } from "@/lib/recording-media";
import { buildPublicId, uploadToCloudinary } from "@/lib/cloudinary-upload";
import { CameraPreview, TakeRecorder, type TakeRecorderCopy } from "./take-recorder";

export { CameraPreview };

const LESSON_COPY: TakeRecorderCopy = {
  whileRecording:
    "Saved on this device while you record; uploads to this lesson when you stop. Nothing is published automatically.",
  uploaded: "Uploaded ✓, attached to this lesson.",
  again: "Re-record",
};

// The per-lesson recorder: the shared capture engine (take-recorder.tsx) with the lesson's upload step.
//  upload each part to Cloudinary as public media → attach to the lesson (contentUrl [+ mediaParts]
//  + lessonType=audio|video + mark recorded). Nothing here publishes anything: uploading attaches the
//  file to the (still unpublished-as-it-was) lesson.
export function LessonRecorder({
  courseId,
  lessonId,
  onUploaded,
  courseLabel,
  lessonLabel,
  onPreviewStream,
}: {
  courseId: string;
  lessonId: string;
  onUploaded?: () => void;
  /** Course + lesson names → a readable Cloudinary public_id (else a random id). */
  courseLabel?: string;
  lessonLabel?: string;
  /** When provided, the parent renders the camera self-view (gets the live stream while a video
   *  take records, then null). When absent the recorder renders its own inline preview. */
  onPreviewStream?: (stream: MediaStream | null) => void;
}) {
  // Upload each part in order, then attach the lesson (contentUrl mirrors part 1; mediaParts holds
  // the full ordered list when there's more than one).
  const uploadTake = useCallback(
    async (rec: PendingRecording, onProgress: (percent: number) => void) => {
      const urls: string[] = [];
      const n = rec.parts.length;
      // Readable Cloudinary name (e.g. witus/recordings/faa-part-107/intro[-part2]); falls back
      // to the lessonId when titles aren't provided, and to a random id if even that's empty.
      const humanBase = buildPublicId("witus/recordings", courseLabel, lessonLabel ?? lessonId);
      for (let i = 0; i < n; i++) {
        const name = n > 1 ? `lesson-${lessonId}-part${i + 1}.webm` : `lesson-${lessonId}.webm`;
        const publicId = humanBase ? (n > 1 ? `${humanBase}-part${i + 1}` : humanBase) : undefined;
        // Cumulative progress across parts (each part 0..100 → overall 0..100).
        const url = await uploadToCloudinary(
          rec.parts[i],
          name,
          (p) => onProgress(Math.round(((i + p / 100) / n) * 100)),
          publicId,
        );
        urls.push(url);
      }

      // Takes saved before `mode` existed carry no mode field: infer audio/video from the mime.
      const lessonType = rec.mode ?? modeFromMime(rec.mime);
      const patch = await fetch(`/api/courses/${courseId}/lessons/${lessonId}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          contentUrl: urls[0],
          mediaParts: urls.length > 1 ? urls.map((url) => ({ url })) : null,
          lessonType,
          recorded: true,
          durationSeconds: Math.round(rec.durationSeconds) || null,
        }),
      });
      if (!patch.ok) throw new Error("Recorded, but couldn't attach it to the lesson.");
    },
    [courseId, lessonId, courseLabel, lessonLabel],
  );

  return (
    <TakeRecorder
      storeKey={lessonId}
      storeGroup={courseId}
      uploadTake={uploadTake}
      downloadName={buildPublicId(courseLabel, lessonLabel ?? lessonId)?.replace(/\//g, "-") || `lesson-${lessonId}`}
      copy={LESSON_COPY}
      onUploaded={onUploaded}
      onPreviewStream={onPreviewStream}
    />
  );
}
