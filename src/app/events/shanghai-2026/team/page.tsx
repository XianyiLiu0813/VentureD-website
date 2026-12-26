"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ATTENDANCE, MIN_ONSITE, ROLES, SKILLS } from "@/lib/hackathon";
import ParticipantShell, { inputClass, readSavedCode, saveCode } from "@/components/ParticipantShell";
import PreTeamNotice from "@/components/PreTeamNotice";
import ParticipantTicket from "@/components/ParticipantTicket";
import JoinGroupCard from "@/components/JoinGroupCard";
import ProfileEditor from "@/components/ProfileEditor";
import { Avatar, EmptySlot } from "@/components/Avatar";

type Member = { id: string; name: string; role: string | null; attendance: string | null; skills: string[]; wechat: string; intro: string | null; problem: string | null; isLeader: boolean };
type Team = { id: string; code: string; name: string; lookingFor: string | null; leaderId: string; members: Member[]; hasSubmission?: boolean };
type Me = { id: string; name: string; code: string; role: string | null; attendance: string | null };
type State = { me: Me; team: Team | null; teamsLocked?: boolean; teamLockAt?: string };

const primaryBtn = "rounded-full px-6 py-3 text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-60";
const primaryStyle = { background: "linear-gradient(135deg, #6366f1, #8b5cf6)" };
const card = "rounded-3xl bg-white border border-white shadow-2xl shadow-indigo-200/40 overflow-hidden";

