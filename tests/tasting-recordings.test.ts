import { afterEach, describe, expect, it, vi } from "vitest";
import {
  CreateRecordingSchema,
  isRecordingComplete,
  missingParts,
  recordingPartPublicId,
  RECORDINGS_FOLDER,
  toRecordingView,
  UploadedPartSchema,
  withPart,
} from "@/lib/tasting-recordings";
import { signParams } from "@/lib/cloudinary-signing";

// The owner's tasting recordings (plan 108): the pure rules, and the server's checks on an upload and on a playback
// link, with a throwaway Cloudinary config so no request leaves the machine.

const ENTRY = "11111111-1111-4111-8111-111111111111";
const REC = "22222222-2222-4222-8222-222222222222";
const part = (n: number) => ({ part: n, publicId: recordingPartPublicId(ENTRY, REC, n), format: "webm", bytes: 10, version: 1 });

describe("where a part lives", () => {
  it("is under the private folder, named only by random ids", () => {
    expect(recordingPartPublicId(ENTRY, REC, 2)).toBe(`${RECORDINGS_FOLDER}/${ENTRY}/${REC}-part2`);
    expect(RECORDINGS_FOLDER).toBe("witus/journal-recordings");
  });
});

describe("a take is complete when every part has arrived", () => {
  it("lists the missing parts in order", () => {
    expect(missingParts({ partCount: 3, parts: [part(2)] })).toEqual([1, 3]);
    expect(isRecordingComplete({ partCount: 3, parts: [part(2)] })).toBe(false);
    expect(isRecordingComplete({ partCount: 2, parts: [part(2), part(1)] })).toBe(true);
  });

  it("a retried part replaces the first upload instead of adding a second", () => {
    const parts = withPart(withPart([part(2)], part(1)), { ...part(2), version: 9 });
    expect(parts.map((p) => [p.part, p.version])).toEqual([
      [1, 1],
      [2, 9],
    ]);
  });

  it("the panel's view carries no file name or link", () => {
    const view = toRecordingView({ id: REC, kind: "audio", durationSeconds: 75, createdAt: new Date("2026-12-22T10:00:00Z"), partCount: 2, parts: [part(2), part(1)] });
    expect(view).toEqual({ id: REC, kind: "audio", durationSeconds: 75, createdAt: "2026-12-22T10:00:00.000Z", partCount: 2, parts: [1, 2], complete: true });
    expect(JSON.stringify(view)).not.toContain(RECORDINGS_FOLDER);
  });
});

describe("what the routes accept", () => {
  it("a take is audio or video, in 1 to 100 parts", () => {
    expect(CreateRecordingSchema.safeParse({ kind: "audio", partCount: 1 }).success).toBe(true);
    expect(CreateRecordingSchema.safeParse({ kind: "photo", partCount: 1 }).success).toBe(false);
    expect(CreateRecordingSchema.safeParse({ kind: "video", partCount: 0 }).success).toBe(false);
    expect(CreateRecordingSchema.safeParse({ kind: "video", partCount: 101 }).success).toBe(false);
  });

  it("an uploaded part needs Cloudinary's version, signature and a plain format", () => {
    const ok = { part: 1, publicId: "x", version: 5, signature: "a".repeat(40), format: "webm", bytes: 3, type: "authenticated" };
    expect(UploadedPartSchema.safeParse(ok).success).toBe(true);
    expect(UploadedPartSchema.safeParse({ ...ok, format: "../x" }).success).toBe(false);
    expect(UploadedPartSchema.safeParse({ ...ok, bytes: 200 * 1024 * 1024 }).success).toBe(false);
  });
});

describe("the server's checks", () => {
  afterEach(() => {
    vi.resetModules();
    vi.unstubAllEnvs();
  });

  async function serverWithKeys() {
    vi.stubEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME", "democloud");
    vi.stubEnv("CLOUDINARY_API_KEY", "123456");
    vi.stubEnv("CLOUDINARY_API_SECRET", "test-secret");
    vi.resetModules();
    return import("@/lib/tasting-recordings-server");
  }

  it("signs an upload for exactly the server's name, as a private file", async () => {
    const { signedUploadTarget } = await serverWithKeys();
    const target = signedUploadTarget("witus/journal-recordings/a/b-part1", 1_766_400_000_000)!;
    expect(target.url).toBe("https://api.cloudinary.com/v1_1/democloud/video/upload");
    expect(target.fields).toMatchObject({ public_id: "witus/journal-recordings/a/b-part1", type: "authenticated", timestamp: "1766400000", api_key: "123456" });
    expect(target.fields.signature).toBe(
      signParams({ public_id: "witus/journal-recordings/a/b-part1", timestamp: "1766400000", type: "authenticated" }, "test-secret"),
    );
  });

  it("files a part only with Cloudinary's signature, the right name and the private type", async () => {
    const { uploadedPartProblem } = await serverWithKeys();
    const { createHash } = await import("node:crypto");
    const publicId = recordingPartPublicId(ENTRY, REC, 1);
    const signature = createHash("sha1").update(`public_id=${publicId}&version=77test-secret`).digest("hex");
    const good = { part: 1, publicId, version: 77, signature, format: "webm", bytes: 9, type: "authenticated" };
    const expected = { entryId: ENTRY, recordingId: REC };
    expect(uploadedPartProblem(good, expected)).toBeNull();
    expect(uploadedPartProblem({ ...good, version: 78 }, expected)).toMatch(/signature/);
    expect(uploadedPartProblem({ ...good, part: 2 }, expected)).toMatch(/does not belong/);
    expect(uploadedPartProblem(good, { entryId: ENTRY, recordingId: "33333333-3333-4333-8333-333333333333" })).toMatch(/does not belong/);
    expect(uploadedPartProblem({ ...good, type: "upload" }, expected)).toMatch(/not private/);
  });

  it("plays a part through a signed link to the private copy", async () => {
    const { partPlaybackUrl } = await serverWithKeys();
    const url = partPlaybackUrl(part(1))!;
    expect(url).toMatch(new RegExp(`^https://res\\.cloudinary\\.com/democloud/video/authenticated/s--[A-Za-z0-9_-]{8}--/${RECORDINGS_FOLDER}/${ENTRY}/${REC}-part1\\.webm$`));
  });

  it("does nothing without a key and secret", async () => {
    vi.stubEnv("CLOUDINARY_API_KEY", "");
    vi.stubEnv("CLOUDINARY_API_SECRET", "");
    vi.resetModules();
    const { signedUploadTarget, partPlaybackUrl } = await import("@/lib/tasting-recordings-server");
    expect(signedUploadTarget("x")).toBeNull();
    expect(partPlaybackUrl(part(1))).toBeNull();
  });
});
