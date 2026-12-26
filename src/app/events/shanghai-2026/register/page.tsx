"use client";
import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ATTENDANCE, CREWS, IDENTITIES, MAX_GOALS, MIN_ONSITE, ROLES, isStudent } from "@/lib/hackathon";
import ParticipantShell, { inputClass, saveCode } from "@/components/ParticipantShell";
import ParticipantTicket from "@/components/ParticipantTicket";
import JoinGroupCard from "@/components/JoinGroupCard";
import { ROLE_COLORS } from "@/components/Avatar";
import { ChoiceCard, Check, Field, GoalPicker, SkillChips } from "@/components/FormBits";

const EMPTY = {
  name: "",
  age: "",
  identity: "",
  identityOther: "",
  organization: "",
  major: "",
  phone: "",
  wechat: "",
  role: "",
  crew: "",
  attendance: "",
  skills: [] as string[],
  skillsOther: "",
  problem: "",
  goals: [] as string[],
  goalsOther: "",
  intro: "",
  showInSquare: true,
  showWechat: true,
  consents: [] as string[],
  website: "",
};

export default function RegisterPage() {
  const { t } = useLanguage();
  const [form, setForm] = useState(EMPTY);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [code, setCode] = useState("");
  const [copied, setCopied] = useState(false);

  const age = Number(form.age);
  const minor = form.age !== "" && age < 18;
  const student = form.identity ? isStudent(form.identity) : null;

  const consentItems = [
    { value: "truthful", label: t("我确认以上报名信息真实有效", "My information above is accurate") },
    { value: "data_use", label: t("我已阅读《隐私说明》，同意报名信息用于活动组织、组队匹配及活动通知，并同意信息存储于新加坡的服务器", "I've read the Privacy Notice and agree my information is used to run the event, match teams and send updates, and is stored on servers in Singapore") },
    { value: "rules", label: t("我愿意遵守活动规则，并与团队共同完成 48 小时挑战", "I'll follow the rules and complete the 48-hour challenge with my team") },
    { value: "onsite_rule", label: t(`我已了解：每支队伍在 1 月 19–21 日活动期间，至少要有 ${MIN_ONSITE} 人同时在上海线下参与`, `I understand each team needs at least ${MIN_ONSITE} members on-site in Shanghai together for all of Jan 19–21`) },
    ...(minor ? [{ value: "guardian", label: t("我未满 18 岁，已获得监护人知情与同意", "I'm under 18 and have my guardian's consent") }] : []),
  ];

  const errors: Record<string, string> = {
    MISSING_FIELDS: t("请填写所有带 * 的必填项", "Please fill in all required fields (*)"),
    INVALID_AGE: t("请填写正确的年龄", "Please enter a valid age"),
    INVALID_PHONE: t("手机号格式不对，请只填数字（可带 + 区号）", "Invalid phone number — digits only, optional + country code"),
    INVALID_GOALS: t(`「最想解锁什么」请选择 1–${MAX_GOALS} 项`, `Pick 1–${MAX_GOALS} things you want to unlock`),
    MISSING_CONSENT: t("请勾选所有提交前确认项", "Please tick every confirmation"),
    PHONE_TAKEN: t("这个手机号已经报过名了。忘了参赛码可以在「我的队伍」页面用手机号和微信号找回。", "This phone number is already registered. Recover your code on the My Team page with your phone and WeChat ID."),
    SERVER: t("提交失败，请稍后再试", "Something went wrong — please try again"),
  };

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function toggle(key: "skills" | "goals" | "consents", value: string, max?: number) {
    setForm((f) => {
      const list = f[key];
      if (list.includes(value)) return { ...f, [key]: list.filter((v) => v !== value) };
      if (max && list.length >= max) return f;
      return { ...f, [key]: [...list, value] };
    });
  }

  function chooseCrew(value: string) {
    setForm((f) => ({ ...f, crew: value, showInSquare: value !== "full" }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.identity || !form.role || !form.crew || !form.attendance) return setError(errors.MISSING_FIELDS);
    if (form.goals.length === 0) return setError(errors.INVALID_GOALS);
    if (form.skills.includes("other") && !form.skillsOther.trim()) return setError(t("「你擅长的方向」选了其他，请填写具体内容", "You picked Other under skills — please describe it"));
    if (form.goals.includes("other") && !form.goalsOther.trim()) return setError(t("「最想解锁什么」选了其他，请填写具体内容", "You picked Other under goals — please describe it"));
    if (consentItems.some((c) => !form.consents.includes(c.value))) return setError(errors.MISSING_CONSENT);
    setSubmitting(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, age: Number(form.age) }),
      });
      const data = await res.json();
      if (!res.ok) setError(errors[data.error] ?? errors.SERVER);
      else {
        setCode(data.code);
        saveCode(data.code);
        window.scrollTo({ top: 0 });
      }
    } catch {
      setError(errors.SERVER);
    } finally {
      setSubmitting(false);
    }
  }

  const pill = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-semibold transition-all ${active ? "border-indigo-400 bg-indigo-50 text-indigo-700" : "border-gray-200 text-gray-600 hover:border-indigo-200"}`;

  return (
    <ParticipantShell title={code ? t("报名成功", "You're In") : t("参赛报名", "Register")} subtitle={t("2027 年 1 月 19–21 日 · 上海", "Jan 19–21, 2027 · Shanghai")}>
      <div className="rounded-3xl bg-white border border-indigo-50 overflow-hidden shadow-2xl shadow-indigo-200/40">
        <div className="h-2" style={{ background: "linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899, #f97316)" }} />

        {code ? (
          <div className="p-6 sm:p-10 text-center">
            <p className="font-black text-2xl tracking-[0.15em] text-[#0f0e2a]">SIGNAL RECEIVED.</p>
            <p className="text-sm text-gray-500 mt-3 leading-relaxed max-w-md mx-auto">
              {t("你的真实世界信号已经被 VentureD 捕捉。地球的重力，可以拉住物体，但不应该拉住创意。", "Your signal has reached VentureD. Gravity can hold objects down — it shouldn't hold ideas down.")}
            </p>
            <div className="mt-8">
              <ParticipantTicket name={form.name.trim()} role={form.role} code={code} />
            </div>
            <div className="mt-5 mb-7">
              <button onClick={async () => { await navigator.clipboard.writeText(code); setCopied(true); }} className="text-sm font-semibold text-indigo-500 hover:text-indigo-700 transition-colors">
                {copied ? t("已复制 ✓", "Copied ✓") : t("复制参赛码", "Copy code")}
              </button>
            </div>
            <div className="space-y-4 mb-8">
              <JoinGroupCard required />
              <div className="rounded-2xl bg-orange-50 border border-orange-100 px-5 py-4 text-left text-sm text-orange-900 leading-relaxed">
                <p className="font-bold mb-1">{t("参赛码很重要", "Keep your code")}</p>
                <p className="text-orange-800/80">
                  {t(
                    "组队、查看队友联系方式、提交作品都需要用到它。这台设备的右上角会一直显示它；换设备的话，可以用手机号和微信号找回。",
                    "You'll need it to team up, see teammates' contacts, and submit. It stays in the top-right corner on this device; elsewhere, recover it with your phone and WeChat ID."
                  )}
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/events/shanghai-2026/team" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
                {t("创建 / 加入队伍", "Create / join a team")} →
              </Link>
              <Link href="/events/shanghai-2026/teammates" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-indigo-600 border border-indigo-200 hover:bg-indigo-50 transition-all">
                {t("去找队友广场", "Find teammates")} →
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="p-6 sm:p-10">
            <input type="text" name="website" value={form.website} onChange={(e) => update("website", e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            <Link href="/events/shanghai-2026/team" className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-white px-5 py-3.5 text-sm hover:bg-indigo-50/50 transition-colors">
              <span className="text-gray-600">{t("已经报过名？手机号或微信号填错了？", "Already registered? Wrong phone or WeChat?")}</span>
              <span className="font-bold text-indigo-600 shrink-0">{t("修改报名信息", "Edit my info")} →</span>
            </Link>

            <p className="text-sm text-gray-600 leading-relaxed rounded-2xl px-5 py-4 mb-10" style={{ background: "linear-gradient(135deg, #f5f3ff, #faf5ff)" }}>
              {t(
                "你不需要已经拥有完整答案，只需带着好奇心、行动力，以及一个你想改变的真实问题来到这里。认真填写以下信息，发送你的信号。",
                "You don't need a finished answer — just curiosity, drive, and a real problem you want to change. Fill this in and send your signal."
              )}
            </p>

            <Section title={t("关于你", "About you")}>
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_120px] gap-5">
                <Field label={t("姓名", "Name")} required>
                  <input className={inputClass} required maxLength={40} value={form.name} onChange={(e) => update("name", e.target.value)} />
                </Field>
                <Field label={t("年龄", "Age")} required>
                  <input className={inputClass} required type="number" inputMode="numeric" min={8} max={99} value={form.age} onChange={(e) => update("age", e.target.value)} />
                </Field>
              </div>

              <Field label={t("你目前的身份是？", "What do you currently do?")} required>
                <div className="flex flex-wrap gap-2">
                  {IDENTITIES.map((i) => (
                    <button type="button" key={i.value} onClick={() => update("identity", i.value)} className={pill(form.identity === i.value)}>{t(i.zh, i.en)}</button>
                  ))}
                </div>
                {form.identity === "other" && (
                  <input className={`${inputClass} mt-3`} maxLength={40} placeholder={t("请简单说明", "Tell us briefly")} value={form.identityOther} onChange={(e) => update("identityOther", e.target.value)} />
                )}
              </Field>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label={student === null ? t("学校 / 公司 / 机构", "School / Company") : student ? t("学校", "School") : t("公司 / 机构", "Company / Organization")} required>
                  <input className={inputClass} required maxLength={80} value={form.organization} onChange={(e) => update("organization", e.target.value)} />
                </Field>
                <Field label={student === false ? t("职位 / 方向", "Role / Focus") : t("专业 / 年级", "Major / Year")}>
                  <input className={inputClass} maxLength={80} value={form.major} onChange={(e) => update("major", e.target.value)}
                    placeholder={student === false ? t("例如：产品经理", "e.g. Product manager") : t("例如：计算机 大三", "e.g. CS, 3rd year")} />
                </Field>
                <Field label={t("手机号", "Phone")} required hint={t("海外号码请带区号", "Include country code if outside China")}>
                  <input className={inputClass} required type="tel" maxLength={30} value={form.phone} onChange={(e) => update("phone", e.target.value)} />
                </Field>
                <Field label={t("微信号", "WeChat ID")} required>
                  <input className={inputClass} required maxLength={60} value={form.wechat} onChange={(e) => update("wechat", e.target.value)} />
                </Field>
              </div>
            </Section>

            <Section title={t("你的战队", "Your crew")}>
              <Field label={t("三人战队里，你会选择哪个位置？", "In a crew of three, which seat is yours?")} required>
                <div className="grid grid-cols-1 gap-3">
                  {ROLES.map((r) => (
                    <ChoiceCard key={r.value} active={form.role === r.value} color={ROLE_COLORS[r.value]} onClick={() => update("role", r.value)}
                      title={r.name} subtitle={t(r.zh, r.en)} desc={t(r.desc.zh, r.desc.en)} />
                  ))}
                </div>
              </Field>

              <Field label={t("你目前怎么出发？", "How are you arriving?")} required>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {CREWS.map((c) => (
                    <ChoiceCard key={c.value} compact active={form.crew === c.value} color="#6366f1" onClick={() => chooseCrew(c.value)}
                      title={c.name} subtitle={t(c.zh, c.en)} desc={t(c.desc.zh, c.desc.en)} />
                  ))}
                </div>
              </Field>

              <Field label={t("你能怎样参与？", "How will you take part?")} required
                hint={t(`每队至少 ${MIN_ONSITE} 人全程线下`, `Each team needs ${MIN_ONSITE}+ on-site full-time`)}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {ATTENDANCE.map((a) => (
                    <ChoiceCard key={a.value} compact active={form.attendance === a.value} color={a.value === "full" ? "#10b981" : "#6366f1"} onClick={() => update("attendance", a.value)}
                      title={t(a.zh, a.en)} subtitle="" desc={t(a.desc.zh, a.desc.en)} />
                  ))}
                </div>
              </Field>

              <Field label={t("你擅长的方向", "Your skills")} hint={t("可多选，方便队友找到你", "Pick any — helps teammates find you")}>
                <SkillChips value={form.skills} onToggle={(v) => toggle("skills", v)} label={(x) => t(x.zh, x.en)} />
                {form.skills.includes("other") && (
                  <input className={`${inputClass} mt-3`} maxLength={60} placeholder={t("请填写你擅长的其他方向", "What else are you good at?")} value={form.skillsOther} onChange={(e) => update("skillsOther", e.target.value)} />
                )}
              </Field>
            </Section>

            <Section title={t("你的期待", "What you're here for")}>
              <Field label={t("最近哪件事让你想过：「它应该有更好的解决办法？」", "What recently made you think: \"there must be a better way\"?")}
                hint={t("选填 · 会展示在找队友广场", "Optional · shown on the board")}>
                <textarea className={`${inputClass} resize-none`} rows={4} maxLength={600} value={form.problem} onChange={(e) => update("problem", e.target.value)}
                  placeholder={t("不需要写完整的商业计划。可以写一个生活中反复发生的麻烦、一个不合理的体验，或者一个你已经很想做出来的项目。", "No business plan needed — a recurring annoyance, a broken experience, or a project you're itching to build.")} />
              </Field>

              <Field label={t("这次 VentureD，你最想解锁什么？", "What do you most want to unlock at VentureD?")} required
                hint={t(`最多 ${MAX_GOALS} 项 · 已选 ${form.goals.length}`, `Up to ${MAX_GOALS} · ${form.goals.length} picked`)}>
                <GoalPicker value={form.goals} onToggle={(v) => toggle("goals", v, MAX_GOALS)} max={MAX_GOALS} label={(x) => t(x.zh, x.en)} />
                {form.goals.includes("other") && (
                  <input className={`${inputClass} mt-3`} maxLength={80} placeholder={t("请填写你最想解锁的其他内容", "What else do you want to unlock?")} value={form.goalsOther} onChange={(e) => update("goalsOther", e.target.value)} />
                )}
              </Field>
            </Section>

            <Section title={t("找队友广场", "Find Teammates board")}>
              <Field label={t("一句话介绍自己", "Introduce yourself in one line")} hint={t("会显示在广场上", "Shown on the board")}>
                <input className={inputClass} maxLength={200} value={form.intro} onChange={(e) => update("intro", e.target.value)}
                  placeholder={t("你做过什么、想做什么、想找什么样的队友", "What you've built, what you want to build, who you're looking for")} />
              </Field>
              <div className="rounded-2xl border border-indigo-100 bg-indigo-50/40 p-5 space-y-3">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" className="mt-0.5 h-4 w-4 accent-indigo-500" checked={form.showInSquare} onChange={(e) => update("showInSquare", e.target.checked)} />
                  <span className="text-sm text-gray-700">
                    <span className="font-semibold">{t("出现在找队友广场", "Show me on the Find Teammates board")}</span>
                    <span className="block text-xs text-gray-500 mt-0.5">{t("我同意在广场上展示我的战队位置、参与方式、技能、自我介绍和想解决的问题，方便其他选手认识我；不展示手机号和年龄", "I agree to show my seat, attendance, skills, intro and the problem I want to solve so others can find me — never my phone or age")}</span>
                  </span>
                </label>
                {form.showInSquare && (
                  <label className="flex items-start gap-3 cursor-pointer pl-7">
                    <input type="checkbox" className="mt-0.5 h-4 w-4 accent-indigo-500" checked={form.showWechat} onChange={(e) => update("showWechat", e.target.checked)} />
                    <span className="text-sm text-gray-700">{t("允许其他已报名的参赛者查看我的微信号", "Let other registered participants see my WeChat ID")}</span>
                  </label>
                )}
              </div>
            </Section>

            <Section title={t("提交前确认", "Before you submit")} last>
              <div className="space-y-2">
                {consentItems.map((c) => {
                  const on = form.consents.includes(c.value);
                  return (
                    <button type="button" key={c.value} onClick={() => toggle("consents", c.value)}
                      className={`w-full flex items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all ${on ? "border-indigo-300 bg-indigo-50/60 text-[#0f0e2a]" : "border-gray-200 text-gray-600 hover:border-indigo-200"}`}>
                      <Check on={on} />
                      <span className="leading-relaxed">{c.label}</span>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                {t("我们如何收集、使用和保护你的信息，请查看", "How we collect, use and protect your information:")}{" "}
                <Link href="/privacy" target="_blank" className="font-semibold text-indigo-500 hover:text-indigo-700">{t("《隐私说明》", "Privacy Notice")} ↗</Link>
              </p>
            </Section>

            {error && <p className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-700 mb-5">{error}</p>}

            <button type="submit" disabled={submitting}
              className="w-full rounded-full py-4 text-base font-black tracking-wide text-white transition-all hover:opacity-90 disabled:opacity-60"
              style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", boxShadow: "0 10px 30px rgba(249,115,22,0.35)" }}>
              {submitting ? t("发送中…", "Sending…") : t("发送我的信号", "Send my signal")} →
            </button>
          </form>
        )}
      </div>
    </ParticipantShell>
  );
}

function Section({ title, last, children }: { title: string; last?: boolean; children: React.ReactNode }) {
  return (
    <section className={last ? "mb-8" : "mb-10 pb-10 border-b border-gray-100"}>
      <p className="text-[11px] font-black tracking-[0.25em] text-indigo-400 uppercase mb-5">{title}</p>
      <div className="space-y-6">{children}</div>
    </section>
  );
}