export default function TeamPage() {
  const { t } = useLanguage();
  const [code, setCode] = useState(readSavedCode);
  const [state, setState] = useState<State | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [booting, setBooting] = useState(true);
  const [showTicket, setShowTicket] = useState(false);
  const [editing, setEditing] = useState(false);

  const errors: Record<string, string> = {
    INVALID_CODE: t("参赛码不对，请检查后重试", "That participant code isn't valid"),
    INVALID_TEAM_CODE: t("队伍码不对，请向队长确认", "That team code isn't valid — check with your team leader"),
    TEAM_FULL: t("这个队伍已经满 3 人了", "This team already has 3 members"),
    ALREADY_IN_TEAM: t("你已经在一个队伍里了", "You're already in a team"),
    NOT_LEADER: t("只有队长可以这样操作", "Only the team leader can do that"),
    MISSING_FIELDS: t("请填写队伍名称", "Please enter a team name"),
    LOCKED: t("作品提交已截止，队伍不能再修改", "Submissions have closed — teams can no longer change"),
    TEAM_LOCKED: t("组队已锁定。如需调整队伍，请在参赛群联系工作人员。", "Teams are locked. Ask the organizers in the WeChat group to change your team."),
    TEAM_HAS_SUBMISSION: t("你的队伍已经提交了作品，最后一位成员不能退出（否则作品会被删除）。如需调整请联系工作人员。", "Your team has a submission, so the last member can't leave (it would be deleted). Ask the organizers."),
    RATE_LIMITED: t("尝试次数太多，请 10 分钟后再试", "Too many attempts — try again in 10 minutes"),
  };

  async function call(action: string, extra: Record<string, unknown> = {}, codeOverride?: string) {
    setBusy(true);
    setError("");
    const useCode = (codeOverride ?? state?.me.code ?? code).trim();
    try {
      const res = await fetch("/api/team", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, code: useCode, ...extra }) });
      const data = await res.json();
      if (!res.ok) {
        setError(errors[data.error] ?? t("出错了，请稍后再试", "Something went wrong — try again"));
        if (data.error === "INVALID_CODE") saveCode("");
        return false;
      }
      setState(data);
      saveCode(data.me.code);
      return true;
    } catch {
      setError(t("网络出错，请稍后再试", "Network error — try again"));
      return false;
    } finally {
      setBusy(false);
    }
  }

  // Restore the saved code once on mount; call() resets error/busy state before fetching.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    (code ? call("me", {}, code) : Promise.resolve()).finally(() => setBooting(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function signOut() {
    saveCode("");
    setState(null);
    setCode("");
    setError("");
  }

  return (
    <ParticipantShell title={t("我的队伍 · 预组队", "My Team · Pre-teaming")} subtitle={t(`每队最多 3 人，至少 ${MIN_ONSITE} 人全程线下 · 用队伍码邀请队友`, `Up to 3 per team, ${MIN_ONSITE}+ on-site full-time · Invite with your team code`)}>
      <PreTeamNotice />
      {booting ? (
        <div className={`${card} p-10`}><p className="text-center text-sm text-gray-400">{t("加载中…", "Loading…")}</p></div>
      ) : !state ? (
        <CodeEntry code={code} setCode={setCode} busy={busy} error={error} onSubmit={(c) => call("me", {}, c)} />
      ) : (
        <>
          <div className="rounded-full bg-white border border-indigo-50 shadow-lg shadow-indigo-200/30 pl-2 pr-5 py-2 mb-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Avatar name={state.me.name} role={state.me.role} size={40} />
              <div className="min-w-0">
                <p className="font-bold text-[#0f0e2a] text-sm truncate">{state.me.name}</p>
                <p className="font-mono text-xs text-indigo-500">{state.me.code}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <button onClick={() => setEditing(true)} className="rounded-full bg-indigo-500 hover:bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white">{t("✎ 修改报名信息", "✎ Edit my info")}</button>
              <button onClick={() => setShowTicket(true)} className="text-xs font-bold text-indigo-600 hover:text-indigo-800">{t("参赛证", "Badge")}</button>
              <button onClick={signOut} className="text-xs font-semibold text-gray-400 hover:text-gray-600">{t("切换", "Switch")}</button>
            </div>
          </div>
          <div className={card}>
            <div className="h-2" style={{ background: "linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899, #f97316)" }} />
            <div className="p-6 sm:p-9">
              {error && <ErrorBox text={error} />}
              {(!state.me.attendance || !state.me.role) && (
                <button onClick={() => setEditing(true)} className="w-full mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-left hover:bg-amber-100/60 transition-colors">
                  <p className="text-sm font-bold text-amber-900">{t("请补充你的参与方式和战队位置", "Please add your attendance and crew seat")}</p>
                  <p className="text-xs text-amber-800/80 mt-0.5">{t("你报名时还没有这两项。补充后队伍才能正确统计线下人数 → 点这里修改", "These weren't on the form when you registered. Add them so your team's on-site count is right → edit")}</p>
                </button>
              )}
              <LockNotice locked={!!state.teamsLocked} at={state.teamLockAt} />
              {state.team ? <TeamView state={state} busy={busy} call={call} /> : <NoTeam busy={busy} call={call} locked={!!state.teamsLocked} />}
            </div>
          </div>
          <div className="mt-5"><JoinGroupCard /></div>
        </>
      )}

      {editing && state && (
        <ProfileEditor code={state.me.code} onClose={() => setEditing(false)} onSaved={() => { setEditing(false); call("me"); }} />
      )}

      {showTicket && state && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-5 bg-[#0f0e2a]/60 backdrop-blur-sm" onClick={() => setShowTicket(false)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[360px]">
            <ParticipantTicket name={state.me.name} role={state.me.role} code={state.me.code} notchColor="#2a2650" />
            <p className="text-center text-xs text-white/70 mt-4">{t("截图保存 · 点空白处关闭", "Screenshot to save · tap outside to close")}</p>
          </div>
        </div>
      )}
    </ParticipantShell>
  );
}

function ErrorBox({ text }: { text: string }) {
  return <p className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-700 mb-5">{text}</p>;
}

