import { strToU8, zip } from "fflate";
import { TRACKS } from "@/lib/hackathon";

export type ExportProject = {
  team_id: string;
  title: string | null;
  track: string | null;
  tagline: string | null;
  description: string | null;
  built_with: string | null;
  video_url: string | null;
  demo_url: string | null;
  repo_url: string | null;
  deck_url: string | null;
  deck_path: string | null;
  cover_path: string | null;
  status: string;
  submitted_at: string | null;
  updated_at: string;
  award: string | null;
  pitch_no: number | null;
  deckFile: string | null;
  coverFile: string | null;
  files: { name: string; size: number; url: string | null }[];
  teams: { code: string; name: string; team_members: { registrations: { name: string; wechat: string; phone: string; organization: string } }[] } | null;
};

const UNTRACKED = "00-未选赛道";
const BOM = "﻿";

const safe = (s: string, max = 60) => s.replace(/[\\/:*?"<>|\n\r\t]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max) || "未命名";
const shortcut = (url: string) => strToU8(`[InternetShortcut]\r\nURL=${url}\r\n`);
const time = (iso: string | null) => (iso ? new Date(iso).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai", hour12: false }) : "");
const trackOf = (v: string | null) => TRACKS.find((t) => t.value === v);
// Files above this size (and all videos) stay out of the ZIP so the browser doesn't run out of memory; they become 7-day links.
const ZIP_MAX_BYTES = 25 * 1024 * 1024;
const isVideo = (name: string) => /\.(mp4|mov|m4v|webm)$/i.test(name);
const mb = (n: number) => `${(n / 1024 / 1024).toFixed(1)}MB`;

function infoText(p: ExportProject) {
  const tr = trackOf(p.track);
  const members = p.teams?.team_members.map((m) => `  - ${m.registrations.name}（${m.registrations.organization}）微信 ${m.registrations.wechat}`).join("\n") ?? "";
  const line = (label: string, v: string | null) => (v ? `${label}：${v}\n` : "");
  return BOM + [
    `${p.title ?? "未命名"}\n${"=".repeat(24)}\n`,
    line("一句话介绍", p.tagline),
    line("赛道", tr ? `${tr.zh} ${tr.en}` : "未选择"),
    line("抽签号", p.pitch_no ? `#${p.pitch_no}` : null),
    line("队伍", p.teams ? `${p.teams.name}（${p.teams.code}）` : null),
    `成员：\n${members}\n`,
    line("用到的技术", p.built_with),
    line("Demo 视频", p.video_url),
    line("演示文稿链接", p.deck_url),
    p.deck_path ? "演示文稿：见「演示文稿」文件夹里的 PDF\n" : "",
    line("在线体验", p.demo_url),
    p.files?.length ? `附件（${p.files.length} 个）：\n${p.files.map((f) => `  - ${f.name}（${mb(f.size)}）`).join("\n")}\n` : "",
    line("代码仓库", p.repo_url),
    line("状态", p.status === "submitted" ? "已提交" : "草稿（未正式提交）"),
    line("首次提交", time(p.submitted_at)),
    line("最后修改", time(p.updated_at)),
    line("奖项", p.award),
    `\n项目介绍\n${"-".repeat(24)}\n${p.description ?? ""}\n`,
  ].join("");
}

function csv(projects: ExportProject[]) {
  const header = ["赛道", "抽签号", "队伍码", "队名", "项目名称", "一句话介绍", "成员", "Demo视频", "演示文稿", "在线体验", "代码", "附件数", "状态", "最后修改", "评分", "评语"];
  const rows = projects.map((p) => [
    trackOf(p.track)?.zh ?? "未选", p.pitch_no ?? "", p.teams?.code ?? "", p.teams?.name ?? "", p.title ?? "", p.tagline ?? "",
    p.teams?.team_members.map((m) => m.registrations.name).join("、") ?? "",
    p.video_url ?? "", p.deck_path ? "见文件夹 PDF" : p.deck_url ?? "", p.demo_url ?? "", p.repo_url ?? "", p.files?.length ?? 0,
    p.status === "submitted" ? "已提交" : "草稿", time(p.updated_at), "", "",
  ]);
  return BOM + [header, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
}

async function fetchBytes(url: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(String(res.status));
  return new Uint8Array(await res.arrayBuffer());
}

export async function buildZip(projects: ExportProject[], rootName: string, onProgress: (done: number, total: number) => void) {
  const files: Record<string, Uint8Array | [Uint8Array, { level: 0 }]> = {};
  const failures: string[] = [];
  const sorted = [...projects].sort((a, b) => (a.track ?? "").localeCompare(b.track ?? "") || (a.pitch_no ?? 9999) - (b.pitch_no ?? 9999) || (a.teams?.code ?? "").localeCompare(b.teams?.code ?? ""));

  const rankInTrack = new Map<string, number>();
  for (let i = 0; i < sorted.length; i++) {
    const p = sorted[i];
    const trackFolder = trackOf(p.track)?.folder ?? UNTRACKED;
    let pitch = "";
    if (p.pitch_no) {
      const rank = (rankInTrack.get(p.track ?? "") ?? 0) + 1;
      rankInTrack.set(p.track ?? "", rank);
      pitch = `第${String(rank).padStart(2, "0")}位 `;
    }
    const dir = `${rootName}/${trackFolder}/${safe(`${pitch}${p.teams?.code ?? ""} ${p.teams?.name ?? ""} - ${p.title ?? "未命名"}`, 80)}`;
    files[`${dir}/项目信息.txt`] = strToU8(infoText(p));

    if (p.coverFile && p.cover_path) {
      try { files[`${dir}/封面.${p.cover_path.split(".").pop()}`] = [await fetchBytes(p.coverFile), { level: 0 }]; }
      catch { failures.push(`${p.title} 的封面`); }
    }
    if (p.deckFile) {
      try { files[`${dir}/演示文稿/${safe(p.title ?? "演示文稿")}.pdf`] = [await fetchBytes(p.deckFile), { level: 0 }]; }
      catch { failures.push(`${p.title} 的 PDF`); }
    }
    const linked: string[] = [];
    for (const f of p.files ?? []) {
      if (!f.url) { failures.push(`${p.title} 的附件 ${f.name}`); continue; }
      if (f.size > ZIP_MAX_BYTES || isVideo(f.name)) { linked.push(`${f.name}（${mb(f.size)}）\n${f.url}\n`); continue; }
      try { files[`${dir}/附件/${safe(f.name, 80)}`] = [await fetchBytes(f.url), { level: 0 }]; }
      catch { failures.push(`${p.title} 的附件 ${f.name}`); }
    }
    if (linked.length) files[`${dir}/附件/附件下载链接.txt`] = strToU8(BOM + "视频和大文件没有打包进 ZIP，请复制链接到浏览器下载（7 天内有效）：\n\n" + linked.join("\n"));
    if (p.deck_url) files[`${dir}/演示文稿/打开文稿链接.url`] = shortcut(p.deck_url);
    if (p.video_url) files[`${dir}/Demo视频/打开视频.url`] = shortcut(p.video_url);
    if (p.repo_url) files[`${dir}/代码/打开代码仓库.url`] = shortcut(p.repo_url);
    if (p.demo_url) files[`${dir}/在线体验/打开体验链接.url`] = shortcut(p.demo_url);
    onProgress(i + 1, sorted.length);
  }

  files[`${rootName}/作品总表.csv`] = strToU8(csv(sorted));
  if (failures.length) files[`${rootName}/下载失败的文件.txt`] = strToU8(BOM + failures.join("\n") + "\n\n可以在管理后台「作品」页逐个打开这些文件。\n");

  const data = await new Promise<Uint8Array>((resolve, reject) => zip(files, (err, out) => (err ? reject(err) : resolve(out))));
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([data as BlobPart], { type: "application/zip" }));
  a.download = `${rootName}.zip`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
  return failures;
}
