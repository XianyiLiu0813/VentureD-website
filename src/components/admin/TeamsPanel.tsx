"use client";
import { useEffect, useState } from "react";
import { ATTENDANCE, MIN_ONSITE, ROLES } from "@/lib/hackathon";

export type AdminTeam = {
  code: string;
  name: string;
  looking_for: string | null;
  leader_id: string;
  created_at: string;
  team_members: { joined_at: string; registrations: { id: string; code: string; name: string; wechat: string; phone: string; role: string | null; attendance: string | null } }[];
};

const time = (iso: string) => new Date(iso).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai", hour12: false });
const toLocalInput = (iso: string) => new Date(new Date(iso).getTime() + 8 * 3600_000).toISOString().slice(0, 16);
const roleName = (v: string | null) => ROLES.find((r) => r.value === v)?.name ?? "—";
const attendanceName = (v: string | null) => ATTENDANCE.find((a) => a.value === v)?.zh ?? "—";

const ERRORS: Record<string, string> = {
  LAST_MEMBER: "这是队伍里最后一个人，不能移出。要整个队伍不要了，请用「解散队伍」。",
  ALREADY_IN_TEAM: "这个人已经在别的队伍里了，请先把 TA 从原队伍移出。",
  TEAM_FULL: "这个队伍已经满 3 人了。",
  NOT_FOUND: "参赛码或队伍码不存在，请检查。",
  TEAM_HAS_SUBMISSION: "这个队伍已经提交过作品，不能这样删除。确实要删，请先「解散队伍」（作品会一起删除）。",
};

