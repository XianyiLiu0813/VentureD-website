"use client";
import { Fragment, useEffect, useMemo, useState } from "react";
import SubmissionsPanel from "@/components/admin/SubmissionsPanel";
import { ATTENDANCE, CREWS, GOALS, IDENTITIES, MIN_ONSITE, ROLES, SKILLS } from "@/lib/hackathon";

type Registration = {
  code: string;
  name: string;
  age: number | null;
  wechat: string;
  phone: string;
  identity: string;
  identity_other: string | null;
  organization: string;
  major: string | null;
  role: string | null;
  crew: string | null;
  attendance: string | null;
  skills: string[];
  goals: string[];
  problem: string | null;
  intro: string | null;
  show_in_square: boolean;
  show_wechat: boolean;
  created_at: string;
};

type AdminTeam = {
  code: string;
  name: string;
  looking_for: string | null;
  leader_id: string;
  created_at: string;
  team_members: { joined_at: string; registrations: { id: string; code: string; name: string; wechat: string; phone: string; role: string | null; attendance: string | null } }[];
};

const label = (list: readonly { value: string; zh: string }[], v: string | null) => list.find((x) => x.value === v)?.zh ?? v ?? "";
const labels = (list: readonly { value: string; zh: string }[], vs: string[]) => vs.map((v) => label(list, v)).join("、");
const roleName = (v: string | null) => ROLES.find((r) => r.value === v)?.name ?? "—";
const crewName = (v: string | null) => CREWS.find((c) => c.value === v)?.name ?? "—";
const attendanceName = (v: string | null) => ATTENDANCE.find((a) => a.value === v)?.zh ?? "—";
const identityText = (r: Registration) => (r.identity === "other" && r.identity_other ? `其他：${r.identity_other}` : label(IDENTITIES, r.identity));
const time = (iso: string) => new Date(iso).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai", hour12: false });

