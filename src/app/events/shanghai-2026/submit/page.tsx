"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import ParticipantShell, { inputClass } from "@/components/ParticipantShell";
import { ChoiceCard, Field } from "@/components/FormBits";
import { ATTACHMENT_KINDS, MAX_ATTACHMENTS, TRACKS, attachmentKind } from "@/lib/hackathon";
import { useSavedCode } from "@/lib/participantCode";
import PitchDraw from "@/components/PitchDraw";

type Fields = {
  title: string;
  track: string;
  tagline: string;
  description: string;
  built_with: string;
  video_url: string;
  demo_url: string;
  repo_url: string;
  deck_url: string;
  deck_path: string;
  cover_path: string;
};
type ServerSubmission = Partial<Record<keyof Fields, string | null>> & { status: "draft" | "submitted"; pitch_no?: number | null; submitted_at: string | null; updated_at: string; cover_url: string | null };
type PitchInfo = { total: number; trackPosition: number; trackCount: number };
type Attachment = { path: string; name: string; size: number; uploadedAt: string };
type Phase = { open: boolean; closed: boolean; deadline: string; galleryOpen: boolean };
type Loaded = {
  me: { name: string; code: string };
  team: { name: string; members: { name: string; attendance: string | null }[]; onsite: number; minOnsite: number } | null;
  files?: Attachment[];
  submission: ServerSubmission | null;
  pitch?: PitchInfo | null;
  phase: Phase;
  serverTime: string;
};

const EMPTY: Fields = { title: "", track: "", tagline: "", description: "", built_with: "", video_url: "", demo_url: "", repo_url: "", deck_url: "", deck_path: "", cover_path: "" };
const KEYS = Object.keys(EMPTY) as (keyof Fields)[];
const MAX_PDF = 20 * 1024 * 1024;

function fromServer(s: ServerSubmission | null): Fields {
  const f = { ...EMPTY };
  if (s) for (const k of KEYS) f[k] = s[k] ?? "";
  return f;
}

function backupKey(code: string) {
  return `vd-submission-backup-${code}`;
}

async function compressImage(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / bitmap.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const encode = (type: string, q: number) => new Promise<Blob | null>((res) => canvas.toBlob(res, type, q));
  const webp = await encode("image/webp", 0.82);
  if (webp && webp.type === "image/webp") return webp;
  return (await encode("image/jpeg", 0.85))!;
}

function uploadWithProgress(url: string, file: File, onProgress: (p: number) => void, contentType = "application/pdf") {
  return new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", url);
    xhr.setRequestHeader("Content-Type", contentType);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(e.loaded / e.total);
    xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error(String(xhr.status))));
    xhr.onerror = () => reject(new Error("network"));
    xhr.send(file);
  });
}

