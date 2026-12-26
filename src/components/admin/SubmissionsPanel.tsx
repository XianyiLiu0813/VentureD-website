"use client";
import { useEffect, useState } from "react";
import { MIN_ONSITE, TRACKS } from "@/lib/hackathon";
import { buildZip, type ExportProject } from "@/components/admin/exportZip";

type Sub = {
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
  status: "draft" | "submitted";
  submitted_at: string | null;
  updated_at: string;
  award: string | null;
  hidden: boolean;
  pitch_no: number | null;
};
type Row = {
  id: string;
  code: string;
  name: string;
  team_members: { registrations: { name: string; attendance: string | null } }[];
  submissions: Sub | null;
};
type Phase = { open: boolean; closed: boolean; deadline: string; galleryOpen: boolean };

const time = (iso: string | null) => (iso ? new Date(iso).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai", hour12: false }) : "");
const toLocalInput = (iso: string) => {
  const d = new Date(new Date(iso).getTime() + 8 * 3600_000);
  return d.toISOString().slice(0, 16);
};

export default function SubmissionsPanel({ password }: { password: string }) {
  const [phase, setPhase] = useState<Phase | null>(null);
  const [teams, setTeams] = useState<Row[]>([]);
  const [deadlineInput, setDeadlineInput] = useState("");
  const [note, setNote] = useState("");
  const [loadFailed, setLoadFailed] = useState(false);
  const [trackFilter, setTrackFilter] = useState("");
  const [includeDrafts, setIncludeDrafts] = useState(false);
  const [exporting, setExporting] = useState("");
  const [filesFor, setFilesFor] = useState<{ team: string; files: { name: string; size: number; url: string | null }[] | null } | null>(null);
  const headers = { "x-admin-password": password, "Content-Type": "application/json" };

  async function load() {
    const res = await fetch("/api/admin/submissions", { headers }).catch(() => null);
    if (!res?.ok) return setLoadFailed(true);
    const d = await res.json();
    setPhase(d.phase);
    setTeams(d.teams);
    setDeadlineInput(toLocalInput(d.phase.deadline));
  }

  useEffect(() => {
    // load() only sets state after the network round-trip.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function post(payload: Record<string, unknown>) {
    const res = await fetch("/api/admin/submissions", { method: "POST", headers, body: JSON.stringify(payload) });
    const d = await res.json().catch(() => ({}));
    if (!res.ok) {
      setNote("操作失败，请重试");
      return null;
    }
    return d;
  }

  async function setSetting(key: string, value: unknown, done: string) {
    const d = await post({ action: "setting", key, value });
    if (d?.phase) {
      setPhase(d.phase);
      setDeadlineInput(toLocalInput(d.phase.deadline));
      setNote(done);
    }
  }

  async function moderate(teamId: string, award: string | null, hidden: boolean) {
    if (await post({ action: "moderate", teamId, award, hidden })) {
      setTeams((ts) => ts.map((t) => (t.id === teamId && t.submissions ? { ...t, submissions: { ...t.submissions, award, hidden } } : t)));
    }
  }

  async function openDeck(path: string) {
    const d = await post({ action: "deck_link", path });
    if (d?.url) window.open(d.url, "_blank", "noopener");
  }

  // Pitch position inside a track = rank of the team's draw number among drawn teams in that track.
  const trackRank = (track: string | null | undefined, no: number | null | undefined) =>
    no ? teams.filter((x) => x.submissions?.track === track && x.submissions?.pitch_no && x.submissions.pitch_no < no).length + 1 : null;

  async function redraw() {
    if (!confirm("重新抽签会给所有已提交的队伍重新随机排号，选手看到的签号也会变。确定要重新抽吗？")) return;
    const d = await post({ action: "redraw" });
    setNote(d?.ok ? "已重新抽签" : "重新抽签失败，请重试");
    load();
  }

  async function openFiles(teamId: string, teamName: string) {
    setFilesFor({ team: teamName, files: null });
    const d = await post({ action: "files", teamId });
    setFilesFor({ team: teamName, files: d?.files ?? [] });
  }

  async function exportTeam(teamId: string, teamName: string) {
    setExporting(`${teamName}：准备中…`);
    setNote("");
    const d = await post({ action: "export", includeDrafts: true, teamId });
    const projects = (d?.projects ?? []) as ExportProject[];
    if (projects.length === 0) {
      setExporting("");
      return setNote(`${teamName} 还没有作品`);
    }
    try {
      const failures = await buildZip(projects, `VentureD上海站-${teamName}`, () => setExporting(`${teamName}：正在打包…`));
      setNote(failures.length ? `${teamName}：已下载，但有 ${failures.length} 个文件没下载成功` : `${teamName}：已下载`);
    } catch {
      setNote("打包失败，请刷新后重试");
    } finally {
      setExporting("");
    }
  }

  async function exportZip(track: string) {
    const label = track ? TRACKS.find((x) => x.value === track)!.zh : "全部赛道";
    setExporting(`${label}：准备中…`);
    setNote("");
    const d = await post({ action: "export", includeDrafts });
    if (!d) return setExporting("");
    const projects = (d.projects as ExportProject[]).filter((p) => !track || p.track === track);
    if (projects.length === 0) {
      setExporting("");
      return setNote(`${label}还没有${includeDrafts ? "" : "已提交的"}作品`);
    }
    try {
      const date = new Date().toLocaleDateString("zh-CN", { timeZone: "Asia/Shanghai" }).replace(/\//g, "-");
      const failures = await buildZip(projects, `VentureD上海站-${label}-${date}`, (done, total) => setExporting(`${label}：正在打包 ${done}/${total}…`));
      setNote(failures.length ? `已下载，但有 ${failures.length} 个文件没下载成功，详见压缩包里的「下载失败的文件.txt」` : `${label}：已下载 ${projects.length} 个作品`);
    } catch {
      setNote("打包失败，请刷新后重试");
    } finally {
      setExporting("");
    }
  }

  function exportCsv() {
    const header = ["赛道", "路演顺序", "抽签号", "队伍码", "队名", "人数", "全程线下", "状态", "项目名称", "一句话介绍", "项目介绍", "技术", "视频", "演示文稿链接", "已上传PDF", "在线体验", "代码", "首次提交", "最后修改", "奖项", "隐藏"];
    const lines = teams.map((t) => {
      const s = t.submissions;
      return [TRACKS.find((x) => x.value === s?.track)?.zh ?? "", trackRank(s?.track, s?.pitch_no) ?? "", s?.pitch_no ?? "", t.code, t.name, t.team_members.length, t.team_members.filter((m) => m.registrations.attendance === "full").length,
        s ? (s.status === "submitted" ? "已提交" : "草稿") : "未开始", s?.title ?? "", s?.tagline ?? "", s?.description ?? "", s?.built_with ?? "",
        s?.video_url ?? "", s?.deck_url ?? "", s?.deck_path ? "是" : "", s?.demo_url ?? "", s?.repo_url ?? "", time(s?.submitted_at ?? null), time(s?.updated_at ?? null), s?.award ?? "", s?.hidden ? "是" : ""];
    });
    const csv = [header, ...lines].map((l) => l.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
    a.download = `ventured-shanghai-作品-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  if (loadFailed) return <p className="text-sm text-red-600">加载失败，请刷新。如果是刚部署，确认 004 迁移脚本已经运行。</p>;
  if (!phase) return <p className="text-sm text-gray-400">加载中…</p>;

  const submitted = teams.filter((t) => t.submissions?.status === "submitted").length;
  const drafts = teams.filter((t) => t.submissions?.status === "draft").length;

  return (
    <div className="space-y-6">
      {filesFor && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#0f0e2a]/50" onClick={() => setFilesFor(null)}>
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <p className="font-black">{filesFor.team} · 附件</p>
              <button onClick={() => setFilesFor(null)} className="text-2xl leading-none text-gray-300 hover:text-gray-500">×</button>
            </div>
            {!filesFor.files ? <p className="text-sm text-gray-400">加载中…</p>
              : filesFor.files.length === 0 ? <p className="text-sm text-gray-400">没有上传附件</p>
              : <ul className="space-y-2">{filesFor.files.map((f) => (
                  <li key={f.name + f.size} className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 px-4 py-2.5 text-sm">
                    <span className="truncate">{f.name} <span className="text-xs text-gray-400">{(f.size / 1024 / 1024).toFixed(1)}MB</span></span>
                    {f.url && <a href={f.url} className="shrink-0 font-bold text-indigo-600">下载</a>}
                  </li>
                ))}</ul>}
          </div>
        </div>
      )}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-black text-2xl text-[#0f0e2a]">作品</h1>
          <p className="text-sm text-gray-500 mt-1">
            共 {teams.length} 队 · <span className="text-emerald-600 font-bold">已提交 {submitted}</span> · 草稿 {drafts} · 未开始 {teams.length - submitted - drafts}
          </p>
        </div>
        <div className="flex gap-3">
          <button onClick={load} className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-600 hover:border-indigo-300">刷新</button>
          <button onClick={exportCsv} className="rounded-full px-5 py-2 text-sm font-bold text-white" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>导出 Excel</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white border border-gray-100 p-5">
          <p className="text-xs font-bold text-gray-400">提交入口</p>
          <p className={`font-black text-lg mt-1 ${phase.closed ? "text-gray-500" : phase.open ? "text-emerald-600" : "text-amber-600"}`}>
            {phase.closed ? "已截止" : phase.open ? "开放中" : "未开放（1/19 自动开放）"}
          </p>
          {!phase.closed && (
            <label className="mt-3 flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
              <input type="checkbox" className="accent-indigo-500" checked={phase.open} onChange={(e) => setSetting("submissions_open", e.target.checked, e.target.checked ? "已提前开放提交" : "已关闭提前开放")} />
              提前开放（内测用）
            </label>
          )}
        </div>
        <div className="rounded-2xl bg-white border border-gray-100 p-5">
          <p className="text-xs font-bold text-gray-400">截止时间（北京时间）</p>
          <p className="font-black text-lg mt-1 text-[#0f0e2a]">{time(phase.deadline)}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <input type="datetime-local" value={deadlineInput} onChange={(e) => setDeadlineInput(e.target.value)} className="rounded-lg border border-gray-200 px-2 py-1 text-sm" />
            <button onClick={() => confirm(`确定把截止时间改为 ${deadlineInput.replace("T", " ")}（北京时间）？`) && setSetting("submission_deadline", `${deadlineInput}:00+08:00`, "截止时间已更新")}
              className="rounded-full bg-indigo-500 px-3 py-1 text-xs font-bold text-white">修改</button>
            <button onClick={() => setSetting("submission_deadline", null, "已恢复默认截止时间")} className="text-xs text-gray-400 hover:text-gray-600">恢复默认</button>
          </div>
        </div>
        <div className="rounded-2xl bg-white border border-gray-100 p-5">
          <p className="text-xs font-bold text-gray-400">作品展示页</p>
          <p className={`font-black text-lg mt-1 ${phase.galleryOpen ? "text-emerald-600" : "text-gray-500"}`}>{phase.galleryOpen ? "已公开" : "未公开"}</p>
          <label className="mt-3 flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
            <input type="checkbox" className="accent-indigo-500" checked={phase.galleryOpen}
              onChange={(e) => (!e.target.checked || confirm("公开后，所有已提交且未隐藏的作品都会出现在展示页上（约 1 分钟内生效）。确定？")) && setSetting("gallery_open", e.target.checked, e.target.checked ? "展示页已公开" : "展示页已关闭")} />
            公开展示页
          </label>
          <a href="/events/shanghai-2026/projects" target="_blank" className="mt-2 inline-block text-xs font-semibold text-indigo-500">打开展示页 ↗</a>
        </div>
      </div>
      <div className="rounded-2xl bg-white border border-gray-100 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-bold text-[#0f0e2a]">按赛道打包下载</p>
            <p className="text-xs text-gray-400 mt-0.5">每个作品一个文件夹：项目信息、封面、PDF，视频 / 代码 / 体验链接做成双击即可打开的快捷方式，附评分用总表</p>
          </div>
          <label className="flex items-center gap-2 text-xs text-gray-500 cursor-pointer">
            <input type="checkbox" className="accent-indigo-500" checked={includeDrafts} onChange={(e) => setIncludeDrafts(e.target.checked)} />
            包含未正式提交的草稿
          </label>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {[{ value: "", zh: "全部赛道", color: "#0f0e2a" }, ...TRACKS].map((tr) => (
            <button key={tr.value} disabled={!!exporting} onClick={() => exportZip(tr.value)}
              className="rounded-full px-4 py-2 text-sm font-bold text-white disabled:opacity-40" style={{ background: tr.color }}>
              ⬇ {tr.zh}
            </button>
          ))}
        </div>
        {exporting && <p className="mt-3 text-sm text-indigo-700">{exporting}（请不要关闭页面）</p>}
      </div>
      <div className="rounded-2xl border border-gray-100 bg-white p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-bold text-sm">🎲 路演顺序抽签</p>
          <p className="text-xs text-gray-500 mt-0.5">队伍第一次正式提交时自动抽签号（1 到总队伍数，不重复）；每个赛道按签号从小到大排出路演顺序。表格已按赛道和顺序排列。</p>
        </div>
        <button onClick={redraw} className="rounded-full border border-red-200 px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50">重新抽签</button>
      </div>
      {note && <p className="text-sm text-indigo-700">{note}</p>}

      <div className="flex flex-wrap gap-2">
        {[{ value: "", zh: "全部" }, ...TRACKS, { value: "none", zh: "未选赛道" }].map((tr) => (
          <button key={tr.value} onClick={() => setTrackFilter(tr.value)}
            className={`rounded-full px-4 py-1.5 text-xs font-bold ${trackFilter === tr.value ? "bg-indigo-500 text-white" : "bg-white border border-gray-200 text-gray-600"}`}>{tr.zh}</button>
        ))}
      </div>

      <div className="rounded-2xl bg-white border border-gray-100 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-indigo-50/60 text-left text-xs text-gray-500">
            <tr>{["路演顺序", "队伍", "线下", "赛道", "状态", "作品", "材料", "最后修改", "奖项", "隐藏"].map((h) => <th key={h} className="px-4 py-3 font-semibold whitespace-nowrap">{h}</th>)}</tr>
          </thead>
          <tbody>
            {teams.filter((t) => !trackFilter || (trackFilter === "none" ? !t.submissions?.track : t.submissions?.track === trackFilter))
              .sort((a, b) => (a.submissions?.track ?? "~").localeCompare(b.submissions?.track ?? "~") || (a.submissions?.pitch_no ?? 9999) - (b.submissions?.pitch_no ?? 9999))
              .map((t) => {
              const s = t.submissions;
              const tr = TRACKS.find((x) => x.value === s?.track);
              const onsite = t.team_members.filter((m) => m.registrations.attendance === "full").length;
              return (
                <tr key={t.id} className="border-t border-gray-50 align-top">
                  <td className="px-4 py-3 font-black text-indigo-600 whitespace-nowrap">{s?.pitch_no ? <>第 {trackRank(s.track, s.pitch_no)} 位<span className="block text-[10px] font-semibold text-gray-400">抽签号 #{s.pitch_no}</span></> : "—"}</td>
                  <td className="px-4 py-3"><p className="font-semibold">{t.name}</p><p className="font-mono text-xs text-indigo-500">{t.code} · {t.team_members.length} 人</p></td>
                  <td className={`px-4 py-3 text-xs font-bold whitespace-nowrap ${onsite < MIN_ONSITE ? "text-red-600" : "text-emerald-600"}`}>{onsite}/{MIN_ONSITE}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-xs font-bold" style={{ color: tr?.color ?? "#9ca3af" }}>{tr?.zh ?? "—"}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-xs font-bold">
                    {s?.status === "submitted" ? <span className="text-emerald-600">已提交</span> : s ? <span className="text-amber-600">草稿</span> : <span className="text-gray-400">未开始</span>}
                  </td>
                  <td className="px-4 py-3 min-w-[220px]"><p className="font-semibold">{s?.title ?? "—"}</p><p className="text-xs text-gray-400 line-clamp-2">{s?.tagline}</p></td>
                  <td className="px-4 py-3 text-xs whitespace-nowrap space-x-2">
                    {s?.video_url && <a href={s.video_url} target="_blank" rel="noreferrer" className="text-indigo-600">视频</a>}
                    {s?.deck_path && <button onClick={() => openDeck(s.deck_path!)} className="text-indigo-600">PDF</button>}
                    {s?.deck_url && <a href={s.deck_url} target="_blank" rel="noreferrer" className="text-indigo-600">文稿</a>}
                    {s?.demo_url && <a href={s.demo_url} target="_blank" rel="noreferrer" className="text-indigo-600">体验</a>}
                    {s?.repo_url && <a href={s.repo_url} target="_blank" rel="noreferrer" className="text-indigo-600">代码</a>}
                    {s && <button onClick={() => openFiles(t.id, t.name)} className="text-indigo-600">附件</button>}
                    {s && <button onClick={() => exportTeam(t.id, t.name)} disabled={!!exporting} className="font-bold text-emerald-600 disabled:opacity-40">⬇ 打包</button>}
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-400 whitespace-nowrap">{time(s?.updated_at ?? null)}</td>
                  <td className="px-4 py-3">
                    {s && <input defaultValue={s.award ?? ""} placeholder="如：一等奖" maxLength={40}
                      onBlur={(e) => e.target.value !== (s.award ?? "") && moderate(t.id, e.target.value || null, s.hidden)}
                      className="w-28 rounded-lg border border-gray-200 px-2 py-1 text-xs" />}
                  </td>
                  <td className="px-4 py-3">{s && <input type="checkbox" className="accent-red-500" checked={s.hidden} onChange={(e) => moderate(t.id, s.award, e.target.checked)} />}</td>
                </tr>
              );
            })}
            {teams.length === 0 && <tr><td colSpan={10} className="px-4 py-12 text-center text-gray-400">还没有队伍</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-gray-400">奖项：输入后点别处自动保存，有奖项的作品排在展示页最前面。隐藏：不在展示页显示（例如违规内容）。</p>
    </div>
  );
}
