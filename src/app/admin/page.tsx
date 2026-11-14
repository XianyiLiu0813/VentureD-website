"use client";
import { useEffect, useMemo, useState } from "react";
import { IDENTITIES, SKILLS } from "@/lib/hackathon";

type Registration = {
  code: string;
  name: string;
  wechat: string;
  phone: string;
  identity: string;
  organization: string;
  major: string | null;
  skills: string[];
  has_team: boolean;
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
  team_members: { joined_at: string; registrations: { id: string; code: string; name: string; wechat: string; phone: string; identity: string } }[];
};

const identityLabel =(v: string) => IDENTITIES.find((i) => i.value === v)?.zh ?? v;
const skillLabels = (vs: string[]) => vs.map((v) => SKILLS.find((s) => s.value === v)?.zh ?? v).join("、");
const time = (iso: string) => new Date(iso).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai", hour12: false });

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [rows, setRows] = useState<Registration[] | null>(null);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [teams, setTeams] = useState<AdminTeam[]>([]);
  const [tab, setTab] = useState<"registrations" | "teams">("registrations");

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
    const header = ["参赛码", "姓名", "微信号", "手机号", "身份", "学校/公司", "专业/方向", "技能", "已有队伍", "自我介绍", "上广场", "公开微信", "报名时间"];
    const lines = rows.map((r) => [
      r.code, r.name, r.wechat, r.phone, identityLabel(r.identity), r.organization, r.major ?? "", skillLabels(r.skills),
      r.has_team ? "是" : "否", r.intro ?? "", r.show_in_square ? "是" : "否", r.show_wechat ? "是" : "否", time(r.created_at),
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

  const counts = IDENTITIES.map((i) => ({ label: i.zh, n: rows.filter((r) => r.identity === i.value).length }));

  return (
    <div className="bg-[#faf9ff] min-h-screen px-5 py-10">
      <div className="max-w-7xl mx-auto">
        <div className="inline-flex rounded-full bg-indigo-50 p-1 mb-6">
          {([["registrations", `报名名单 ${rows.length}`], ["teams", `队伍 ${teams.length}`]] as const).map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)}
              className={`rounded-full px-5 py-2 text-sm font-bold transition-all ${tab === key ? "bg-white text-indigo-700 shadow" : "text-indigo-400"}`}>{label}</button>
          ))}
        </div>

        {tab === "teams" ? <TeamsTable teams={teams} registrations={rows} /> : <>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h1 className="font-black text-2xl text-[#0f0e2a]">报名名单</h1>
            <p className="text-sm text-gray-500 mt-1">
              共 <span className="font-bold text-indigo-600">{rows.length}</span> 人
              {counts.map((c) => <span key={c.label} className="ml-3">{c.label} {c.n}</span>)}
            </p>
          </div>
          <div className="flex gap-3">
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
                {["参赛码", "姓名", "微信号", "手机号", "身份", "学校/公司", "技能", "队伍", "自我介绍", "报名时间"].map((h) => (
                  <th key={h} className="px-4 py-3 font-semibold whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.code} className="border-t border-gray-50 align-top">
                  <td className="px-4 py-3 font-mono font-bold text-indigo-600 whitespace-nowrap">{r.code}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{r.name}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{r.wechat}</td>
                  <td className="px-4 py-3 whitespace-nowrap" style={{ fontVariantNumeric: "tabular-nums" }}>{r.phone}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{identityLabel(r.identity)}</td>
                  <td className="px-4 py-3">{r.organization}{r.major && <span className="block text-xs text-gray-400">{r.major}</span>}</td>
                  <td className="px-4 py-3 text-xs text-gray-600">{skillLabels(r.skills)}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{r.has_team ? "已有" : "未组队"}</td>
                  <td className="px-4 py-3 text-xs text-gray-600 min-w-[200px]">{r.intro}</td>
                  <td className="px-4 py-3 text-xs text-gray-400 whitespace-nowrap">{time(r.created_at)}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={10} className="px-4 py-12 text-center text-gray-400">{rows.length ? "没有匹配的结果" : "还没有人报名"}</td></tr>
              )}
            </tbody>
          </table>
        </div>
        </>}
      </div>
    </div>
  );
}

function TeamsTable({ teams, registrations }: { teams: AdminTeam[]; registrations: Registration[] }) {
  const inTeam = new Set(teams.flatMap((t) => t.team_members.map((m) => m.registrations.code)));
  const solo = registrations.filter((r) => !inTeam.has(r.code)).length;
  const sizes = [1, 2, 3].map((n) => teams.filter((t) => t.team_members.length === n).length);

  return (
    <>
      <div className="mb-6">
        <h1 className="font-black text-2xl text-[#0f0e2a]">队伍</h1>
        <p className="text-sm text-gray-500 mt-1">
          共 <span className="font-bold text-indigo-600">{teams.length}</span> 队
          <span className="ml-3">1 人 {sizes[0]}</span><span className="ml-3">2 人 {sizes[1]}</span><span className="ml-3">3 人 {sizes[2]}</span>
          <span className="ml-3">尚未组队 {solo} 人</span>
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {teams.map((t) => (
          <div key={t.code} className="rounded-2xl bg-white border border-gray-100 p-5">
            <div className="flex items-start justify-between gap-3 mb-1">
              <p className="font-black text-[#0f0e2a]">{t.name}</p>
              <span className="font-mono text-xs font-bold text-indigo-500">{t.code}</span>
            </div>
            <p className="text-xs text-gray-400 mb-3">{t.team_members.length}/3 · 创建于 {time(t.created_at)}{t.looking_for && ` · 在找：${t.looking_for}`}</p>
            <div className="space-y-1.5">
              {[...t.team_members].sort((a, b) => a.joined_at.localeCompare(b.joined_at)).map(({ registrations: m }) => (
                <div key={m.id} className="text-sm flex flex-wrap gap-x-2">
                  <span className="font-semibold">{m.name}</span>
                  {m.id === t.leader_id && <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-orange-100 text-orange-600 self-center">队长</span>}
                  <span className="text-xs text-gray-400 self-center">{identityLabel(m.identity)} · 微信 {m.wechat} · {m.code}</span>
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
