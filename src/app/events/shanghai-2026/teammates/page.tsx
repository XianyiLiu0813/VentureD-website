"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ATTENDANCE, MIN_ONSITE, ROLES, SKILLS } from "@/lib/hackathon";
import ParticipantShell, { inputClass, readSavedCode, saveCode } from "@/components/ParticipantShell";
import PreTeamNotice from "@/components/PreTeamNotice";
import { Avatar, EmptySlot, roleColor } from "@/components/Avatar";

type Person = { id: string; name: string; role: string | null; crew: string | null; attendance: string | null; major: string | null; skills: string[]; skillsOther?: string | null; intro: string | null; problem: string | null; canContact: boolean };
type TeamCard = { id: string; name: string; lookingFor: string | null; leaderId: string; canContact: boolean; onsite: number; members: { name: string; role: string | null; attendance: string | null; skills: string[] }[] };
type Data = { stats: { registered: number; teams: number }; people: Person[]; teams: TeamCard[] };
type Target = { id: string; label: string };

export default function TeammatesPage() {
  const { t } = useLanguage();
  const [data, setData] = useState<Data | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [tab, setTab] = useState<"people" | "teams">("people");
  const [role, setRole] = useState("");
  const [skill, setSkill] = useState("");
  const [target, setTarget] = useState<Target | null>(null);

  const roleLabel = (v: string | null) => { const r = ROLES.find((x) => x.value === v); return r ? r.name : t("参赛者", "Participant"); };
  const skillLabel = (v: string) => { const s = SKILLS.find((x) => x.value === v); return s ? t(s.zh, s.en) : v; };
  const attendanceLabel = (v: string) => { const a = ATTENDANCE.find((x) => x.value === v); return a ? t(a.zh, a.en) : v; };

  useEffect(() => {
    fetch("/api/square").then((r) => (r.ok ? r.json() : Promise.reject())).then(setData).catch(() => setLoadError(true));
  }, []);

  const people = useMemo(
    () => (data?.people ?? []).filter((p) => (!role || p.role === role) && (!skill || p.skills.includes(skill))),
    [data, role, skill]
  );
  const teams = useMemo(
    () => (data?.teams ?? []).filter((tm) => (!role || tm.members.some((m) => m.role === role)) && (!skill || tm.members.some((m) => m.skills.includes(skill)))),
    [data, role, skill]
  );

  const chip = (active: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${active ? "border-transparent text-white shadow-md shadow-indigo-200" : "border-gray-200 bg-white text-gray-600 hover:border-indigo-200"}`;
  const chipStyle = (active: boolean) => (active ? { background: "linear-gradient(135deg, #6366f1, #8b5cf6)" } : undefined);

  return (
    <ParticipantShell wide title={t("找队友广场 · 预组队", "Find Teammates · Pre-teaming")}
      subtitle={t(`每队最多 3 人，至少 ${MIN_ONSITE} 人全程线下 · 先在这里认识彼此，再用队伍码组队`, `Up to 3 per team, ${MIN_ONSITE}+ on-site full-time · Meet here, then team up`)}>
      <PreTeamNotice />

      <div className="rounded-3xl bg-white border border-indigo-50 shadow-2xl shadow-indigo-200/40 overflow-hidden mb-8">
        <div className="grid grid-cols-3 divide-x divide-indigo-50 border-b border-indigo-50">
          {[
            { n: data?.stats.registered, l: t("已报名", "Registered") },
            { n: data?.people.length, l: t("正在找队伍", "Looking for a team") },
            { n: data?.stats.teams, l: t("支队伍", "Teams formed") },
          ].map((s) => (
            <div key={s.l} className="py-5 text-center">
              <p className="font-black text-3xl text-[#4338ca]" style={{ fontVariantNumeric: "tabular-nums" }}>{s.n ?? "–"}</p>
              <p className="text-xs text-gray-400 font-semibold mt-1">{s.l}</p>
            </div>
          ))}
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div className="inline-flex rounded-full bg-indigo-50 p-1">
              {([
                ["people", t("在找队伍的人", "People looking"), data?.people.length],
                ["teams", t("招募中的队伍", "Teams recruiting"), data?.teams.length],
              ] as const).map(([key, label, n]) => (
                <button key={key} onClick={() => setTab(key)}
                  className={`rounded-full px-5 py-2 text-sm font-bold transition-all ${tab === key ? "bg-white text-indigo-700 shadow" : "text-indigo-400 hover:text-indigo-600"}`}>
                  {label}{n !== undefined && <span className="ml-1.5 text-xs opacity-70">{n}</span>}
                </button>
              ))}
            </div>
            <Link href="/events/shanghai-2026/team" className="rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-200 hover:opacity-90 transition-all"
              style={{ background: "linear-gradient(135deg, #f97316, #ea580c)" }}>
              {t("创建 / 加入队伍", "Create / join a team")} →
            </Link>
          </div>
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-gray-400 w-12 shrink-0">{t("位置", "Seat")}</span>
              <button className={chip(!role)} style={chipStyle(!role)} onClick={() => setRole("")}>{t("全部", "All")}</button>
              {ROLES.map((r) => (
                <button key={r.value} className={chip(role === r.value)} style={chipStyle(role === r.value)} onClick={() => setRole(role === r.value ? "" : r.value)}>{r.name} · {t(r.zh, r.en)}</button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-gray-400 w-12 shrink-0">{t("技能", "Skill")}</span>
              <button className={chip(!skill)} style={chipStyle(!skill)} onClick={() => setSkill("")}>{t("全部", "All")}</button>
              {SKILLS.map((s) => (
                <button key={s.value} className={chip(skill === s.value)} style={chipStyle(skill === s.value)} onClick={() => setSkill(skill === s.value ? "" : s.value)}>{t(s.zh, s.en)}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {loadError && <p className="text-center text-sm text-red-600 py-10">{t("加载失败，请刷新重试", "Couldn't load — please refresh")}</p>}
      {!data && !loadError && <p className="text-center text-sm text-gray-400 py-16">{t("加载中…", "Loading…")}</p>}

      {data && tab === "people" && (
        people.length === 0 ? <Empty text={t("暂时还没有符合条件的人，换个筛选条件，或者先建队等人来", "No one matches yet — try another filter, or start a team")} /> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {people.map((p) => (
              <div key={p.id} className="group relative rounded-2xl bg-white border border-gray-100 overflow-hidden flex flex-col hover:shadow-xl hover:-translate-y-1 hover:border-indigo-100 transition-all duration-300">
                <div className="h-16" style={{ background: `linear-gradient(135deg, ${roleColor(p.role)}22, ${roleColor(p.role)}08)` }} />
                <div className="px-6 pb-6 -mt-8 flex flex-col flex-1">
                  <div className="flex items-end justify-between gap-3 mb-3">
                    <Avatar name={p.name} role={p.role} size={60} />
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full mb-1" style={{ background: `${roleColor(p.role)}14`, color: roleColor(p.role) }}>
                      {roleLabel(p.role)}
                    </span>
                  </div>
                  <p className="font-black text-[#0f0e2a] text-lg leading-tight">{p.name}</p>
                  {p.major && <p className="text-xs text-gray-400 mt-0.5">{p.major}</p>}
                  {p.attendance && <AttendanceChip value={p.attendance} />}
                  {p.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {p.skills.map((s) => <span key={s} className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600">{s === "other" && p.skillsOther ? p.skillsOther : skillLabel(s)}</span>)}
                    </div>
                  )}
                  <p className="text-sm text-gray-600 leading-relaxed mt-3">{p.intro || <span className="text-gray-300">{t("还没写自我介绍", "No intro yet")}</span>}</p>
                  <div className="flex-1 mt-3 mb-4">
                    {p.problem && (
                      <div className="rounded-xl px-4 py-3" style={{ background: "linear-gradient(135deg, #f5f3ff, #eef2ff)" }}>
                        <p className="text-[10px] font-black tracking-widest text-indigo-400 uppercase mb-1">{t("想解决的问题", "Problem I want to solve")}</p>
                        <p className="text-sm text-indigo-950 leading-relaxed line-clamp-5">{p.problem}</p>
                      </div>
                    )}
                  </div>
                  {p.crew === "duo" && <p className="text-[11px] text-gray-400 mb-3">{t("DUO · 已有两人，还缺一位", "DUO · two of them, looking for one more")}</p>}
                  {p.crew === "full" && <p className="text-[11px] text-gray-400 mb-3">{t("FULL CREW · 报名时已是完整三人队", "FULL CREW · signed up as a full team")}</p>}
                  <ContactButton enabled={p.canContact} onClick={() => setTarget({ id: p.id, label: p.name })} />
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {data && tab === "teams" && (
        teams.length === 0 ? <Empty text={t("暂时还没有招募中的队伍，你可以第一个建队", "No teams recruiting yet — be the first to start one")} /> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {teams.map((tm) => (
              <div key={tm.id} className="rounded-2xl bg-white border border-gray-100 overflow-hidden flex flex-col hover:shadow-xl hover:-translate-y-1 hover:border-indigo-100 transition-all duration-300">
                <div className="h-2" style={{ background: "linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899)" }} />
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <p className="font-black text-[#0f0e2a] text-lg leading-tight">{tm.name}</p>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <span className="text-[11px] font-black px-2.5 py-1 rounded-full bg-orange-50 text-orange-600">
                        {t(`缺 ${3 - tm.members.length} 人`, `${3 - tm.members.length} open`)}
                      </span>
                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${tm.onsite >= MIN_ONSITE ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-700"}`}>
                        {t(`线下 ${tm.onsite}/${MIN_ONSITE}`, `On-site ${tm.onsite}/${MIN_ONSITE}`)}
                      </span>
                    </div>
                  </div>
                  <div className="flex -space-x-2 mb-4">
                    {tm.members.map((m, i) => <Avatar key={i} name={m.name} role={m.role} size={46} />)}
                    {Array.from({ length: 3 - tm.members.length }, (_, i) => <EmptySlot key={`e${i}`} size={46} />)}
                  </div>
                  <div className="space-y-1.5 mb-4">
                    {tm.members.map((m, i) => (
                      <p key={i} className="text-xs text-gray-500">
                        <span className="font-semibold text-gray-700">{m.name}</span> · {roleLabel(m.role)}{m.attendance && ` · ${attendanceLabel(m.attendance)}`}{m.skills.length > 0 && ` · ${m.skills.map(skillLabel).join(" / ")}`}
                      </p>
                    ))}
                  </div>
                  <div className="rounded-xl px-4 py-3 mb-4 flex-1" style={{ background: "linear-gradient(135deg, #fff7ed, #ffedd5)" }}>
                    <p className="text-[10px] font-black tracking-widest text-orange-400 uppercase mb-1">{t("在找", "Looking for")}</p>
                    <p className="text-sm text-orange-900">{tm.lookingFor || t("队长没写具体要求，欢迎直接聊", "No specifics — just reach out")}</p>
                  </div>
                  <ContactButton enabled={tm.canContact} label={t("联系队长", "Contact leader")} onClick={() => setTarget({ id: tm.leaderId, label: tm.name })} />
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {target && <ContactModal target={target} onClose={() => setTarget(null)} />}
    </ParticipantShell>
  );
}