export default function TeamsPanel({ teams, unassigned, password, onChanged }: { teams: AdminTeam[]; unassigned: number; password: string; onChanged: () => void }) {
  const [note, setNote] = useState("");
  const [lockAt, setLockAt] = useState<{ iso: string; locked: boolean } | null>(null);
  const [lockInput, setLockInput] = useState("");
  const [adding, setAdding] = useState<Record<string, string>>({});
  const headers = { "x-admin-password": password, "Content-Type": "application/json" };

  useEffect(() => {
    fetch("/api/admin/submissions", { headers: { "x-admin-password": password } })
      .then((r) => r.json())
      .then((d) => { setLockAt({ iso: d.phase.teamLockAt, locked: d.phase.teamsLocked }); setLockInput(toLocalInput(d.phase.teamLockAt)); })
      .catch(() => {});
  }, [password]);

  async function manage(payload: Record<string, unknown>, done: string) {
    const res = await fetch("/api/admin/manage", { method: "POST", headers, body: JSON.stringify(payload) });
    const d = await res.json().catch(() => ({}));
    if (res.ok) {
      setNote(done);
      onChanged();
      return true;
    }
    setNote(ERRORS[d.error] ?? "操作失败，请重试");
    return false;
  }

  async function setLock(value: string | null) {
    const res = await fetch("/api/admin/submissions", { method: "POST", headers, body: JSON.stringify({ action: "setting", key: "team_lock_at", value }) });
    const d = await res.json().catch(() => ({}));
    if (res.ok) {
      setLockAt({ iso: d.phase.teamLockAt, locked: d.phase.teamsLocked });
      setLockInput(toLocalInput(d.phase.teamLockAt));
      setNote(value ? "组队锁定时间已更新" : "已恢复默认锁定时间（1/21 12:00，与作品提交截止同时）");
    } else setNote("操作失败，请重试");
  }

  const sizes = [1, 2, 3].map((n) => teams.filter((t) => t.team_members.length === n).length);
  const onsite = (t: AdminTeam) => t.team_members.filter((m) => m.registrations.attendance === "full").length;
  const short = teams.filter((t) => onsite(t) < MIN_ONSITE).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-black text-2xl text-[#0f0e2a]">队伍</h1>
        <p className="text-sm text-gray-500 mt-1">
          共 <span className="font-bold text-indigo-600">{teams.length}</span> 队
          <span className="ml-3">1 人 {sizes[0]}</span><span className="ml-3">2 人 {sizes[1]}</span><span className="ml-3">3 人 {sizes[2]}</span>
          <span className="ml-3">尚未组队 {unassigned} 人</span>
          {short > 0 && <span className="ml-3 text-red-600 font-semibold">线下不足 {MIN_ONSITE} 人：{short} 队</span>}
        </p>
      </div>

      {lockAt && (
        <div className="rounded-2xl bg-white border border-gray-100 p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-gray-400">组队锁定（北京时间）</p>
            <p className={`font-black text-lg mt-1 ${lockAt.locked ? "text-red-600" : "text-[#0f0e2a]"}`}>{time(lockAt.iso)} {lockAt.locked ? "· 已锁定" : ""}</p>
            <p className="text-xs text-gray-400 mt-1">锁定后选手不能再自己建队、加入、退出或移出队友；工作人员在下面仍可调整。</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input type="datetime-local" value={lockInput} onChange={(e) => setLockInput(e.target.value)} className="rounded-lg border border-gray-200 px-2 py-1 text-sm" />
            <button onClick={() => confirm(`确定把组队锁定时间改为 ${lockInput.replace("T", " ")}（北京时间）？`) && setLock(`${lockInput}:00+08:00`)} className="rounded-full bg-indigo-500 px-3 py-1 text-xs font-bold text-white">修改</button>
            <button onClick={() => setLock(null)} className="text-xs text-gray-400 hover:text-gray-600">恢复默认</button>
          </div>
        </div>
      )}
      {note && <p className="text-sm text-indigo-700">{note}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {teams.map((t) => (
          <div key={t.code} className={`rounded-2xl bg-white border p-5 flex flex-col ${onsite(t) < MIN_ONSITE ? "border-red-200" : "border-gray-100"}`}>
            <div className="flex items-start justify-between gap-3 mb-1">
              <p className="font-black text-[#0f0e2a]">{t.name}</p>
              <span className="font-mono text-xs font-bold text-indigo-500">{t.code}</span>
            </div>
            <p className="text-xs text-gray-400 mb-3"><span className={onsite(t) < MIN_ONSITE ? "text-red-600 font-bold" : "text-emerald-600 font-bold"}>线下 {onsite(t)}/{MIN_ONSITE}</span> · {t.team_members.length}/3 · 创建于 {time(t.created_at)}{t.looking_for && ` · 在找：${t.looking_for}`}</p>
            <div className="space-y-1.5 flex-1">
              {[...t.team_members].sort((a, b) => a.joined_at.localeCompare(b.joined_at)).map(({ registrations: m }) => (
                <div key={m.id} className="text-sm flex flex-wrap items-center gap-x-2">
                  <span className="font-semibold">{m.name}</span>
                  {m.id === t.leader_id && <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-orange-100 text-orange-600">队长</span>}
                  <span className="text-xs text-gray-400">{roleName(m.role)} · {attendanceName(m.attendance)} · 微信 {m.wechat} · {m.code}</span>
                  {t.team_members.length > 1 && (
                    <button onClick={() => confirm(`把 ${m.name} 移出「${t.name}」？`) && manage({ action: "remove_member", memberCode: m.code }, `已把 ${m.name} 移出「${t.name}」`)}
                      className="text-[11px] text-gray-400 hover:text-red-600">移出</button>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-gray-50 flex flex-wrap items-center gap-2">
              {t.team_members.length < 3 && (
                <>
                  <input value={adding[t.code] ?? ""} onChange={(e) => setAdding((a) => ({ ...a, [t.code]: e.target.value }))} placeholder="参赛码 VD-XXXXX"
                    className="w-36 rounded-lg border border-gray-200 px-2 py-1 text-xs font-mono uppercase" />
                  <button onClick={async () => { if (await manage({ action: "add_member", teamCode: t.code, memberCode: adding[t.code] }, `已加入「${t.name}」`)) setAdding((a) => ({ ...a, [t.code]: "" })); }}
                    disabled={!adding[t.code]} className="rounded-full bg-indigo-500 px-3 py-1 text-xs font-bold text-white disabled:opacity-40">加入此队</button>
                </>
              )}
              <button onClick={() => confirm(`确定解散「${t.name}」？\n\n队员会回到「未组队」状态，这个队伍提交的作品和上传的文件会被永久删除，无法恢复。`) && manage({ action: "dissolve_team", teamCode: t.code }, `已解散「${t.name}」`)}
                className="ml-auto text-xs text-gray-400 hover:text-red-600">解散队伍</button>
            </div>
          </div>
        ))}
        {teams.length === 0 && <p className="text-sm text-gray-400">还没有队伍</p>}
      </div>
    </div>
  );
}