type Tab = "registrations" | "teams" | "submissions" | "qr";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [rows, setRows] = useState<Registration[] | null>(null);
  const [teams, setTeams] = useState<AdminTeam[]>([]);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<Tab>("registrations");
  const [expanded, setExpanded] = useState<string | null>(null);

  async function load(pw: string) {
    setError("");
    const headers = { "x-admin-password": pw };
    const [res, teamRes] = await Promise.all([fetch("/api/admin/registrations", { headers }), fetch("/api/admin/teams", { headers })]);
    if (res.status === 401) {
      setError("密码不对");
      sessionStorage.removeItem("vd-admin");
      return;
    }
    if (!res.ok || !teamRes.ok) {
      setError("加载失败，请刷新重试");
      return;
    }
    sessionStorage.setItem("vd-admin", pw);
    setPassword(pw);
    setRows(await res.json());
    setTeams(await teamRes.json());
  }

  useEffect(() => {
    const saved = sessionStorage.getItem("vd-admin");
    // load() clears the error message before fetching; this is a one-time restore on mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved) load(saved);
  }, []);

  const filtered = useMemo(() => {
    if (!rows) return [];
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) => [r.name, r.wechat, r.phone, r.code, r.organization].some((f) => f.toLowerCase().includes(q)));
  }, [rows, query]);

  function exportCsv() {
    if (!rows) return;
    const header = ["参赛码", "姓名", "年龄", "微信号", "手机号", "身份", "学校/公司", "专业/年级/职位", "战队位置", "出发方式", "参与方式", "技能", "最想解锁", "想解决的问题", "自我介绍", "上广场", "公开微信", "报名时间"];
    const lines = rows.map((r) => [
      r.code, r.name, r.age ?? "", r.wechat, r.phone, identityText(r), r.organization, r.major ?? "", roleName(r.role), crewName(r.crew), attendanceName(r.attendance),
      labels(SKILLS, r.skills), labels(GOALS, r.goals), r.problem ?? "", r.intro ?? "", r.show_in_square ? "是" : "否", r.show_wechat ? "是" : "否", time(r.created_at),
    ]);
    const csv = [header, ...lines].map((l) => l.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `ventured-shanghai-报名-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  if (!rows) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-5 bg-[#faf9ff]">
        <form onSubmit={(e) => { e.preventDefault(); load(password); }} className="w-full max-w-sm rounded-2xl bg-white border border-indigo-100 p-8 shadow-lg">
          <h1 className="font-black text-xl text-[#0f0e2a] mb-1">管理后台</h1>
          <p className="text-sm text-gray-400 mb-6">VentureD Hackathon · Shanghai 2026</p>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="管理员密码"
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm mb-3 focus:outline-none focus:border-indigo-400" />
          {error && <p className="text-sm text-red-600 mb-3">{error}</p>}
          <button className="w-full rounded-full py-3 text-sm font-bold text-white" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>进入</button>
        </form>
      </div>
    );
  }

  const roleCounts = ROLES.map((r) => ({ label: r.name, n: rows.filter((x) => x.role === r.value).length }));
  const minors = rows.filter((r) => r.age !== null && r.age < 18).length;

  return (
    <div className="bg-[#faf9ff] min-h-screen px-5 py-10">
      <div className="max-w-7xl mx-auto">
        <div className="inline-flex rounded-full bg-indigo-50 p-1 mb-6">
          {([["registrations", `报名名单 ${rows.length}`], ["teams", `队伍 ${teams.length}`], ["submissions", "作品"], ["qr", "进群二维码"]] as const).map(([key, text]) => (
            <button key={key} onClick={() => setTab(key)}
              className={`rounded-full px-5 py-2 text-sm font-bold transition-all ${tab === key ? "bg-white text-indigo-700 shadow" : "text-indigo-400"}`}>{text}</button>
          ))}
        </div>

        {tab === "teams" && <TeamsTable teams={teams} registrations={rows} />}
        {tab === "qr" && <GroupQr password={password} />}
        {tab === "submissions" && <SubmissionsPanel password={password} />}

        {tab === "registrations" && <>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h1 className="font-black text-2xl text-[#0f0e2a]">报名名单</h1>
              <p className="text-sm text-gray-500 mt-1">
                共 <span className="font-bold text-indigo-600">{rows.length}</span> 人
                {roleCounts.map((c) => <span key={c.label} className="ml-3">{c.label} {c.n}</span>)}
                {minors > 0 && <span className="ml-3 text-orange-600">未成年 {minors}</span>}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="搜索姓名 / 微信 / 手机 / 参赛码 / 学校"
                className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm w-72 focus:outline-none focus:border-indigo-400" />
              <button onClick={() => load(password)} className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-600 hover:border-indigo-300">刷新</button>
              <button onClick={exportCsv} className="rounded-full px-5 py-2 text-sm font-bold text-white" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>导出 Excel</button>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-gray-100 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-indigo-50/60 text-left text-xs text-gray-500">
                <tr>
                  {["参赛码", "姓名", "年龄", "微信号", "手机号", "身份", "学校/公司", "位置", "出发", "参与", "报名时间", ""].map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <Fragment key={r.code}>
                    <tr className="border-t border-gray-50 align-top">
                      <td className="px-4 py-3 font-mono font-bold text-indigo-600 whitespace-nowrap">{r.code}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{r.name}</td>
                      <td className={`px-4 py-3 whitespace-nowrap ${r.age !== null && r.age < 18 ? "text-orange-600 font-bold" : ""}`}>{r.age ?? "—"}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{r.wechat}</td>
                      <td className="px-4 py-3 whitespace-nowrap" style={{ fontVariantNumeric: "tabular-nums" }}>{r.phone}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{identityText(r)}</td>
                      <td className="px-4 py-3">{r.organization}{r.major && <span className="block text-xs text-gray-400">{r.major}</span>}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-xs font-bold">{roleName(r.role)}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-xs">{crewName(r.crew)}</td>
                      <td className={`px-4 py-3 whitespace-nowrap text-xs ${r.attendance === "full" ? "text-emerald-600 font-semibold" : ""}`}>{attendanceName(r.attendance)}</td>
                      <td className="px-4 py-3 text-xs text-gray-400 whitespace-nowrap">{time(r.created_at)}</td>
                      <td className="px-4 py-3">
                        <button onClick={() => setExpanded(expanded === r.code ? null : r.code)} className="text-xs font-semibold text-indigo-500 whitespace-nowrap">
                          {expanded === r.code ? "收起" : "详情"}
                        </button>
                      </td>
                    </tr>
                    {expanded === r.code && (
                      <tr className="bg-indigo-50/30">
                        <td colSpan={12} className="px-4 py-4 text-sm text-gray-600 space-y-1.5">
                          <p><b className="text-gray-800">技能：</b>{labels(SKILLS, r.skills) || "—"}</p>
                          <p><b className="text-gray-800">最想解锁：</b>{labels(GOALS, r.goals) || "—"}</p>
                          <p><b className="text-gray-800">想解决的问题：</b>{r.problem || "—"}</p>
                          <p><b className="text-gray-800">自我介绍：</b>{r.intro || "—"}</p>
                          <p><b className="text-gray-800">找队友广场：</b>{r.show_in_square ? `显示${r.show_wechat ? "，公开微信" : "，不公开微信"}` : "不显示"}</p>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={12} className="px-4 py-12 text-center text-gray-400">{rows.length ? "没有匹配的结果" : "还没有人报名"}</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </>}
      </div>
    </div>
  );
}

function GroupQr({ password }: { password: string }) {
  const [updatedAt, setUpdatedAt] = useState<string | null | undefined>(undefined);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/group-qr").then((r) => r.json()).then((d) => setUpdatedAt(d.updatedAt)).catch(() => setUpdatedAt(null));
  }, []);

  async function upload(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    setBusy(true);
    setStatus("");
    const body = new FormData();
    body.append("file", file);
    const res = await fetch("/api/admin/group-qr", { method: "POST", headers: { "x-admin-password": password }, body }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    setBusy(false);
    if (res?.ok) {
      setUpdatedAt(data.updatedAt);
      setFile(null);
      setStatus("已更新，报名成功页和「我的队伍」页面会立即显示新二维码");
    } else setStatus(data.error === "TOO_LARGE" ? "图片太大，请小于 3MB" : data.error === "INVALID_FILE" ? "只支持 PNG / JPG / WebP 图片" : "上传失败，请重试");
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-black text-2xl text-[#0f0e2a]">进群二维码</h1>
      <p className="text-sm text-gray-500 mt-1 mb-6">微信群二维码 7 天有效，过期前在这里上传新的就行。只有报名成功页和「我的队伍」页面会显示它。</p>
      <div className="rounded-2xl bg-white border border-gray-100 p-6 flex flex-col sm:flex-row gap-6">
        <div className="shrink-0 w-44 h-44 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center overflow-hidden">
          {updatedAt ? <img src={`/api/group-qr/image?v=${encodeURIComponent(updatedAt)}`} alt="当前二维码" className="w-full h-full object-contain" />
            : <span className="text-xs text-gray-400 text-center px-4">{updatedAt === undefined ? "加载中…" : "还没有上传，目前只显示 Andy 的微信"}</span>}
        </div>
        <form onSubmit={upload} className="flex-1 space-y-4">
          {updatedAt && <p className="text-sm text-gray-600">上次更新：<b>{time(updatedAt)}</b></p>}
          <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="block text-sm" />
          <button disabled={!file || busy} className="rounded-full px-6 py-2.5 text-sm font-bold text-white disabled:opacity-50" style={{ background: "linear-gradient(135deg, #10b981, #059669)" }}>
            {busy ? "上传中…" : "上传并替换"}
          </button>
          {status && <p className="text-sm text-gray-600">{status}</p>}
        </form>
      </div>
    </div>
  );
}

function TeamsTable({ teams, registrations }: { teams: AdminTeam[]; registrations: Registration[] }) {
  const inTeam = new Set(teams.flatMap((t) => t.team_members.map((m) => m.registrations.code)));
  const solo = registrations.filter((r) => !inTeam.has(r.code)).length;
  const sizes = [1, 2, 3].map((n) => teams.filter((t) => t.team_members.length === n).length);
  const onsite = (t: AdminTeam) => t.team_members.filter((m) => m.registrations.attendance === "full").length;
  const short = teams.filter((t) => onsite(t) < MIN_ONSITE).length;

  return (
    <>
      <div className="mb-6">
        <h1 className="font-black text-2xl text-[#0f0e2a]">队伍</h1>
        <p className="text-sm text-gray-500 mt-1">
          共 <span className="font-bold text-indigo-600">{teams.length}</span> 队
          <span className="ml-3">1 人 {sizes[0]}</span><span className="ml-3">2 人 {sizes[1]}</span><span className="ml-3">3 人 {sizes[2]}</span>
          <span className="ml-3">尚未组队 {solo} 人</span>
          {short > 0 && <span className="ml-3 text-red-600 font-semibold">线下不足 {MIN_ONSITE} 人：{short} 队</span>}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {teams.map((t) => (
          <div key={t.code} className={`rounded-2xl bg-white border p-5 ${onsite(t) < MIN_ONSITE ? "border-red-200" : "border-gray-100"}`}>
            <div className="flex items-start justify-between gap-3 mb-1">
              <p className="font-black text-[#0f0e2a]">{t.name}</p>
              <span className="font-mono text-xs font-bold text-indigo-500">{t.code}</span>
            </div>
            <p className="text-xs text-gray-400 mb-3"><span className={onsite(t) < MIN_ONSITE ? "text-red-600 font-bold" : "text-emerald-600 font-bold"}>线下 {onsite(t)}/{MIN_ONSITE}</span> · {t.team_members.length}/3 · 创建于 {time(t.created_at)}{t.looking_for && ` · 在找：${t.looking_for}`}</p>
            <div className="space-y-1.5">
              {[...t.team_members].sort((a, b) => a.joined_at.localeCompare(b.joined_at)).map(({ registrations: m }) => (
                <div key={m.id} className="text-sm flex flex-wrap gap-x-2">
                  <span className="font-semibold">{m.name}</span>
                  {m.id === t.leader_id && <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-orange-100 text-orange-600 self-center">队长</span>}
                  <span className="text-xs text-gray-400 self-center">{roleName(m.role)} · {attendanceName(m.attendance)} · 微信 {m.wechat} · {m.code}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
        {teams.length === 0 && <p className="text-sm text-gray-400">还没有队伍</p>}
      </div>
    </>
  );
}
