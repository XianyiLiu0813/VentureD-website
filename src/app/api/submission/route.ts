import { db, signedUploadUrl } from "@/lib/supabase";
import { MIN_ONSITE, TRACKS } from "@/lib/hackathon";
import { getPhase } from "@/lib/settings";
import { onsiteCount } from "@/lib/team";
import { SUBMISSION_COLUMNS, type Submission, coverUrl, loadContext, loadSubmission, missingForSubmit } from "@/lib/submission";
import { pick, text } from "@/lib/validate";
import { badCodeBlocked, recordBadCode, tooMany } from "@/lib/rateLimit";
import { attachmentUploadUrl, deleteAttachment, listAttachments } from "@/lib/attachments";
import { drawPitchNo, pitchInfo } from "@/lib/pitch";

const fail = (error: string, status = 400, extra: Record<string, unknown> = {}) => Response.json({ error, ...extra }, { status });
const withCover = (s: Submission | null) => s && { ...s, cover_url: coverUrl(s.cover_path) };

const LIMITS = { title: 60, tagline: 120, description: 3000, built_with: 200 } as const;
const URL_FIELDS = ["video_url", "demo_url", "repo_url", "deck_url"] as const;

function cleanFields(body: Record<string, unknown>, teamId: string) {
  const out: Record<string, string | null> = {};
  for (const [k, max] of Object.entries(LIMITS)) out[k] = text(body[k], max) || null;
  out.track = pick(body.track, TRACKS);
  for (const k of URL_FIELDS) {
    const v = text(body[k], 300);
    if (v && !/^https?:\/\/\S+$/i.test(v)) return { error: k };
    out[k] = v || null;
  }
  const cover = text(body.cover_path, 120);
  const deck = text(body.deck_path, 120);
  if (cover && !new RegExp(`^covers/${teamId}/\\d+\\.(webp|jpg|png)$`).test(cover)) return { error: "cover_path" };
  if (deck && !new RegExp(`^decks/${teamId}/\\d+\\.pdf$`).test(deck)) return { error: "deck_path" };
  out.cover_path = cover || null;
  out.deck_path = deck || null;
  return { fields: out };
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) return fail("INVALID");
  const [ctx, phase, blocked] = await Promise.all([loadContext(body.code), getPhase(), badCodeBlocked(req)]);
  if (blocked) return tooMany();
  if (!ctx) {
    await recordBadCode(req);
    return fail("INVALID_CODE", 404);
  }
  if (!ctx.team) return fail("NOT_IN_TEAM", 409);
  const { me, team } = ctx;

  if (body.action === "get") {
    const submission = ctx.submission;
    // A failed draw (rare) is retried here so a submitted team always ends up with a number.
    if (submission?.status === "submitted" && !submission.pitch_no) submission.pitch_no = await drawPitchNo(team.id);
    const pitch = submission?.pitch_no ? await pitchInfo(submission.track, submission.pitch_no) : null;
    const files = await listAttachments(team.id).catch(() => []);
    return Response.json({
      files,
      me: { name: me.name, code: me.code },
      team: { name: team.name, members: team.members, onsite: onsiteCount(team.members), minOnsite: MIN_ONSITE },
      submission: withCover(submission),
      pitch,
      phase,
      serverTime: new Date().toISOString(),
    });
  }

  if (!phase.open) return fail("NOT_OPEN", 403);
  if (phase.closed) return fail("CLOSED", 403, { deadline: phase.deadline });

  if (body.action === "deck_upload_url") {
    const path = `decks/${team.id}/${Date.now()}.pdf`;
    return Response.json({ uploadUrl: await signedUploadUrl(`submissions/${path}`), path });
  }

  if (body.action === "file_upload_url") {
    const r = await attachmentUploadUrl(team.id, body.name, body.size);
    if ("error" in r) return fail(r.error!, 400, "maxMB" in r ? { maxMB: r.maxMB } : {});
    return Response.json(r);
  }

  if (body.action === "file_delete") {
    if (!(await deleteAttachment(team.id, body.path))) return fail("INVALID");
    return Response.json({ files: await listAttachments(team.id) });
  }

  if (body.action !== "save") return fail("INVALID");

  const cleaned = cleanFields(body, team.id);
  if ("error" in cleaned) return fail("INVALID_FIELD", 400, { field: cleaned.error });
  const fields = cleaned.fields!;

  const existing = ctx.submission;
  if ((existing?.updated_at ?? null) !== (body.expectedUpdatedAt ?? null)) {
    return fail("CONFLICT", 409, { submission: withCover(existing) });
  }

  const now = new Date().toISOString();
  const submit = body.submit === true || existing?.status === "submitted";
  if (submit) {
    const fileCount = (await listAttachments(team.id).catch(() => [])).length;
    const missing = missingForSubmit(fields, fileCount);
    if (missing.length) return fail("INCOMPLETE", 400, { missing });
  }
  const row = {
    ...fields,
    status: submit ? "submitted" : "draft",
    submitted_at: submit ? existing?.submitted_at ?? now : null,
    updated_at: now,
    updated_by: me.id,
  };

  // The updated_at filter makes the write conditional: a teammate's save in between turns this into a no-op (conflict).
  const res = existing
    ? await db(`submissions?team_id=eq.${team.id}&updated_at=eq.${encodeURIComponent(existing.updated_at)}&select=${SUBMISSION_COLUMNS}`, {
        method: "PATCH",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify(row),
      })
    : await db(`submissions?select=${SUBMISSION_COLUMNS}`, {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify({ team_id: team.id, ...row }),
      });

  if (!res.ok && res.status !== 409) {
    console.error("submission save failed", res.status, await res.text());
    return fail("SERVER", 500);
  }
  const [saved] = res.ok ? await res.json() : [];
  if (!saved) return fail("CONFLICT", 409, { submission: withCover(await loadSubmission(team.id)) });
  let drew = false;
  if (saved.status === "submitted" && !saved.pitch_no) {
    saved.pitch_no = await drawPitchNo(team.id);
    drew = saved.pitch_no !== null;
  }
  const pitch = saved.pitch_no ? await pitchInfo(saved.track, saved.pitch_no) : null;
  return Response.json({ submission: withCover(saved), drew, pitch });
}