function AttendanceChip({ value }: { value: string }) {
  const { t } = useLanguage();
  const a = ATTENDANCE.find((x) => x.value === value);
  if (!a) return null;
  const full = value === "full";
  return (
    <span className={`self-start mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full ${full ? "bg-emerald-50 text-emerald-700" : "bg-gray-100 text-gray-500"}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${full ? "bg-emerald-500" : "bg-gray-400"}`} />
      {t(a.zh, a.en)}
    </span>
  );
}

function Empty({ text }: { text: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-indigo-200 bg-white/70 py-12 px-6 text-center">
      <img src="/images/mascot/mascot-peace.png" alt="D-Dog" className="h-32 w-auto mx-auto mb-4 drop-shadow-lg" />
      <p className="text-sm text-gray-500 max-w-xs mx-auto">{text}</p>
    </div>
  );
}

function ContactButton({ enabled, label, onClick }: { enabled: boolean; label?: string; onClick: () => void }) {
  const { t } = useLanguage();
  if (!enabled) return <p className="text-xs text-gray-400 text-center py-2.5 rounded-full bg-gray-50">{t("TA 没有公开微信，可在参赛群里找 TA", "WeChat not shared — find them in the group")}</p>;
  return (
    <button onClick={onClick} className="w-full rounded-full py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-200 hover:opacity-90 transition-all"
      style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
      {label ?? t("联系 TA", "Contact")}
    </button>
  );
}