function CodeEntry({ code, setCode, busy, error, onSubmit }: { code: string; setCode: (c: string) => void; busy: boolean; error: string; onSubmit: (c: string) => void }) {
  const { t } = useLanguage();
  const [recovering, setRecovering] = useState(false);
  const [phone, setPhone] = useState("");
  const [wechat, setWechat] = useState("");
  const [recoverError, setRecoverError] = useState("");
  const [recoverBusy, setRecoverBusy] = useState(false);

  async function recover(e: React.FormEvent) {
    e.preventDefault();
    setRecoverError("");
    setRecoverBusy(true);
    const res = await fetch("/api/register/recover", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ phone, wechat }) }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    setRecoverBusy(false);
    if (res?.ok) {
      setCode(data.code);
      setRecovering(false);
      onSubmit(data.code);
    } else setRecoverError(t("没有找到匹配的报名记录。请确认手机号和微信号与报名时填写的一致，或在参赛群里联系工作人员。", "No matching registration. Check that your phone and WeChat ID match what you registered with, or ask the organizers in the WeChat group."));
  }

  return (
    <div className={card}>
      <div className="h-2" style={{ background: "linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899, #f97316)" }} />
      <div className="p-6 sm:p-10">
        {recovering ? (
          <form onSubmit={recover}>
            <p className="font-black text-xl text-[#0f0e2a] mb-1">{t("找回参赛码", "Recover your code")}</p>
            <p className="text-sm text-gray-500 mb-6">{t("填写报名时用的手机号和微信号", "Enter the phone number and WeChat ID you registered with")}</p>
            <div className="space-y-3 mb-4">
              <input className={inputClass} type="tel" placeholder={t("手机号", "Phone")} value={phone} onChange={(e) => setPhone(e.target.value)} required />
              <input className={inputClass} placeholder={t("微信号", "WeChat ID")} value={wechat} onChange={(e) => setWechat(e.target.value)} required />
            </div>
            {recoverError && <ErrorBox text={recoverError} />}
            <button disabled={recoverBusy} className={`${primaryBtn} w-full`} style={primaryStyle}>{recoverBusy ? t("查询中…", "Checking…") : t("找回", "Recover")}</button>
            <button type="button" onClick={() => setRecovering(false)} className="mt-4 w-full text-xs font-semibold text-gray-400 hover:text-gray-600">← {t("返回输入参赛码", "Back to code entry")}</button>
          </form>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); onSubmit(code); }}>
            <p className="font-black text-xl text-[#0f0e2a] mb-1">{t("输入你的参赛码", "Enter your participant code")}</p>
            <p className="text-sm text-gray-500 mb-6">{t("报名成功后参赛证上的那个码，格式像 VD-XXXXX", "The code on your badge, like VD-XXXXX")}</p>
            <input className={`${inputClass} font-mono uppercase text-lg tracking-widest mb-4`} placeholder="VD-XXXXX" value={code} onChange={(e) => setCode(e.target.value)} required autoFocus />
            {error && <ErrorBox text={error} />}
            <button disabled={busy} className={`${primaryBtn} w-full`} style={primaryStyle}>{busy ? t("查询中…", "Checking…") : t("继续", "Continue")}</button>
            <div className="mt-5 flex items-center justify-center gap-4 text-xs">
              <button type="button" onClick={() => setRecovering(true)} className="font-semibold text-indigo-500 hover:text-indigo-700">{t("忘了参赛码？", "Forgot your code?")}</button>
              <span className="text-gray-200">|</span>
              <Link href="/events/shanghai-2026/register" className="font-semibold text-indigo-500 hover:text-indigo-700">{t("还没报名，去报名", "Not registered yet")}</Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

type Call = (action: string, extra?: Record<string, unknown>) => Promise<boolean>;

function LockNotice({ locked, at }: { locked: boolean; at?: string }) {
  const { t } = useLanguage();
  if (!at) return null;
  const when = new Date(at).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false });
  return (
    <p className={`mb-6 rounded-xl px-4 py-3 text-xs leading-relaxed ${locked ? "bg-gray-100 text-gray-700" : "bg-indigo-50 text-indigo-800"}`}>
      {locked
        ? t(`组队已于 ${when} 锁定。如需调整队伍，请在参赛群联系工作人员。`, `Teams locked at ${when} (Beijing). Ask the organizers in the WeChat group for changes.`)
        : t(`组队将于 ${when}（北京时间）锁定，锁定前可以自由建队、加入和退出；之后如需调整请联系工作人员。`, `Teams lock at ${when} (Beijing). Until then you can freely create, join and leave; after that, ask the organizers.`)}
    </p>
  );
}

