import { createHash, timingSafeEqual } from "node:crypto";

// Hand-rolled Cloudinary signing for PRIVATE ("authenticated") media (plan 108): the owner's tasting recordings.
// No SDK: three small hashes, each pinned by tests/cloudinary-signing.test.ts to the worked examples in Cloudinary's
// own documentation (read 2026-12-22):
//  - upload and admin calls: https://cloudinary.com/documentation/authentication_signatures
//  - the upload response:    https://cloudinary.com/documentation/response_signatures
//  - a signed delivery URL:  https://cloudinary.com/documentation/delivery_url_signatures
// The secret is always passed in, so this file is pure and never reads the environment.
//
// A signed delivery URL does NOT expire on a standard plan and anyone holding it can play the file (Cloudinary,
// "Control access to media"). Links that expire need the Advanced plan. So the app never prints one in a page: the
// player asks /api/journal/recordings/[id]/media, which checks the owner and then redirects (plan 108, decision 2).

/** Parameters that are never part of the string to sign ("file, cloud_name, resource_type, and api_key"). */
const UNSIGNED_PARAMS = new Set(["file", "cloud_name", "resource_type", "api_key"]);

function sha1Hex(text: string): string {
  return createHash("sha1").update(text).digest("hex");
}

/** The signature for an upload or admin call: every parameter except the four above, sorted by name, joined
 *  `name=value` with `&`, the secret appended with no separator, SHA-1, hex. Empty values are left out. */
export function signParams(params: Record<string, string | number | boolean>, apiSecret: string): string {
  const toSign = Object.keys(params)
    .filter((k) => !UNSIGNED_PARAMS.has(k) && params[k] !== "" && params[k] !== undefined && params[k] !== null)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  return sha1Hex(toSign + apiSecret);
}

/**
 * True when an upload response's `signature` is Cloudinary's: SHA-1 of `public_id=X&version=Y` plus the secret.
 * Proves the file was really uploaded under that name, so a client cannot claim an upload it did not do.
 *
 * The encoding is accepted as hex OR URL-safe base64 because Cloudinary's page contradicts itself (read
 * 2026-12-22): its prose says "SHA-1 hexadecimal result", its Ruby sample base64-encodes the digest, and its printed
 * example matches neither for its own input. A real upload on 2026-12-22 sent hex (`pnpm check:cloudinary-private`
 * prints which one it sees); base64 stays accepted, since both need the secret to forge.
 */
export function verifyUploadResponse(
  response: { publicId: string; version: string | number; signature: string },
  apiSecret: string,
): boolean {
  const digest = createHash("sha1").update(`public_id=${response.publicId}&version=${response.version}${apiSecret}`).digest();
  return [digest.toString("hex"), digest.toString("base64url")].some((expected) => {
    const given = response.signature.length === 40 ? response.signature.toLowerCase() : response.signature;
    return given.length === expected.length && timingSafeEqual(Buffer.from(given), Buffer.from(expected));
  });
}

/** The `s--XXXXXXXX--` component: the first 8 characters of the URL-safe base64 SHA-1 of everything that follows
 *  it in the URL, plus the secret. */
export function deliverySignature(pathAfterSignature: string, apiSecret: string): string {
  const digest = createHash("sha1").update(pathAfterSignature + apiSecret).digest("base64url");
  return `s--${digest.slice(0, 8)}--`;
}

/**
 * A signed delivery URL for an authenticated asset. The version is left out of the URL: Cloudinary's worked example
 * signs a URL without one, and our public ids are unique and never overwritten, so a version adds nothing.
 */
export function signedDeliveryUrl(
  input: {
    cloudName: string;
    resourceType: "image" | "video" | "raw";
    publicId: string;
    format?: string | null;
    transformation?: string;
  },
  apiSecret: string,
): string {
  const source = input.format ? `${input.publicId}.${input.format}` : input.publicId;
  const path = input.transformation ? `${input.transformation}/${source}` : source;
  return `https://res.cloudinary.com/${input.cloudName}/${input.resourceType}/authenticated/${deliverySignature(path, apiSecret)}/${path}`;
}