function ContactModal({ target, onClose }: { target: Target; onClose: () => void }) {
  const { t } = useLanguage();
  const [code, setCode] = useState(readSavedCode);
  const [wechat, setWechat] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function reveal(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await fetch("/api/square/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code, targetId: target.id }) }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    setLoading(false);
    if (res?.ok) {
      saveCode(code.trim().toUpperCase());
      setWechat(data.wechat);
    } else if (data.error === "INVALID_CODE") setError(t("参赛码不对，请检查后重试", "That participant code isn't valid"));
    else if (data.error === "HIDDEN") setError(t("对方已关闭微信公开", "They've chosen not to share their WeChat"));
    else setError(t("出错了，请稍后再试", "Something went wrong — try again"));
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-5 bg-[#0f0e2a]/55 backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-sm rounded-3xl bg-white overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="h-2" style={{ background: "linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899)" }} />
        <div className="p-7">
          <p className="font-black text-lg text-[#0f0e2a] mb-1">{t("联系", "Contact")} {target.label}</p>
          {wechat ? (
            <>
              <p className="text-sm text-gray-500 mb-4">{t("TA 的微信号", "Their WeChat ID")}</p>
              <div className="rounded-2xl px-4 py-5 text-center font-black text-xl text-indigo-700 break-all mb-3" style={{ background: "linear-gradient(135deg, #f5f3ff, #ede8ff)" }}>{wechat}</div>
              <button onClick={() => { navigator.clipboard.writeText(wechat); setCopied(true); }} className="w-full rounded-full py-2.5 text-sm font-bold text-white mb-2" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
                {copied ? t("已复制 ✓", "Copied ✓") : t("复制微信号", "Copy WeChat ID")}
              </button>
              <p className="text-xs text-gray-400 text-center">{t("加好友时说明来自 VentureD 找队友广场", "Mention VentureD Find Teammates when adding them")}</p>
            </>
          ) : (
            <form onSubmit={reveal}>
              <p className="text-sm text-gray-500 mb-4">{t("输入你的参赛码查看微信号。只有已报名的参赛者能看到。", "Enter your participant code to see their WeChat. Only registered participants can.")}</p>
              <input className={`${inputClass} font-mono uppercase mb-3`} placeholder="VD-XXXXX" value={code} onChange={(e) => setCode(e.target.value)} required autoFocus />
              {error && <p className="text-sm text-red-600 mb-3">{error}</p>}
              <button disabled={loading} className="w-full rounded-full py-2.5 text-sm font-bold text-white disabled:opacity-60" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
                {loading ? t("查询中…", "Checking…") : t("查看微信号", "Show WeChat")}
              </button>
              <p className="text-xs text-gray-400 text-center mt-3">
                {t("还没报名？", "Not registered?")} <Link href="/events/shanghai-2026/register" className="text-indigo-500 font-semibold">{t("去报名", "Register")}</Link>
                {" · "}<Link href="/events/shanghai-2026/team" className="text-indigo-500 font-semibold">{t("忘了参赛码", "Forgot code")}</Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