export default function SubmitPage() {
  const { t } = useLanguage();
  const code = useSavedCode();
  const [data, setData] = useState<Loaded | null>(null);
  const [loadError, setLoadError] = useState("");
  const [form, setForm] = useState<Fields>(EMPTY);
  const [base, setBase] = useState<string | null>(null);
  const [status, setStatus] = useState<"draft" | "submitted" | null>(null);
  const [submittedAt, setSubmittedAt] = useState<string | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState<"" | "save" | "submit" | "cover" | "deck" | "file">("");
  const [deckProgress, setDeckProgress] = useState(0);
  const [message, setMessage] = useState<{ kind: "ok" | "error" | "warn"; text: string } | null>(null);
  const [conflict, setConflict] = useState<ServerSubmission | null>(null);
  const [restored, setRestored] = useState(false);
  const [clockOffset, setClockOffset] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const deckInput = useRef<HTMLInputElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<Attachment[]>([]);
  const [pitchNo, setPitchNo] = useState<number | null>(null);
  const [drawing, setDrawing] = useState(false);
  const [pitch, setPitch] = useState<PitchInfo | null>(null);
  const [fileProgress, setFileProgress] = useState(0);

  const errors: Record<string, string> = {
    INVALID_CODE: t("参赛码无效，请到「我的队伍」重新输入", "Invalid code — re-enter it on My Team"),
    NOT_IN_TEAM: t("你还没有队伍，请先创建或加入队伍（一个人也可以建队）", "You're not in a team yet — create or join one first"),
    NOT_OPEN: t("作品提交还没开放", "Submissions aren't open yet"),
    CLOSED: t("作品提交已截止", "Submissions have closed"),
    INVALID_FIELD: t("有链接格式不对，请以 http:// 或 https:// 开头", "A link is invalid — it must start with http:// or https://"),
    SERVER: t("服务器出错，请稍后再试。你的内容已备份在这台设备上，不会丢失。", "Server error — try again. Your work is backed up on this device."),
    NETWORK: t("网络出错，请检查网络后重试。你的内容已备份在这台设备上，不会丢失。", "Network error — check your connection. Your work is backed up on this device."),
  };

  function apply(s: ServerSubmission | null) {
    setForm(fromServer(s));
    setBase(s?.updated_at ?? null);
    setStatus(s?.status ?? null);
    setSubmittedAt(s?.submitted_at ?? null);
    setCoverPreview(s?.cover_url ?? null);
    setPitchNo(s?.pitch_no ?? null);
    setDirty(false);
  }

  useEffect(() => {
    if (!code) return;
    fetch("/api/submission", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "get", code }) })
      .then(async (r) => ({ ok: r.ok, body: await r.json() }))
      .then(({ ok, body }) => {
        if (!ok) return setLoadError(body.error);
        setData(body);
        setFiles(body.files ?? []);
        setPitch(body.pitch ?? null);
        setClockOffset(new Date(body.serverTime).getTime() - Date.now());
        apply(body.submission);
        // Track entry links (?track=hardware) preselect the track for a new submission.
        const qTrack = new URLSearchParams(window.location.search).get("track");
        if (!body.submission?.track && TRACKS.some((x) => x.value === qTrack)) setForm((f) => ({ ...f, track: qTrack! }));
        try {
          const raw = localStorage.getItem(backupKey(code));
          if (raw) {
            const backup = JSON.parse(raw) as { fields: Fields; base: string | null };
            if (backup.base === (body.submission?.updated_at ?? null) && KEYS.some((k) => backup.fields[k] !== fromServer(body.submission)[k])) {
              setForm(backup.fields);
              setDirty(true);
              setRestored(true);
            }
          }
        } catch {}
      })
      .catch(() => setLoadError("NETWORK"));
  }, [code]);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!code || !dirty) return;
    try { localStorage.setItem(backupKey(code), JSON.stringify({ fields: form, base })); } catch {}
  }, [code, dirty, form, base]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function update(key: keyof Fields, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    setDirty(true);
  }

  const missing = useMemo(() => {
    const m: string[] = [];
    if (!form.title.trim()) m.push(t("项目名称", "Project name"));
    if (!form.track) m.push(t("参赛赛道", "Track"));
    if (!form.tagline.trim()) m.push(t("一句话介绍", "Tagline"));
    if (form.description.trim().length < 30) m.push(t("项目介绍（至少 30 字）", "Description (30+ chars)"));
    if (!form.video_url.trim() && !form.deck_path && !form.deck_url.trim() && files.length === 0) m.push(t("Demo 视频、演示文稿或附件（至少一项）", "Demo video, deck or a file (at least one)"));
    return m;
  }, [form, files, t]);

  async function save(submit: boolean, overrideBase?: string | null) {
    if (!code) return;
    setMessage(null);
    setBusy(submit ? "submit" : "save");
    try {
      const res = await fetch("/api/submission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "save", code, submit, expectedUpdatedAt: overrideBase !== undefined ? overrideBase : base, ...form }),
      });
      const body = await res.json();
      if (res.ok) {
        apply(body.submission);
        setConflict(null);
        setPitch(body.pitch ?? null);
        if (body.drew) setDrawing(true);
        try { localStorage.removeItem(backupKey(code)); } catch {}
        setMessage({ kind: "ok", text: body.submission.status === "submitted"
          ? t("已提交 ✓ 截止前仍可继续修改，记得改完再点一次保存。", "Submitted ✓ You can keep editing until the deadline — save again after changes.")
          : t("草稿已保存", "Draft saved") });
      } else if (body.error === "CONFLICT") {
        setConflict(body.submission ?? null);
      } else if (body.error === "INCOMPLETE") {
        setMessage({ kind: "error", text: t("还差这些才能提交：", "Still needed to submit: ") + missing.join("、") });
      } else {
        setMessage({ kind: "error", text: errors[body.error] ?? errors.SERVER });
        if (body.error === "CLOSED") setData((d) => d && { ...d, phase: { ...d.phase, closed: true } });
      }
    } catch {
      setMessage({ kind: "error", text: errors.NETWORK });
    } finally {
      setBusy("");
    }
  }

  async function uploadCover(file: File) {
    if (!code) return;
    setBusy("cover");
    setMessage(null);
    try {
      const blob = await compressImage(file);
      const body = new FormData();
      body.append("code", code);
      body.append("file", new File([blob], "cover", { type: blob.type }));
      const res = await fetch("/api/submission/cover", { method: "POST", body });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error);
      update("cover_path", d.path);
      setCoverPreview(d.url);
    } catch (e) {
      setMessage({ kind: "error", text: (e as Error).message === "CLOSED" ? errors.CLOSED : t("封面上传失败，请换一张图片或稍后再试", "Cover upload failed — try another image") });
    } finally {
      setBusy("");
    }
  }

  async function uploadDeck(file: File) {
    if (!code) return;
    if (file.type !== "application/pdf") return setMessage({ kind: "error", text: t("只支持 PDF。PPT/Keynote 请先导出为 PDF，或改填链接。", "PDF only — export your slides to PDF, or paste a link instead.") });
    if (file.size > MAX_PDF) return setMessage({ kind: "error", text: t("PDF 超过 20MB。可以压缩后再传，或上传到网盘后填链接。", "PDF is over 20MB — compress it, or paste a cloud link instead.") });
    setBusy("deck");
    setDeckProgress(0);
    setMessage(null);
    try {
      const res = await fetch("/api/submission", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "deck_upload_url", code }) });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error);
      await uploadWithProgress(d.uploadUrl, file, setDeckProgress);
      update("deck_path", d.path);
      setMessage({ kind: "warn", text: t("PDF 已上传，记得点「保存」让队友也能看到。", "PDF uploaded — remember to save so teammates see it.") });
    } catch (e) {
      setMessage({ kind: "error", text: (e as Error).message === "CLOSED" ? errors.CLOSED : t("PDF 上传失败。网络不稳定时，可以先上传到网盘，再把链接填在下面。", "PDF upload failed. On a shaky connection, upload to a cloud drive and paste the link below.") });
    } finally {
      setBusy("");
      if (deckInput.current) deckInput.current.value = "";
    }
  }

  async function uploadFile(file: File) {
    if (!code) return;
    const kind = attachmentKind(file.name);
    if (!kind) return setMessage({ kind: "error", text: t("不支持这种文件。支持：视频 mp4/mov、PDF、PPT、Keynote、Word、Excel、zip/rar/7z 压缩包。", "Unsupported file. Allowed: mp4/mov video, PDF, PPT, Keynote, Word, Excel, zip/rar/7z.") });
    if (file.size > kind.maxMB * 1024 * 1024) return setMessage({ kind: "error", text: t(`${kind.zh}最大 ${kind.maxMB}MB。文件太大的话，请上传到网盘或 B 站后填链接。`, `${kind.en} files are limited to ${kind.maxMB}MB — upload to a cloud drive or Bilibili and paste the link instead.`) });
    if (files.length >= MAX_ATTACHMENTS) return setMessage({ kind: "error", text: t(`每队最多 ${MAX_ATTACHMENTS} 个附件，请先删掉不需要的`, `Up to ${MAX_ATTACHMENTS} files per team — remove one first`) });
    setBusy("file");
    setFileProgress(0);
    setMessage(null);
    try {
      const res = await fetch("/api/submission", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "file_upload_url", code, name: file.name, size: file.size }) });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error);
      await uploadWithProgress(d.uploadUrl, file, setFileProgress, d.contentType);
      setFiles((list) => [...list, { path: d.path, name: file.name, size: file.size, uploadedAt: new Date().toISOString() }]);
      setMessage({ kind: "ok", text: t("附件已上传，队友刷新页面就能看到。", "File uploaded — teammates see it after a refresh.") });
    } catch (e) {
      const err = (e as Error).message;
      setMessage({ kind: "error", text: err === "CLOSED" ? errors.CLOSED : err === "TOO_MANY_FILES" ? t(`每队最多 ${MAX_ATTACHMENTS} 个附件`, `Up to ${MAX_ATTACHMENTS} files per team`) : t("上传失败。网络不稳定时，可以先传到网盘或 B 站，再把链接填在上面。", "Upload failed. On a shaky connection, use a cloud drive or Bilibili and paste the link above.") });
    } finally {
      setBusy("");
      if (fileInput.current) fileInput.current.value = "";
    }
  }

  async function removeFile(path: string) {
    if (!code || !confirm(t("确定删除这个附件吗？", "Delete this file?"))) return;
    const res = await fetch("/api/submission", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "file_delete", code, path }) }).catch(() => null);
    const d = res ? await res.json().catch(() => ({})) : {};
    if (res?.ok) setFiles(d.files);
    else setMessage({ kind: "error", text: d.error === "CLOSED" ? errors.CLOSED : t("删除失败，请稍后再试", "Couldn't delete — try again") });
  }

  const phase = data?.phase;
  const deadlineMs = phase ? new Date(phase.deadline).getTime() : 0;
  const remaining = deadlineMs - (now + clockOffset);
  const locked = !phase || !phase.open || phase.closed || remaining <= 0;
  const deadlineText = phase ? new Date(phase.deadline).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }) : "";

  function remainingText() {
    if (remaining <= 0) return t("已截止", "Closed");
    const s = Math.floor(remaining / 1000);
    const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    if (d > 0) return t(`${d} 天 ${h} 小时`, `${d}d ${h}h`);
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  }

  const card = "rounded-3xl bg-white border border-indigo-50 overflow-hidden shadow-2xl shadow-indigo-200/40";
  const bar = <div className="h-2" style={{ background: "linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899, #f97316)" }} />;

  return (
    <ParticipantShell title={t("提交作品", "Submit Project")} subtitle={t("以队伍为单位提交 · 截止前可反复修改", "One submission per team · Edit any time before the deadline")}>
      {drawing && pitchNo !== null && (() => {
        const tr = TRACKS.find((x) => x.value === form.track);
        return <PitchDraw no={pitchNo} total={pitch?.total ?? pitchNo} trackName={tr ? t(`${tr.zh}赛道`, tr.en) : ""} color={tr?.color ?? "#6366f1"} onClose={() => setDrawing(false)} />;
      })()}
      {!code ? (
        <div className={card}>{bar}<div className="p-8 sm:p-10 text-center">
          <p className="font-black text-xl text-[#0f0e2a] mb-2">{t("先输入你的参赛码", "Enter your participant code first")}</p>
          <p className="text-sm text-gray-500 mb-6">{t("在「我的队伍」页面输入参赛码后，回到这里就能提交作品。", "Enter your code on My Team, then come back here.")}</p>
          <Link href="/events/shanghai-2026/team" className="inline-flex rounded-full px-7 py-3 text-sm font-bold text-white" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>{t("去「我的队伍」", "Go to My Team")} →</Link>
        </div></div>
      ) : loadError ? (
        <div className={card}>{bar}<div className="p-8 sm:p-10 text-center">
          <p className="text-sm text-gray-600 mb-6">{errors[loadError] ?? errors.SERVER}</p>
          <Link href="/events/shanghai-2026/team" className="inline-flex rounded-full px-7 py-3 text-sm font-bold text-white" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>{t("去「我的队伍」", "Go to My Team")} →</Link>
        </div></div>
      ) : !data ? (
        <div className={card}>{bar}<p className="p-10 text-center text-sm text-gray-400">{t("加载中…", "Loading…")}</p></div>
      ) : !phase!.open ? (
        <div className={card}>{bar}<div className="p-8 sm:p-10">
          <p className="font-black text-xl text-[#0f0e2a] mb-2">{t("作品提交将在 1 月 19 日开幕后开放", "Submissions open at kickoff on Jan 19")}</p>
          <p className="text-sm text-gray-500 mb-6">{t(`截止时间：${deadlineText}（北京时间）。现在可以先和队友准备这些：`, `Deadline: ${deadlineText} (Beijing time). Get these ready with your team:`)}</p>
          <ul className="space-y-2.5 text-sm text-gray-700">
            {[
              t("项目名称和一句话介绍", "Project name and one-line tagline"),
              t("项目介绍：解决什么问题、为谁解决、怎么做到的、完成到什么程度", "Description: the problem, who it's for, how it works, how far you got"),
              t("一张封面图（建议 16:9 横图）", "A cover image (16:9 landscape works best)"),
              t("Demo 视频、演示文稿或附件至少一项：视频可填 B 站 / 腾讯视频 / 国内网盘链接，也可直接上传；PPT、Word、PDF、代码压缩包都能上传", "At least one of: demo video, deck or files — paste a Bilibili / Tencent Video / drive link or upload directly; PPT, Word, PDF and code archives can be uploaded too"),
              t("选填：在线体验链接、代码仓库", "Optional: live demo link, code repository"),
            ].map((x) => <li key={x} className="flex gap-2.5"><span className="text-indigo-400">◆</span>{x}</li>)}
          </ul>
        </div></div>
      ) : (
        <div className="space-y-5">
          <div className={`${card} px-6 py-5`}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-gray-400 font-semibold">{data.team?.name}</p>
                <p className="font-black text-lg text-[#0f0e2a] mt-0.5">
                  {status === "submitted" ? <span className="text-emerald-600">{t("已提交 ✓", "Submitted ✓")}</span> : status === "draft" ? t("草稿", "Draft") : t("还没开始", "Not started")}
                  {submittedAt && <span className="ml-2 text-xs font-semibold text-gray-400">{t("首次提交于", "First submitted")} {new Date(submittedAt).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai", hour12: false })}</span>}
                </p>
                {pitchNo !== null ? (
                  <button type="button" onClick={() => setDrawing(true)} className="mt-2 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100">
                    🎲 {t(`抽签号 ${pitchNo} / 共 ${pitch?.total ?? "?"} 队`, `Draw #${pitchNo} of ${pitch?.total ?? "?"} teams`)}
                    {pitch && <span className="font-semibold text-indigo-500">· {phase?.closed
                      ? t(`本赛道第 ${pitch.trackPosition} 位出场（共 ${pitch.trackCount} 队）`, `pitch ${pitch.trackPosition} of ${pitch.trackCount} in your track`)
                      : t(`目前本赛道排第 ${pitch.trackPosition} 位，截止后最终确定`, `currently ${pitch.trackPosition} in your track — final after the deadline`)}</span>}
                  </button>
                ) : status === "submitted" && (
                  <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-gray-50 px-3.5 py-1.5 text-xs font-semibold text-gray-500">
                    🎲 {t("抽签中…刷新页面查看抽签号", "Drawing… refresh to see your number")}
                  </p>
                )}
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400 font-semibold">{t(`截止 ${deadlineText}（北京时间）`, `Deadline ${deadlineText} (Beijing)`)}</p>
                <p className={`font-black text-xl mt-0.5 ${remaining < 3600_000 && remaining > 0 ? "text-red-600" : "text-indigo-600"}`} style={{ fontVariantNumeric: "tabular-nums" }}>{remainingText()}</p>
              </div>
            </div>
            {data.team && data.team.onsite < data.team.minOnsite && (
              <p className="mt-4 rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-xs text-amber-900">
                {t(`提醒：你的队伍目前全程线下成员 ${data.team.onsite}/${data.team.minOnsite}，活动要求至少 ${data.team.minOnsite} 人同时在上海现场。`, `Heads-up: your team has ${data.team.onsite}/${data.team.minOnsite} full-time on-site members; at least ${data.team.minOnsite} are required.`)}
              </p>
            )}
          </div>

          <details className="group rounded-2xl bg-white border border-orange-100 shadow-sm overflow-hidden" open={status !== "submitted"}>
            <summary className="cursor-pointer list-none px-6 py-4 flex items-center justify-between gap-3">
              <span className="font-black text-[#0f0e2a]">📌 {t("提交须知", "Before you submit")}</span>
              <span className="text-xs text-gray-400 group-open:hidden">{t("展开", "Show")}</span>
              <span className="text-xs text-gray-400 hidden group-open:inline">{t("收起", "Hide")}</span>
            </summary>
            <ul className="px-6 pb-5 space-y-2.5 text-sm text-gray-700 leading-relaxed">
              <li><b>{t("尽早提交一版：", "Submit early: ")}</b>{t(`建议在 ${deadlineText} 截止前至少 1 小时先「正式提交」一次，之后到截止前都还能继续修改。截止前现场网络会非常拥堵，最后几分钟可能传不上去。`, `submit at least an hour before the ${deadlineText} deadline — you can keep editing afterwards. The venue network gets very busy at the end.`)}</li>
              <li><b>{t("Demo 视频：", "Demo video: ")}</b>{t("可以直接在「附件」上传（≤500MB），也可以传到 B 站、腾讯视频或国内网盘后填链接。YouTube、Google Drive 在国内打不开，评委可能看不到。", "upload it under Files (≤500MB), or put it on Bilibili, Tencent Video or a China-accessible drive and paste the link. YouTube and Google Drive don't open in mainland China.")}</li>
              <li><b>{t("演示文稿：", "Slide deck: ")}</b>{t("直接上传 PDF 最稳妥。用链接的话，请用腾讯文档、飞书或金山文档，并把权限设为「任何人可查看」。", "uploading a PDF is safest. If you use a link, use Tencent Docs, Feishu or Kingsoft Docs and set it to “anyone can view”.")}</li>
              <li><b>{t("网络不好时：", "On a shaky connection: ")}</b>{t("截止前现场网络很挤，大视频建议提前上传，或改用网盘 / B 站链接。", "the venue network is crowded near the deadline — upload big videos early, or use a drive / Bilibili link.")}</li>
              <li><b>{t("截止时间：", "Deadline: ")}</b>{t(`以服务器的北京时间为准，${deadlineText} 一到自动锁定，之后无法再修改。`, `server time (Beijing) is final — at ${deadlineText} submissions lock automatically.`)}</li>
              <li><b>{t("路演抽签：", "Pitch draw: ")}</b>{t("第一次正式提交时，系统会自动为你们抽一个签号（1 到总队伍数，每队不重复）。每个赛道按签号从小到大依次路演，截止后确定最终出场顺序。换赛道不需要重抽。", "your first submission draws a unique number from 1 to the total number of teams. Each track pitches in ascending number order, finalised at the deadline. Switching tracks keeps your number.")}</li>
              <li><b>{t("提交后：", "After submitting: ")}</b>{t("让队友刷新自己的「提交作品」页面，确认看到的是最新版本。", "ask a teammate to refresh their Submit page and confirm they see the latest version.")}</li>
            </ul>
          </details>

          {restored && (
            <p className="rounded-2xl bg-indigo-50 border border-indigo-100 px-5 py-3 text-sm text-indigo-900">
              {t("已恢复你上次在这台设备上没保存的内容。确认无误后记得保存。", "Restored unsaved changes from this device. Save when ready.")}
            </p>
          )}

          {conflict !== null && (
            <div className="rounded-2xl bg-amber-50 border border-amber-200 px-5 py-4">
              <p className="text-sm font-bold text-amber-900">{t("队友刚刚也保存了作品", "A teammate just saved the project too")}</p>
              <p className="text-xs text-amber-800/80 mt-1">{t("为了不互相覆盖，请选择：", "To avoid overwriting each other, choose:")}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                <button onClick={() => { apply(conflict); setConflict(null); setMessage({ kind: "warn", text: t("已载入队友的最新版本", "Loaded your teammate's latest version") }); }}
                  className="rounded-full bg-white border border-amber-300 px-4 py-2 text-xs font-bold text-amber-900">{t("载入队友的版本", "Load their version")}</button>
                <button onClick={() => save(status === "submitted", conflict?.updated_at ?? null)}
                  className="rounded-full bg-amber-500 px-4 py-2 text-xs font-bold text-white">{t("用我的版本覆盖", "Overwrite with mine")}</button>
              </div>
            </div>
          )}

          <form onSubmit={(e) => { e.preventDefault(); save(false); }} className={card}>
            {bar}
            <fieldset disabled={locked || !!busy} className="p-6 sm:p-9 space-y-6">
              {phase!.closed && <p className="rounded-xl bg-gray-100 px-4 py-3 text-sm text-gray-600">{t("作品提交已截止，以下内容为最终版本。", "Submissions are closed — this is your final version.")}</p>}

              <Field label={t("项目名称", "Project name")} required>
                <input className={inputClass} maxLength={60} value={form.title} onChange={(e) => update("title", e.target.value)} />
              </Field>
              <Field label={t("参赛赛道", "Track")} required hint={t("评审按赛道进行", "Judged by track")}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {TRACKS.map((tr) => (
                    <ChoiceCard key={tr.value} compact active={form.track === tr.value} color={tr.color} onClick={() => update("track", tr.value)}
                      title={t(tr.zh, tr.en)} desc={tr.en} />
                  ))}
                </div>
              </Field>
              <Field label={t("一句话介绍", "Tagline")} required hint={`${form.tagline.length}/120`}>
                <input className={inputClass} maxLength={120} value={form.tagline} onChange={(e) => update("tagline", e.target.value)} placeholder={t("一句话说清楚你们做了什么", "What you built, in one sentence")} />
              </Field>
              <Field label={t("项目介绍", "Description")} required hint={`${form.description.length}/3000`}>
                <textarea className={`${inputClass} resize-y`} rows={8} maxLength={3000} value={form.description} onChange={(e) => update("description", e.target.value)}
                  placeholder={t("解决什么问题？为谁解决？怎么做到的？现在完成到什么程度？", "What problem? For whom? How does it work? How far did you get?")} />
              </Field>
              <Field label={t("用到的技术 / 工具", "Built with")} hint={t("选填", "Optional")}>
                <input className={inputClass} maxLength={200} value={form.built_with} onChange={(e) => update("built_with", e.target.value)} placeholder={t("例如：Claude, Next.js, Arduino, Figma", "e.g. Claude, Next.js, Arduino, Figma")} />
              </Field>

              <Field label={t("封面图", "Cover image")} hint={t("选填 · 建议 16:9 横图，会自动压缩", "Optional · 16:9 works best, auto-compressed")}>
                <div className="flex items-center gap-4">
                  <div className="w-40 aspect-video rounded-xl bg-indigo-50 border border-indigo-100 overflow-hidden flex items-center justify-center shrink-0">
                    {coverPreview ? <img src={coverPreview} alt="" className="w-full h-full object-cover" /> : <span className="text-xs text-indigo-300">16:9</span>}
                  </div>
                  <label className={`rounded-full border border-indigo-200 px-5 py-2.5 text-sm font-bold text-indigo-600 ${locked ? "opacity-50" : "cursor-pointer hover:bg-indigo-50"}`}>
                    {busy === "cover" ? t("上传中…", "Uploading…") : coverPreview ? t("更换图片", "Replace") : t("选择图片", "Choose image")}
                    <input type="file" accept="image/*" className="hidden" disabled={locked || !!busy} onChange={(e) => e.target.files?.[0] && uploadCover(e.target.files[0])} />
                  </label>
                </div>
              </Field>

              <div className="rounded-2xl border border-gray-100 p-5 space-y-5">
                <p className="text-sm font-bold text-[#0f0e2a]">{t("Demo 视频、演示文稿和附件", "Demo video, deck and files")}<span className="text-orange-500 ml-0.5">*</span>
                  <span className="ml-2 text-xs font-semibold text-gray-400">{t("至少提供一项", "At least one")}</span></p>
                <Field label={t("Demo 视频链接", "Demo video link")} hint={t("B 站 / 腾讯视频 / 国内网盘", "Bilibili / Tencent Video / China-accessible drive")}>
                  <input className={inputClass} type="url" maxLength={300} value={form.video_url} onChange={(e) => update("video_url", e.target.value)} placeholder="https://" />
                </Field>
                <Field label={t("演示文稿", "Slide deck")} hint={t("上传 PDF（≤20MB）或填链接", "Upload a PDF (≤20MB) or paste a link")}>
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <label className={`rounded-full border border-indigo-200 px-5 py-2.5 text-sm font-bold text-indigo-600 ${locked ? "opacity-50" : "cursor-pointer hover:bg-indigo-50"}`}>
                        {busy === "deck" ? `${t("上传中", "Uploading")} ${Math.round(deckProgress * 100)}%` : form.deck_path ? t("重新上传 PDF", "Re-upload PDF") : t("上传 PDF", "Upload PDF")}
                        <input ref={deckInput} type="file" accept="application/pdf" className="hidden" disabled={locked || !!busy} onChange={(e) => e.target.files?.[0] && uploadDeck(e.target.files[0])} />
                      </label>
                      {form.deck_path && (
                        <a href={`/api/files/${form.deck_path}?code=${encodeURIComponent(code)}`} target="_blank" rel="noreferrer" className="text-sm font-semibold text-emerald-600 hover:underline">
                          ✓ {t("已上传，点击预览", "Uploaded — preview")}
                        </a>
                      )}
                      {form.deck_path && !locked && <button type="button" onClick={() => update("deck_path", "")} className="text-xs text-gray-400 hover:text-red-600">{t("移除", "Remove")}</button>}
                    </div>
                    {busy === "deck" && <div className="h-1.5 rounded-full bg-indigo-50 overflow-hidden"><div className="h-full bg-indigo-500 transition-all" style={{ width: `${deckProgress * 100}%` }} /></div>}
                    <input className={inputClass} type="url" maxLength={300} value={form.deck_url} onChange={(e) => update("deck_url", e.target.value)} placeholder={t("或填写链接：腾讯文档 / 飞书 / 金山文档（设为任何人可查看）", "Or a link: Tencent Docs / Feishu / Kingsoft Docs (anyone can view)")} />
                  </div>
                </Field>
                <Field label={t("附件", "Files")} hint={t(`视频 ≤${ATTACHMENT_KINDS[0].maxMB}MB · 其他 ≤${ATTACHMENT_KINDS[1].maxMB}MB · 最多 ${MAX_ATTACHMENTS} 个`, `Video ≤${ATTACHMENT_KINDS[0].maxMB}MB · others ≤${ATTACHMENT_KINDS[1].maxMB}MB · up to ${MAX_ATTACHMENTS}`)}>
                  <div className="space-y-3">
                    <p className="text-xs text-gray-500 leading-relaxed">{t("可上传 Demo 视频（mp4/mov）、PPT / Keynote、Word、Excel、PDF、代码压缩包（zip/rar/7z）。上传后立即保存，队友刷新就能看到，不需要再点「保存」。", "Upload demo videos (mp4/mov), PPT / Keynote, Word, Excel, PDF or code archives (zip/rar/7z). Files are saved right away — no need to press Save.")}</p>
                    {files.length > 0 && (
                      <ul className="space-y-2">
                        {files.map((f) => (
                          <li key={f.path} className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 px-4 py-2.5 text-sm">
                            <a href={`/api/files/${f.path}?code=${encodeURIComponent(code ?? "")}`} target="_blank" rel="noreferrer" className="truncate font-semibold text-[#0f0e2a] hover:text-indigo-600">
                              {f.name} <span className="text-xs font-normal text-gray-400">{(f.size / 1024 / 1024).toFixed(1)}MB</span>
                            </a>
                            {!locked && <button type="button" onClick={() => removeFile(f.path)} className="shrink-0 text-xs text-gray-400 hover:text-red-600">{t("删除", "Remove")}</button>}
                          </li>
                        ))}
                      </ul>
                    )}
                    {!locked && files.length < MAX_ATTACHMENTS && (
                      <label className={`inline-block rounded-full border border-indigo-200 px-5 py-2.5 text-sm font-bold text-indigo-600 ${busy ? "opacity-50" : "cursor-pointer hover:bg-indigo-50"}`}>
                        {busy === "file" ? `${t("上传中", "Uploading")} ${Math.round(fileProgress * 100)}%` : t("+ 上传附件", "+ Upload a file")}
                        <input ref={fileInput} type="file" className="hidden" disabled={!!busy}
                          accept={ATTACHMENT_KINDS.flatMap((k) => k.exts.map((e) => `.${e}`)).join(",")}
                          onChange={(e) => e.target.files?.[0] && uploadFile(e.target.files[0])} />
                      </label>
                    )}
                    {busy === "file" && <div className="h-1.5 rounded-full bg-indigo-50 overflow-hidden"><div className="h-full bg-indigo-500 transition-all" style={{ width: `${fileProgress * 100}%` }} /></div>}
                  </div>
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label={t("在线体验链接", "Live demo link")} hint={t("选填", "Optional")}>
                  <input className={inputClass} type="url" maxLength={300} value={form.demo_url} onChange={(e) => update("demo_url", e.target.value)} placeholder="https://" />
                </Field>
                <Field label={t("代码仓库", "Code repository")} hint={t("选填", "Optional")}>
                  <input className={inputClass} type="url" maxLength={300} value={form.repo_url} onChange={(e) => update("repo_url", e.target.value)} placeholder="https://github.com/..." />
                </Field>
              </div>
            </fieldset>

            {!locked && (
              <div className="sticky bottom-0 border-t border-gray-100 bg-white/95 backdrop-blur px-6 sm:px-9 py-4 space-y-3">
                {message && (
                  <p className={`rounded-xl px-4 py-2.5 text-sm ${message.kind === "ok" ? "bg-emerald-50 text-emerald-800" : message.kind === "warn" ? "bg-indigo-50 text-indigo-800" : "bg-red-50 text-red-700"}`}>{message.text}</p>
                )}
                {missing.length > 0 && <p className="text-xs text-gray-400">{t("提交前还需要：", "Before submitting: ")}{missing.join("、")}</p>}
                <div className="flex flex-wrap items-center gap-3">
                  <button type="submit" disabled={!!busy || !dirty} className="rounded-full border border-indigo-200 px-6 py-3 text-sm font-bold text-indigo-600 hover:bg-indigo-50 disabled:opacity-40">
                    {busy === "save" ? t("保存中…", "Saving…") : status === "submitted" ? t("保存修改", "Save changes") : t("保存草稿", "Save draft")}
                  </button>
                  {status !== "submitted" && (
                    <button type="button" onClick={() => save(true)} disabled={!!busy || missing.length > 0}
                      className="rounded-full px-7 py-3 text-sm font-black text-white disabled:opacity-40" style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", boxShadow: "0 8px 24px rgba(249,115,22,0.3)" }}>
                      {busy === "submit" ? t("提交中…", "Submitting…") : t("正式提交", "Submit")} →
                    </button>
                  )}
                  {dirty && <span className="text-xs text-amber-600 font-semibold">{t("有未保存的修改（已在本机备份）", "Unsaved changes (backed up on this device)")}</span>}
                </div>
              </div>
            )}
          </form>

          <p className="text-xs text-gray-400 text-center leading-relaxed">
            {t("建议尽早提交一版，截止前都可以继续修改。截止以服务器时间（北京时间）为准，临近截止网络可能拥堵。", "Submit an early version — you can keep editing until the deadline. The deadline follows server time (Beijing); networks get busy near the end.")}
          </p>
        </div>
      )}
    </ParticipantShell>
  );
}
