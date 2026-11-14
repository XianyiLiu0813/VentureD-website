"use client";
import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { IDENTITIES, SKILLS } from "@/lib/hackathon";
import ParticipantShell, { inputClass, saveCode } from "@/components/ParticipantShell";
import ParticipantTicket from "@/components/ParticipantTicket";

export default function RegisterPage() {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: "",
    wechat: "",
    phone: "",
    identity: "",
    organization: "",
    major: "",
    skills: [] as string[],
    hasTeam: false,
    intro: "",
    showInSquare: true,
    showWechat: true,
    website: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [code, setCode] = useState("");
  const [copied, setCopied] = useState(false);

  const errors: Record<string, string> = {
    MISSING_FIELDS: t("请填写所有必填项", "Please fill in all required fields"),
    INVALID_PHONE: t("手机号格式不对，请只填数字（可带 + 区号）", "Invalid phone number — digits only, optional + country code"),
    PHONE_TAKEN: t("这个手机号已经报过名了。如果忘了参赛码，请在微信群里联系工作人员。", "This phone number is already registered. If you lost your code, contact the organizers in the WeChat group."),
    SERVER: t("提交失败，请稍后再试", "Something went wrong — please try again"),
  };

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function toggleSkill(value: string) {
    update("skills", form.skills.includes(value) ? form.skills.filter((s) => s !== value) : [...form.skills, value]);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.identity) {
      setError(errors.MISSING_FIELDS);
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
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

  async function copyCode() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
  }

  return (
    <ParticipantShell title={code ? t("报名成功", "You're Registered") : t("参赛报名", "Register")} subtitle={t("2026 年 12 月 25–27 日 · 上海", "Dec 25–27, 2026 · Shanghai")}>
        <div className="rounded-2xl bg-white border border-indigo-100 overflow-hidden shadow-xl shadow-indigo-100/50">
          <div className="h-2" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6, #f97316)" }} />

          {code ? (
            <div className="p-6 sm:p-10 text-center">
              <p className="font-black text-lg text-[#0f0e2a] mb-1">{t("欢迎加入 VentureD 上海站", "Welcome to VentureD Shanghai")}</p>
              <p className="text-sm text-gray-500 mb-7">{t("这是你的参赛证，截图保存，也可以分享给朋友", "Here's your badge — screenshot it, or share it with friends")}</p>
              <ParticipantTicket name={form.name.trim()} identity={form.identity} code={code} />
              <div className="mt-6 mb-7">
                <button onClick={copyCode} className="text-sm font-semibold text-indigo-500 hover:text-indigo-700 transition-colors">
                  {copied ? t("已复制 ✓", "Copied ✓") : t("复制参赛码", "Copy code")}
                </button>
              </div>
              <div className="rounded-xl bg-orange-50 border border-orange-100 px-5 py-4 text-left text-sm text-orange-900 leading-relaxed mb-8">
                <p className="font-bold mb-1">{t("参赛码很重要", "Keep your code")}</p>
                <p className="text-orange-800/80">
                  {t(
                    "组队、查看队友联系方式、提交作品都需要用到它。这台设备的右上角会一直显示它；换设备的话，可以用手机号和微信号找回。我们会通过你填写的微信号拉你进参赛群。",
                    "You'll need it to form a team, see teammates' contacts, and submit. It stays in the top-right corner on this device; on another device you can recover it with your phone and WeChat ID. We'll add you to the participant WeChat group."
                  )}
                </p>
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
            <form onSubmit={submit} className="p-6 sm:p-10 space-y-7">
              <input type="text" name="website" value={form.website} onChange={(e) => update("website", e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label={t("姓名", "Name")} required>
                  <input className={inputClass} required maxLength={40} value={form.name} onChange={(e) => update("name", e.target.value)} />
                </Field>
                <Field label={t("微信号", "WeChat ID")} required hint={t("用于拉你进参赛群", "Used to add you to the participant group")}>
                  <input className={inputClass} required maxLength={60} value={form.wechat} onChange={(e) => update("wechat", e.target.value)} />
                </Field>
                <Field label={t("手机号", "Phone")} required hint={t("海外号码请带区号，如 +65", "Include country code if outside China, e.g. +65")}>
                  <input className={inputClass} required type="tel" maxLength={30} value={form.phone} onChange={(e) => update("phone", e.target.value)} />
                </Field>
                <Field label={t("学校 / 公司", "School / Company")} required>
                  <input className={inputClass} required maxLength={80} value={form.organization} onChange={(e) => update("organization", e.target.value)} />
                </Field>
              </div>

              <Field label={t("你的身份", "You are a")} required>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {IDENTITIES.map((i) => {
                    const active = form.identity === i.value;
                    return (
                      <button type="button" key={i.value} onClick={() => update("identity", i.value)}
                        className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${active ? "border-indigo-400 bg-indigo-50 text-indigo-700" : "border-gray-200 text-gray-600 hover:border-indigo-200"}`}>
                        {t(i.zh, i.en)}
                      </button>
                    );
                  })}
                </div>
              </Field>

              <Field label={t("专业 / 方向", "Major / Focus")}>
                <input className={inputClass} maxLength={80} value={form.major} onChange={(e) => update("major", e.target.value)}
                  placeholder={t("例如：计算机、生物医学工程", "e.g. Computer Science, Biomedical Engineering")} />
              </Field>

              <Field label={t("你擅长的方向", "Your skills")} hint={t("可多选", "Pick any")}>
                <div className="flex flex-wrap gap-2">
                  {SKILLS.map((s) => {
                    const active = form.skills.includes(s.value);
                    return (
                      <button type="button" key={s.value} onClick={() => toggleSkill(s.value)}
                        className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${active ? "border-indigo-400 bg-indigo-500 text-white" : "border-gray-200 text-gray-600 hover:border-indigo-200"}`}>
                        {t(s.zh, s.en)}
                      </button>
                    );
                  })}
                </div>
              </Field>

              <Field label={t("是否已有队伍", "Do you have a team?")}>
                <div className="flex gap-3">
                  {[
                    { v: true, l: t("已有队伍", "Yes") },
                    { v: false, l: t("还没有", "Not yet") },
                  ].map((o) => (
                    <button type="button" key={String(o.v)} onClick={() => update("hasTeam", o.v)}
                      className={`rounded-xl border px-5 py-2.5 text-sm font-semibold transition-all ${form.hasTeam === o.v ? "border-indigo-400 bg-indigo-50 text-indigo-700" : "border-gray-200 text-gray-600 hover:border-indigo-200"}`}>
                      {o.l}
                    </button>
                  ))}
                </div>
              </Field>

              <Field label={t("一句话介绍自己", "Introduce yourself in one line")}>
                <textarea className={`${inputClass} resize-none`} rows={3} maxLength={200} value={form.intro} onChange={(e) => update("intro", e.target.value)}
                  placeholder={t("你做过什么、想做什么、想找什么样的队友", "What you've built, what you want to build, who you're looking for")} />
              </Field>

              <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-5 space-y-3">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" className="mt-0.5 h-4 w-4 accent-indigo-500" checked={form.showInSquare} onChange={(e) => update("showInSquare", e.target.checked)} />
                  <span className="text-sm text-gray-700">
                    <span className="font-semibold">{t("出现在找队友广场", "Show me in the Find Teammates board")}</span>
                    <span className="block text-xs text-gray-500 mt-0.5">{t("展示你的身份、技能和自我介绍，不展示手机号", "Shows your role, skills and intro — never your phone number")}</span>
                  </span>
                </label>
                {form.showInSquare && (
                  <label className="flex items-start gap-3 cursor-pointer pl-7">
                    <input type="checkbox" className="mt-0.5 h-4 w-4 accent-indigo-500" checked={form.showWechat} onChange={(e) => update("showWechat", e.target.checked)} />
                    <span className="text-sm text-gray-700">
                      {t("允许其他已报名的参赛者查看我的微信号", "Let other registered participants see my WeChat ID")}
                    </span>
                  </label>
                )}
              </div>

              {error && <p className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-700">{error}</p>}

              <button type="submit" disabled={submitting}
                className="w-full rounded-full py-4 text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-60"
                style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", boxShadow: "0 8px 28px rgba(249,115,22,0.3)" }}>
                {submitting ? t("提交中…", "Submitting…") : t("提交报名", "Submit")}
              </button>

              <p className="text-xs text-gray-400 text-center leading-relaxed">
                {t(
                  "你填写的信息仅用于本次活动的组织和联络，不会对外公开手机号。",
                  "Your information is used only to organize this event. Your phone number is never shown publicly."
                )}
              </p>
            </form>
          )}
        </div>
    </ParticipantShell>
  );
}

function Field({ label, required, hint, children }: { label: string; required?: boolean; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 mb-2">
        <span className="text-sm font-bold text-[#0f0e2a]">
          {label}
          {required && <span className="text-orange-500 ml-0.5">*</span>}
        </span>
        {hint && <span className="text-xs text-gray-400 text-right">{hint}</span>}
      </div>
      {children}
    </div>
  );
}
