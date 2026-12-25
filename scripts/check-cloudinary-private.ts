// pnpm check:cloudinary-private [--env .env.prod]
//
// Proves, against the real Cloudinary account, everything the owner's tasting recordings rely on (plan 108):
//  1. the API key may upload a file as type "authenticated" through a server-signed upload;
//  2. Cloudinary's response signature verifies (and which encoding it uses, since its docs disagree);
//  3. the URLs a stranger could build without the secret are refused (authenticated and upload paths, with and
//     without a version). Not Cloudinary's own secure_url: for an authenticated file it comes back already signed,
//     which the first run of this check mistook for the plain URL (2026-12-22);
//  4. a signed link plays it;
//  5. a signed destroy removes it, and a second destroy answers "not found".
// It uploads ONE second of silence (16 KB) to witus/journal-recordings/selftest/ and deletes it before it exits,
// even when a step fails. Nothing else is touched. Prints no key, secret or signature.
//
// Reads NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET from .env.local, or from the
// file named after --env. Exit code 0 only when every step passed.

import { readFileSync } from "node:fs";
import { createHash, randomUUID } from "node:crypto";
import { signParams, signedDeliveryUrl, verifyUploadResponse } from "../src/lib/cloudinary-signing";

const envFlag = process.argv.indexOf("--env");
const envFile = envFlag > -1 ? process.argv[envFlag + 1] : ".env.local";
for (const line of readFileSync(envFile, "utf8").split("\n")) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^"(.*)"$/, "$1");
}
const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const key = process.env.CLOUDINARY_API_KEY;
const secret = process.env.CLOUDINARY_API_SECRET;
if (!cloud || !key || !secret) {
  console.error(`${envFile} needs NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET.`);
  process.exit(2);
}

/** One second of 8 kHz mono 16-bit silence as a WAV file. */
function silentWav(): Blob {
  const samples = 8000;
  const buf = Buffer.alloc(44 + samples * 2);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + samples * 2, 4);
  buf.write("WAVEfmt ", 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(1, 22); // mono
  buf.writeUInt32LE(8000, 24);
  buf.writeUInt32LE(16000, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(samples * 2, 40);
  return new Blob([buf], { type: "audio/wav" });
}

const results: { step: string; ok: boolean; detail: string }[] = [];
function record(step: string, ok: boolean, detail: string) {
  results.push({ step, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${step}: ${detail}`);
}

async function call(path: string, params: Record<string, string>, file?: Blob) {
  const form = new FormData();
  if (file) form.append("file", file, "silence.wav");
  for (const [k, v] of Object.entries(params)) form.append(k, v);
  form.append("api_key", key!);
  form.append("signature", signParams(params, secret!));
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/${path}`, { method: "POST", body: form });
  return { status: res.status, body: (await res.json().catch(() => ({}))) as Record<string, unknown> };
}
const now = () => String(Math.floor(Date.now() / 1000));
const destroy = (publicId: string) =>
  call("video/destroy", { public_id: publicId, timestamp: now(), type: "authenticated", invalidate: "true" });

async function main() {
  const publicId = `witus/journal-recordings/selftest/${randomUUID()}`;
  let uploaded = false;
  try {
    const up = await call("video/upload", { public_id: publicId, timestamp: now(), type: "authenticated" }, silentWav());
    const b = up.body as { public_id?: string; version?: number; signature?: string; type?: string; format?: string; secure_url?: string; error?: { message?: string } };
    uploaded = up.status === 200;
    record("1. signed private upload", uploaded && b.type === "authenticated", uploaded ? `type ${b.type}, format ${b.format}` : `HTTP ${up.status}: ${b.error?.message ?? "no message"}`);
    if (!uploaded) throw new Error("stop");

    const sig = String(b.signature);
    const digest = createHash("sha1").update(`public_id=${b.public_id}&version=${b.version}${secret}`).digest();
    const encoding = sig.toLowerCase() === digest.toString("hex") ? "hex" : sig === digest.toString("base64url") ? "base64url" : "neither";
    record(
      "2. response signature verifies",
      verifyUploadResponse({ publicId: String(b.public_id), version: Number(b.version), signature: sig }, secret!),
      `Cloudinary sent ${encoding}`,
    );

    // Cloudinary's own secure_url for an authenticated file may already carry a signature (s--...--), so it is
    // not the plain URL. Test the URLs a stranger could build without the secret instead.
    const returnedIsSigned = /\/s--[A-Za-z0-9_-]{8}--\//.test(String(b.secure_url));
    console.log(`      (the secure_url Cloudinary returned is ${returnedIsSigned ? "already signed" : "unsigned"})`);
    const unsigned = [
      `https://res.cloudinary.com/${cloud}/video/authenticated/v${b.version}/${publicId}.${b.format}`,
      `https://res.cloudinary.com/${cloud}/video/authenticated/${publicId}.${b.format}`,
      `https://res.cloudinary.com/${cloud}/video/upload/v${b.version}/${publicId}.${b.format}`,
      `https://res.cloudinary.com/${cloud}/video/upload/${publicId}.${b.format}`,
    ];
    const statuses = await Promise.all(unsigned.map(async (u) => (await fetch(u)).status));
    record("3. unsigned URLs refused", statuses.every((st) => st !== 200), `HTTP ${statuses.join(", ")} (authenticated with and without version, upload with and without version)`);

    const signed = await fetch(signedDeliveryUrl({ cloudName: cloud!, resourceType: "video", publicId, format: b.format }, secret!));
    record("4. signed link plays", signed.status === 200, `HTTP ${signed.status}, ${signed.headers.get("content-type")}`);
  } catch (e) {
    if (!(e instanceof Error && e.message === "stop")) record("unexpected error", false, e instanceof Error ? e.message : String(e));
  } finally {
    if (uploaded) {
      const first = await destroy(publicId);
      record("5a. signed destroy", first.status === 200 && first.body.result === "ok", `HTTP ${first.status} ${JSON.stringify(first.body)}`);
      const second = await destroy(publicId);
      record("5b. second destroy says gone", second.body.result === "not found", JSON.stringify(second.body));
    }
  }

  const failed = results.filter((r) => !r.ok).length;
  console.log(failed ? `\n${failed} step(s) failed.` : "\nEvery step passed: private recordings will work with this key.");
  process.exit(failed ? 1 : 0);
}

void main();
