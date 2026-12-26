"use client";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ATTENDANCE, CREWS, MAX_GOALS, MIN_ONSITE, ROLES } from "@/lib/hackathon";
import { ROLE_COLORS } from "@/components/Avatar";
import { inputClass } from "@/components/ParticipantShell";
import { ChoiceCard, Field, GoalPicker, SkillChips } from "@/components/FormBits";

type Profile = {
  name: string;
  phone: string;
  wechat: string;
  major: string;
  role: string;
  crew: string;
  attendance: string;
  skills: string[];
  skillsOther: string;
  goals: string[];
  goalsOther: string;
  intro: string;
  problem: string;
  showInSquare: boolean;
  showWechat: boolean;
};

export default function ProfileEditor({ code, onClose, onSaved }: { code: string; onClose: () => void; onSaved: () => void }) {
  const { t } = useLanguage();
  const [p, setP] = useState<Profile | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    fetch("/api/profile", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "get", code }) })
      .then((r) => r.json())
      .then(({ profile: r }) => setP({
        name: r.name, phone: r.phone ?? "", wechat: r.wechat ?? "", major: r.major ?? "", role: r.role ?? "", crew: r.crew ?? "", attendance: r.attendance ?? "",
        skills: r.skills ?? [], skillsOther: r.skills_other ?? "", goals: r.goals ?? [], goalsOther: r.goals_other ?? "", intro: r.intro ?? "", problem: r.problem ?? "",
        showInSquare: r.show_in_square, showWechat: r.show_wechat,
      }))
      .catch(() => setLoadFailed(true));
  }, [code]);

  function update<K extends keyof Profile>(key: K, value: Profile[K]) {
    setP((x) => (x ? { ...x, [key]: value } : x));
  }

  function toggle(key: "skills" | "goals", value: string, max?: number) {
    setP((x) => {
      if (!x) return x;
      const list = x[key];
      if (list.includes(value)) return { ...x, [key]: list.filter((v) => v !== value) };
      if (max && list.length >= max) return x;
      return { ...x, [key]: [...list, value] };
    });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!p) return;
    setError("");
    if (!p.phone.trim() || !p.wechat.trim()) return setError(t("手机号和微信号不能为空", "Phone and WeChat ID are required"));
    if (!p.role || !p.crew || !p.attendance) return setError(t("请选择战队位置、出发方式和参与方式", "Pick your seat, crew status and attendance"));
    if (p.goals.length === 0) return setError(t(`「最想解锁什么」请选择 1–${MAX_GOALS} 项`, `Pick 1–${MAX_GOALS} goals`));
    if (p.skills.includes("other") && !p.skillsOther.trim()) return setError(t("「你擅长的方向」选了其他，请填写具体内容", "You picked Other under skills — please describe it"));
    if (p.goals.includes("other") && !p.goalsOther.trim()) return setError(t("「最想解锁什么」选了其他，请填写具体内容", "You picked Other under goals — please describe it"));
    setSaving(true);
    const res = await fetch("/api/profile", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "update", code, ...p }) }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    setSaving(false);
    if (res?.ok) onSaved();
    else setError(
      data.error === "LOCKED" ? t("作品提交已截止，信息不能再修改", "Submissions have closed — edits are locked")
      : data.error === "INVALID_PHONE" ? t("手机号格式不对，请只填数字（可带 + 区号）", "Invalid phone number — digits only, optional + country code")
      : data.error === "PHONE_TAKEN" ? t("这个手机号已经被其他报名使用了，请检查是否填对", "That phone number is already used by another registration — please double-check")
      : t("保存失败，请稍后再试", "Couldn't save — try again")
    );
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-start sm:items-center justify-center p-4 bg-[#0f0e2a]/60 backdrop-blur-sm overflow-y-auto" onClick={onClose}>
      <div className="w-full max-w-2xl my-8 rounded-3xl bg-white overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="h-2" style={{ background: "linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899, #f97316)" }} />
        {!p ? (
          <p className="p-10 text-center text-sm text-gray-400">{loadFailed ? t("加载失败，请稍后再试", "Couldn't load — try again") : t("加载中…", "Loading…")}</p>
        ) : (
          <form onSubmit={save} className="p-6 sm:p-9 space-y-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-black text-xl text-[#0f0e2a]">{t("修改我的信息", "Edit my info")}</p>
                <p className="text-xs text-gray-400 mt-1">{t(`${p.name} · 姓名、年龄和学校不能在线修改，如需更改请联系工作人员`, `${p.name} · Name, age and school can't be changed here — contact the organizers`)}</p>
              </div>
              <button type="button" onClick={onClose} className="text-gray-300 hover:text-gray-500 text-2xl leading-none" aria-label={t("关闭", "Close")}>×</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label={t("手机号", "Phone")} required hint={t("用于联系和找回参赛码", "For contact & code recovery")}>
                <input className={inputClass} type="tel" maxLength={30} value={p.phone} onChange={(e) => update("phone", e.target.value)} />
              </Field>
              <Field label={t("微信号", "WeChat ID")} required hint={t("不是昵称", "Not nickname")}>
                <input className={inputClass} maxLength={60} value={p.wechat} onChange={(e) => update("wechat", e.target.value)} />
              </Field>
            </div>

            <Field label={t("你能怎样参与？", "How will you take part?")} required hint={t(`每队至少 ${MIN_ONSITE} 人全程线下`, `${MIN_ONSITE}+ per team on-site full-time`)}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ATTENDANCE.map((a) => (
                  <ChoiceCard key={a.value} compact active={p.attendance === a.value} color={a.value === "full" ? "#10b981" : "#6366f1"} onClick={() => update("attendance", a.value)}
                    title={t(a.zh, a.en)} desc={t(a.desc.zh, a.desc.en)} />
                ))}
              </div>
            </Field>

            <Field label={t("战队位置", "Your seat")} required>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ROLES.map((r) => (
                  <ChoiceCard key={r.value} compact active={p.role === r.value} color={ROLE_COLORS[r.value]} onClick={() => update("role", r.value)}
                    title={r.name} subtitle={t(r.zh, r.en)} desc={t(r.desc.zh, r.desc.en)} />
                ))}
              </div>
            </Field>

            <Field label={t("出发方式", "Crew status")} required>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {CREWS.map((c) => (
                  <ChoiceCard key={c.value} compact active={p.crew === c.value} color="#6366f1" onClick={() => update("crew", c.value)}
                    title={c.name} subtitle={t(c.zh, c.en)} desc={t(c.desc.zh, c.desc.en)} />
                ))}
              </div>
            </Field>

            <Field label={t("专业 / 年级 / 职位", "Major / Year / Role")}>
              <input className={inputClass} maxLength={80} value={p.major} onChange={(e) => update("major", e.target.value)} />
            </Field>

            <Field label={t("你擅长的方向", "Your skills")}>
              <SkillChips value={p.skills} onToggle={(v) => toggle("skills", v)} label={(x) => t(x.zh, x.en)} />
              {p.skills.includes("other") && <input className={`${inputClass} mt-3`} maxLength={60} placeholder={t("请填写你擅长的其他方向", "What else are you good at?")} value={p.skillsOther} onChange={(e) => update("skillsOther", e.target.value)} />}
            </Field>

            <Field label={t("一句话介绍自己", "One-line intro")}>
              <input className={inputClass} maxLength={200} value={p.intro} onChange={(e) => update("intro", e.target.value)} />
            </Field>

            <Field label={t("想解决的问题", "Problem you want to solve")}>
              <textarea className={`${inputClass} resize-none`} rows={3} maxLength={600} value={p.problem} onChange={(e) => update("problem", e.target.value)} />
            </Field>

            <Field label={t("最想解锁什么", "What you want to unlock")} required hint={t(`最多 ${MAX_GOALS} 项 · 已选 ${p.goals.length}`, `Up to ${MAX_GOALS} · ${p.goals.length} picked`)}>
              <GoalPicker value={p.goals} onToggle={(v) => toggle("goals", v, MAX_GOALS)} max={MAX_GOALS} label={(x) => t(x.zh, x.en)} />
              {p.goals.includes("other") && <input className={`${inputClass} mt-3`} maxLength={80} placeholder={t("请填写你最想解锁的其他内容", "What else do you want to unlock?")} value={p.goalsOther} onChange={(e) => update("goalsOther", e.target.value)} />}
            </Field>

            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/40 p-5 space-y-3">
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" className="mt-0.5 h-4 w-4 accent-indigo-500" checked={p.showInSquare} onChange={(e) => update("showInSquare", e.target.checked)} />
                <span className="text-sm text-gray-700">
                  <span className="font-semibold">{t("出现在找队友广场", "Show me on the board")}</span>
                  <span className="block text-xs text-gray-500 mt-0.5">{t("展示战队位置、参与方式、技能、自我介绍和想解决的问题；不展示手机号和年龄", "Shows seat, attendance, skills, intro and problem — never phone or age")}</span>
                </span>
              </label>
              {p.showInSquare && (
                <label className="flex items-start gap-3 cursor-pointer pl-7">
                  <input type="checkbox" className="mt-0.5 h-4 w-4 accent-indigo-500" checked={p.showWechat} onChange={(e) => update("showWechat", e.target.checked)} />
                  <span className="text-sm text-gray-700">{t("允许其他已报名的参赛者查看我的微信号", "Let other registered participants see my WeChat ID")}</span>
                </label>
              )}
            </div>

            {error && <p className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-700">{error}</p>}
            <div className="flex gap-3">
              <button disabled={saving} className="flex-1 rounded-full py-3.5 text-sm font-bold text-white disabled:opacity-60" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
                {saving ? t("保存中…", "Saving…") : t("保存修改", "Save changes")}
              </button>
              <button type="button" onClick={onClose} className="rounded-full px-6 py-3.5 text-sm font-semibold text-gray-500 hover:bg-gray-50">{t("取消", "Cancel")}</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