function NoTeam({ busy, call, locked }: { busy: boolean; call: Call; locked: boolean }) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [lookingFor, setLookingFor] = useState("");
  const [teamCode, setTeamCode] = useState("");

  if (locked) {
    return (
      <div className="flex items-center gap-5">
        <img src="/images/mascot/mascot-boba.png" alt="D-Dog" className="h-24 w-auto drop-shadow-lg shrink-0" />
        <div>
          <p className="font-black text-xl text-[#0f0e2a]">{t("你还没有队伍", "You're not in a team")}</p>
          <p className="text-sm text-gray-500 mt-1 leading-relaxed">{t("组队已经锁定。请在参赛群联系工作人员，我们会帮你安排队伍。", "Teams are locked. Contact the organizers in the WeChat group and we'll place you in a team.")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-5">
        <img src="/images/mascot/mascot-boba.png" alt="D-Dog" className="h-24 w-auto drop-shadow-lg shrink-0" />
        <div>
          <p className="font-black text-xl text-[#0f0e2a]">{t("你还没有队伍", "You're not in a team yet")}</p>
          <p className="text-sm text-gray-500 mt-1 leading-relaxed">
            {t("自己建一个，或者用队友给你的队伍码加入。还没想好？先去", "Start one, or join with a teammate's code. Not sure yet? Browse the")}{" "}
            <Link href="/events/shanghai-2026/teammates" className="text-indigo-500 font-semibold">{t("找队友广场", "Find Teammates board")}</Link>{t("逛逛。", ".")}
          </p>
        </div>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); call("join", { teamCode }); }} className="rounded-2xl p-6" style={{ background: "linear-gradient(135deg, #f5f3ff, #ede8ff)" }}>
        <p className="font-black text-[#0f0e2a] mb-1">{t("加入队伍", "Join a team")}</p>
        <p className="text-xs text-indigo-400 mb-4">{t("向队长要队伍码，格式像 T-XXXXX", "Ask your leader for the team code, like T-XXXXX")}</p>
        <div className="flex gap-3">
          <input className={`${inputClass} font-mono uppercase tracking-widest`} placeholder="T-XXXXX" value={teamCode} onChange={(e) => setTeamCode(e.target.value)} required />
          <button disabled={busy} className={`${primaryBtn} shrink-0`} style={primaryStyle}>{t("加入", "Join")}</button>
        </div>
      </form>

      <form onSubmit={(e) => { e.preventDefault(); call("create", { name, lookingFor }); }} className="rounded-2xl border border-orange-100 p-6 space-y-4" style={{ background: "linear-gradient(135deg, #fffaf5, #fff7ed)" }}>
        <div>
          <p className="font-black text-[#0f0e2a] mb-1">{t("创建队伍", "Create a team")}</p>
          <p className="text-xs text-orange-400">{t("你会成为队长，拿到一个队伍码发给队友", "You'll be the leader and get a team code to share")}</p>
        </div>
        <input className={inputClass} placeholder={t("队伍名称", "Team name")} maxLength={30} value={name} onChange={(e) => setName(e.target.value)} required />
        <input className={inputClass} placeholder={t("还在找什么样的队友？（选填，会显示在广场上）", "Who are you looking for? (optional, shown on the board)")} maxLength={120}
          value={lookingFor} onChange={(e) => setLookingFor(e.target.value)} />
        <button disabled={busy} className={`${primaryBtn} w-full`} style={{ background: "linear-gradient(135deg, #f97316, #ea580c)" }}>{t("创建队伍", "Create team")}</button>
      </form>
    </div>
  );
}

