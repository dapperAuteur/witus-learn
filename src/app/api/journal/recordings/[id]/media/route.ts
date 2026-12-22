import { NextResponse } from "next/server";
import { errorJson } from "@/lib/api";
import { NOT_CONFIGURED, ownerRecording, partPlaybackUrl } from "@/lib/tasting-recordings-server";

type Params = { params: Promise<{ id: string }> };

// GET /api/journal/recordings/[id]/media?part=N: play one part (plan 108). Checks the owner, then redirects to a
// link signed for that private file. The link itself never appears in a page, a print-out or an export, because on
// the current Cloudinary plan it does not expire. Not cached, and no referrer is passed on.
export async function GET(req: Request, { params }: Params) {
  const { id } = await params;
  const found = await ownerRecording(id);
  if (!found.ok) return found.response;
  const n = Number(new URL(req.url).searchParams.get("part") ?? "1");
  const part = found.recording.parts.find((p) => p.part === n);
  if (!part) return errorJson("Not found", 404);
  const url = partPlaybackUrl(part);
  if (!url) return errorJson(NOT_CONFIGURED, 503);
  const res = NextResponse.redirect(url, 302);
  res.headers.set("Cache-Control", "private, no-store");
  res.headers.set("Referrer-Policy", "no-referrer");
  return res;
}