function TeamView({ state, busy, call }: { state: State; busy: boolean; call: Call }) {
  const { t } = useLanguage();
  const team = state.team!;
  const isLeader = team.leaderId === state.me.id;
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(team.name);
  const [lookingFor, setLookingFor] = useState(team.lookingFor ?? "");
  const [copied, setCopied] = useState(false);

  const roleLabel = (v: string | null) => { const r = ROLES.find((x) => x.value === v); return r ? `${r.name} · ${t(r.zh, r.en)}` : t("参赛者", "Participant"); };
  const skillLabel = (v: string) => { const s = SKILLS.find((x) => x.value === v); return s ? t(s.zh, s.en) : v; };
  const attendanceLabel = (v: string | null) => { const a = ATTENDANCE.find((x) => x.value === v); return a ? t(a.zh, a.en) : t("未填参与方式", "Attendance not set"); };
  const open = 3 - team.members.length;
  const onsite = team.members.filter((m) => m.attendance === "full").length;
  const onsiteOk = onsite >= MIN_ONSITE;

  return (
    <div className="space-y-7">
      {editing ? (
        <form onSubmit={async (e) => { e.preventDefault(); if (await call("update", { name, lookingFor })) setEditing(false); }} className="space-y-3">
          <input className={inputClass} maxLength={30} value={name} onChange={(e) => setName(e.target.value)} required />
          <input className={inputClass} maxLength={120} placeholder={t("还在找什么样的队友？", "Who are you looking for?")} value={lookingFor} onChange={(e) => setLookingFor(e.target.value)} />
          <div className="flex gap-2">
            <button disabled={busy} className={primaryBtn} style={primaryStyle}>{t("保存", "Save")}</button>
            <button type="button" onClick={() => setEditing(false)} className="rounded-full px-6 py-3 text-sm font-semibold text-gray-500 hover:bg-gray-50">{t("取消", "Cancel")}</button>
          </div>
        </form>
      ) : (
        <div className="text-center">
          <div className="flex justify-center -space-x-3 mb-5">
            {team.members.map((m) => <Avatar key={m.id} name={m.name} role={m.role} size={64} />)}
            {Array.from({ length: open }, (_, i) => <EmptySlot key={i} size={64} />)}
          </div>
          <p className="font-black text-3xl text-[#0f0e2a]">{team.name}</p>
          <p className="text-sm text-gray-500 mt-2">
            {open > 0 ? t(`还能再加 ${open} 人`, `${open} spot${open > 1 ? "s" : ""} open`) : t("队伍已满员", "Team is full")}
            {team.lookingFor && <> · {t("在找：", "Looking for: ")}{team.lookingFor}</>}
          </p>
          {isLeader && <button onClick={() => setEditing(true)} className="mt-2 text-xs font-semibold text-indigo-500 hover:text-indigo-700">{t("编辑队名和招募需求", "Edit name & needs")}</button>}
        </div>
      )}

      <div className={`rounded-2xl border px-5 py-4 flex items-start gap-3 ${onsiteOk ? "border-emerald-100 bg-emerald-50/60" : "border-amber-200 bg-amber-50"}`}>
        <span className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black text-white shrink-0 ${onsiteOk ? "bg-emerald-500" : "bg-amber-500"}`}>{onsiteOk ? "✓" : "!"}</span>
        <div>
          <p className={`text-sm font-bold ${onsiteOk ? "text-emerald-800" : "text-amber-900"}`}>
            {t(`全程线下成员 ${onsite}/${MIN_ONSITE}`, `Full-time on-site members ${onsite}/${MIN_ONSITE}`)}
          </p>
          <p className={`text-xs mt-0.5 leading-relaxed ${onsiteOk ? "text-emerald-700/80" : "text-amber-800/80"}`}>
            {onsiteOk
              ? t("已满足：1 月 19–21 日至少 2 人同时在上海现场。", "Requirement met: at least 2 members on-site in Shanghai together for Jan 19–21.")
              : t(`每支队伍需要至少 ${MIN_ONSITE} 人全程在上海现场，还差 ${MIN_ONSITE - onsite} 人。可以去找队友广场找「全程线下」的队友。`, `Each team needs ${MIN_ONSITE} members on-site full-time — ${MIN_ONSITE - onsite} more needed. Look for "on-site, all 3 days" people on the board.`)}
          </p>
        </div>
      </div>

      <div className="relative rounded-2xl overflow-hidden px-6 py-6 flex flex-wrap items-center justify-between gap-4"
        style={{ background: "radial-gradient(120% 140% at 100% 0%, #4c3bd1 0%, #1f1a78 50%, #0c0b26 100%)" }}>
        <div>
          <p className="text-xs text-white/50 font-semibold mb-1">{t("队伍码 · 发给队友，他们用它加入", "Team code · share it so teammates can join")}</p>
          <p className="font-black text-3xl text-white tracking-[0.14em]" style={{ fontVariantNumeric: "tabular-nums", textShadow: "0 0 24px rgba(139,92,246,0.6)" }}>{team.code}</p>
        </div>
        <button onClick={() => { navigator.clipboard.writeText(team.code); setCopied(true); }} className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-indigo-700 shadow hover:shadow-lg">
          {copied ? t("已复制 ✓", "Copied ✓") : t("复制队伍码", "Copy code")}
        </button>
      </div>

      <div>
        <p className="text-sm font-bold text-[#0f0e2a] mb-3">
          {t("成员", "Members")} <span className="text-indigo-500" style={{ fontVariantNumeric: "tabular-nums" }}>{team.members.length}/3</span>
        </p>
        <div className="space-y-2.5">
          {team.members.map((m) => (
            <div key={m.id} className="rounded-2xl border border-gray-100 px-4 py-3 hover:border-indigo-100 transition-colors">
             <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Avatar name={m.name} role={m.role} size={40} />
                <div className="min-w-0">
                  <p className="font-bold text-[#0f0e2a] text-sm">
                    {m.name}
                    {m.isLeader && <span className="ml-2 text-[10px] font-black px-2 py-0.5 rounded-full bg-orange-100 text-orange-600">{t("队长", "Leader")}</span>}
                    {m.id === state.me.id && <span className="ml-1.5 text-[10px] font-semibold text-gray-400">{t("（你）", "(you)")}</span>}
                  </p>
                  <p className="text-xs text-gray-400 truncate">
                    <span className={m.attendance === "full" ? "text-emerald-600 font-semibold" : ""}>{attendanceLabel(m.attendance)}</span> · {roleLabel(m.role)}{m.skills.length > 0 && ` · ${m.skills.map(skillLabel).join(" / ")}`} · {t("微信", "WeChat")} <span className="text-gray-600 font-medium">{m.wechat}</span>
                  </p>
                </div>
              </div>
              {isLeader && m.id !== state.me.id && !state.teamsLocked && (
                <button disabled={busy} onClick={() => confirm(t(`确定把 ${m.name} 移出队伍？`, `Remove ${m.name} from the team?`)) && call("remove", { memberId: m.id })}
                  className="text-xs font-semibold text-gray-400 hover:text-red-600 shrink-0">{t("移出", "Remove")}</button>
              )}
             </div>
             {(m.intro || m.problem) && (
               <div className="mt-2.5 pl-[52px] space-y-1.5 text-xs leading-relaxed">
                 {m.intro && <p className="text-gray-600">{m.intro}</p>}
                 {m.problem && <p className="text-indigo-900 rounded-lg bg-indigo-50/70 px-3 py-2"><span className="font-bold text-indigo-400">{t("想解决的问题：", "Problem: ")}</span>{m.problem}</p>}
               </div>
             )}
            </div>
          ))}
          {open > 0 && (
            <Link href="/events/shanghai-2026/teammates" className="flex items-center gap-3 rounded-2xl border-2 border-dashed border-indigo-100 px-4 py-3 hover:border-indigo-200 hover:bg-indigo-50/40 transition-all">
              <EmptySlot size={40} />
              <span className="text-xs text-indigo-500 font-semibold">
                {t("你的队伍正在找队友广场上招募 · 去广场看看合适的人 →", "Your team is listed on the board · Find people there →")}
              </span>
            </Link>
          )}
        </div>
      </div>

      {!state.teamsLocked && !(team.members.length === 1 && team.hasSubmission) && (
      <div className="pt-5 border-t border-gray-100 flex justify-end">
        <button disabled={busy}
          onClick={() => confirm(team.members.length === 1
            ? t("你是唯一的成员，退出后队伍会解散。确定吗？", "You're the only member — leaving will delete the team. Continue?")
            : isLeader ? t("退出后队长会交给下一位成员。确定吗？", "Leadership will pass to the next member. Continue?")
            : t("确定退出队伍？", "Leave this team?")) && call("leave")}
          className="text-xs font-semibold text-gray-400 hover:text-red-600">
          {t("退出队伍", "Leave team")}
        </button>
      </div>
      )}
    </div>
  );
}
