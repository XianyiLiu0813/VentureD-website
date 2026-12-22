"use client";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function EventsPage() {
  const { t } = useLanguage();

  return (
    <div className="bg-white text-[#0f0e2a]">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden"
        style={{ minHeight: "60vh", backgroundImage: "url('/images/hangzhou/flags.jpg')", backgroundSize: "cover", backgroundPosition: "center center" }}>
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(15,14,42,0.93) 0%, rgba(26,23,96,0.88) 55%, rgba(99,102,241,0.20) 100%)" }} />
        <div className="absolute top-1/4 right-1/3 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #6366f1, transparent)" }} />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #8b5cf6, transparent)" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-8 flex flex-col justify-end"
          style={{ minHeight: "60vh", paddingTop: "140px", paddingBottom: "72px" }}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-[0.2em] uppercase mb-7 self-start"
            style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.35)", color: "rgba(165,180,252,1)" }}>
            ✦ &nbsp;Events · 活动
          </div>
          <h1 className="font-black text-white mb-5" style={{ fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: 1.03 }}>
            {t("VentureD 活动", "VentureD Events")}
          </h1>
          <p className="text-white/50 leading-relaxed max-w-lg" style={{ fontSize: "clamp(1rem, 1.8vw, 1.15rem)" }}>
            {t(
              "从首届杭州到即将到来的上海，VentureD 正在打造可持续的国际科技创新活动系列。",
              "From the inaugural Hangzhou edition to the upcoming Shanghai event — a sustainable series of international tech innovation events."
            )}
          </p>
        </div>
      </section>

      {/* ── UPCOMING: SHANGHAI 2027 ── */}
      <section className="py-24 px-6" style={{ background: "linear-gradient(135deg, #f5f3ff 0%, #ede8ff 50%, #f5f0ff 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-black tracking-[0.25em] text-[#f97316] uppercase mb-3">{t("即将举办", "Upcoming")}</p>
          <h2 className="font-black text-[#0f0e2a] mb-10" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", lineHeight: 1.18 }}>
            {t("下一站：上海", "Next Stop: Shanghai")}
          </h2>

          <Link href="/events/shanghai-2026" className="group block rounded-2xl overflow-hidden border border-orange-100 hover:border-orange-200 hover:shadow-2xl transition-all duration-300 bg-white">
            <div className="h-2" style={{ background: "linear-gradient(135deg, #f97316, #ef4444, #ec4899)" }} />
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-10 lg:p-14">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-black tracking-[0.15em] uppercase mb-7"
                  style={{ background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.3)", color: "#f97316" }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                  {t("报名开放中", "Registration Open")}
                </div>
                <h3 className="font-black text-[#0f0e2a] mb-2" style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", lineHeight: 1.1 }}>
                  VentureD Hackathon
                </h3>
                <p className="font-black mb-6" style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)", lineHeight: 1, background: "linear-gradient(135deg, #f97316, #ef4444)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  Shanghai 2027
                </p>
                <div className="flex flex-wrap gap-2 mb-7">
                  {["Shanghai, China", t("1 月 19–21 日", "Jan 19–21")].map((tag, i) => (
                    <span key={i} className="text-xs font-semibold px-3 py-1.5 rounded-full"
                      style={{ background: "rgba(15,14,42,0.05)", color: "rgba(15,14,42,0.5)", border: "1px solid rgba(15,14,42,0.1)" }}>
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-gray-500 leading-relaxed mb-8" style={{ fontSize: "0.9rem", maxWidth: "400px" }}>
                  {t(
                    "旗舰赛事第二届落地上海，主题 Agent for the Real World，硬件、未来空间、生物医疗三大赛道，向全球青年开放。",
                    "The second flagship edition comes to Shanghai — theme: Agent for the Real World, with Hardware, Future Space and Healthcare tracks, open to young builders worldwide."
                  )}
                </p>
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition-all group-hover:gap-3"
                  style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white", boxShadow: "0 6px 20px rgba(249,115,22,0.3)" }}>
                  {t("查看详情并报名", "Details & Register")} →
                </span>
              </div>
              <div className="p-10 lg:p-14 border-t lg:border-t-0 lg:border-l border-orange-50 flex flex-col justify-between"
                style={{ background: "linear-gradient(135deg, rgba(249,115,22,0.02), rgba(239,68,68,0.02))" }}>
                <div>
                  <p className="text-xs font-black tracking-[0.2em] text-orange-300 uppercase mb-5">{t("联合主办机构", "Co-Organizing Institutions")}</p>
                  <div className="space-y-3">
                    {[
                      { zh: "VentureD Hackathon", en: "VentureD Hackathon", icon: "✦" },
                      { zh: "香港科技大学", en: "HKUST", icon: "🎓" },
                      { zh: "香港科技大学上海产教融合中心", en: "HKUST Shanghai Center", icon: "🏛️" },
                    ].map((org, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 rounded-xl border border-orange-50 bg-white/70">
                        <span className="text-lg shrink-0">{org.icon}</span>
                        <span className="text-sm font-semibold text-gray-700">{t(org.zh, org.en)}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-8 text-right font-black text-orange-100 select-none" style={{ fontSize: "clamp(4rem, 8vw, 7rem)", lineHeight: 0.9 }}>
                  2027
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ── ECOSYSTEM EVENTS ── */}
      <section className="py-24 px-6 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">{t("生态动态", "Ecosystem")}</p>
          <h2 className="font-black text-[#0f0e2a] mb-3" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", lineHeight: 1.18 }}>
            {t("合作伙伴活动", "Partner Events")}
          </h2>
          <p className="text-gray-400 text-sm mb-10 max-w-xl">
            {t(
              "VentureD 与各方生态伙伴紧密合作，共同推动科技创新与青年社群建设。",
              "VentureD works closely with ecosystem partners to advance tech innovation and youth community building."
            )}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* NTU AI Startup Bootcamp */}
            <div className="rounded-2xl border border-gray-100 hover:border-indigo-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white overflow-hidden">
              <div className="h-2" style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)" }} />
              <div className="p-8">
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-black tracking-[0.1em] px-3 py-1.5 rounded-full"
                      style={{ background: "rgba(99,102,241,0.08)", color: "#6366f1", border: "1px solid rgba(99,102,241,0.2)" }}>
                      {t("合作伙伴", "Partner")}
                    </span>
                    <span className="text-xs font-semibold px-3 py-1.5 rounded-full"
                      style={{ background: "rgba(15,14,42,0.04)", color: "rgba(15,14,42,0.5)", border: "1px solid rgba(15,14,42,0.08)" }}>
                      {t("10 月 10 日", "Oct 10")} · Singapore
                    </span>
                  </div>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden shrink-0"
                    style={{ background: "white", border: "1px solid rgba(59,130,246,0.15)", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                    <img src="/images/partners/ntu-ai.png" alt="NTU AI Alliance" className="w-full h-full object-contain p-1.5" />
                  </div>
                </div>
                <h3 className="font-black text-[#0f0e2a] mb-1" style={{ fontSize: "1.1rem" }}>NTU AI Startup Bootcamp</h3>
                <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "rgba(59,130,246,0.7)" }}>Hardware × Software</p>
                <p className="text-sm text-gray-500 leading-relaxed mb-6">
                  {t(
                    "半天沉浸式活动，把 AI 硬件与 AI 软件放在同一个舞台。Session 1 聚焦卧安机器人（港交所上市，全球最大 AI 具身家用机器人系统提供商），Session 2 聚焦 Agnes AI（新加坡多模态大模型，全球前十）。面向在校学生、创业团队与技术人员开放。",
                    "A half-day immersive event bringing AI hardware and software onto one stage. Session 1 features OneRobotics (HKEx-listed, world's largest AI embodied home robot system provider); Session 2 features Agnes AI (Singapore multimodal LLM, global top 10). Open to students, startup teams, and tech practitioners."
                  )}
                </p>
                <div className="space-y-2 mb-6">
                  {[
                    t("现场操作真实机械臂（名额有限）", "Hands-on real robotic arm demo (limited slots)"),
                    t("Agnes AI 多模态实时演示 & 开发者 Q&A", "Agnes AI multimodal live demo & developer Q&A"),
                    t("NTU AI 联盟生态资源对接", "NTU AI Alliance ecosystem networking"),
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs font-medium text-gray-600">
                      <span className="w-4 h-4 rounded-full flex items-center justify-center text-white text-[9px] shrink-0"
                        style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)" }}>✓</span>
                      {item}
                    </div>
                  ))}
                </div>
                <span className="text-xs font-semibold text-indigo-400">{t("NTU AI 联盟主办 · VentureD 合作伙伴", "NTU AI Alliance × VentureD")}</span>
              </div>
            </div>

            {/* 通商中国青年论坛 */}
            <div className="rounded-2xl border border-gray-100 hover:border-indigo-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white overflow-hidden">
              <div className="h-2" style={{ background: "linear-gradient(135deg, #f97316, #db2777)" }} />
              <div className="p-8">
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-black tracking-[0.1em] px-3 py-1.5 rounded-full"
                      style={{ background: "rgba(249,115,22,0.08)", color: "#f97316", border: "1px solid rgba(249,115,22,0.2)" }}>
                      {t("合作伙伴", "Partner")}
                    </span>
                    <span className="text-xs font-semibold px-3 py-1.5 rounded-full"
                      style={{ background: "rgba(15,14,42,0.04)", color: "rgba(15,14,42,0.5)", border: "1px solid rgba(15,14,42,0.08)" }}>
                      {t("10 月 24 日", "Oct 24")} · Singapore
                    </span>
                  </div>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden shrink-0"
                    style={{ background: "white", border: "1px solid rgba(249,115,22,0.15)", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                    <img src="/images/partners/sccci.png" alt="通商中国 SCCCI" className="w-full h-full object-contain p-1.5" />
                  </div>
                </div>
                <h3 className="font-black text-[#0f0e2a] mb-1" style={{ fontSize: "1.1rem" }}>{t("通商中国青年论坛", "SCCCI Youth Forum")}</h3>
                <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "rgba(249,115,22,0.7)" }}>新加坡中华总商会 SCCCI</p>
                <p className="text-sm text-gray-500 leading-relaxed mb-6">
                  {t(
                    "通商中国青年论坛是新加坡中华总商会旗下青年组织的年度旗舰活动，聚焦新加坡与大中华地区青年商界领袖的交流与合作。VentureD 以支持单位身份参与，为科技创新方向提供生态支持。",
                    "The SCCCI Youth Forum is the annual flagship event of the Singapore Chinese Chamber of Commerce and Industry's youth wing, bringing together young business leaders across Singapore and Greater China. VentureD participates as a supporting partner, contributing to the tech innovation ecosystem."
                  )}
                </p>
                <div className="space-y-2 mb-6">
                  {[
                    t("中新青年商界精英交流平台", "China-Singapore young business leader exchange"),
                    t("科技创新议题深度讨论", "In-depth tech innovation discussions"),
                    t("VentureD 创新生态展示", "VentureD innovation ecosystem presence"),
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs font-medium text-gray-600">
                      <span className="w-4 h-4 rounded-full flex items-center justify-center text-white text-[9px] shrink-0"
                        style={{ background: "linear-gradient(135deg, #f97316, #db2777)" }}>✓</span>
                      {item}
                    </div>
                  ))}
                </div>
                <span className="text-xs font-semibold text-orange-400">{t("通商中国主办 · VentureD 合作伙伴", "SCCCI × VentureD")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PAST EVENTS ── */}
      <section className="py-24 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">{t("往届回顾", "Past Events")}</p>
          <h2 className="font-black text-[#0f0e2a] mb-10" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", lineHeight: 1.18 }}>
            {t("首届 · 杭州 2026", "First Edition · Hangzhou 2026")}
          </h2>

          <Link href="/events/hangzhou-2026" className="group block rounded-2xl overflow-hidden border border-gray-100 hover:border-indigo-100 hover:shadow-2xl transition-all duration-300">
            <div className="h-2" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899)" }} />
            <div className="grid grid-cols-1 lg:grid-cols-3">
              <div className="p-10 lg:p-12 lg:col-span-2 bg-white border-b lg:border-b-0 lg:border-r border-gray-100">
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black tracking-[0.1em]"
                    style={{ background: "rgba(16,185,129,0.1)", color: "#10b981", border: "1px solid rgba(16,185,129,0.2)" }}>
                    ✓ {t("已举办", "Completed")}
                  </span>
                  <span className="text-xs font-semibold text-gray-400 tracking-wider uppercase">{t("首届旗舰赛事", "Inaugural Flagship")}</span>
                </div>
                <h3 className="font-black text-[#0f0e2a] mb-2" style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", lineHeight: 1.1 }}>
                  VentureD Hackathon
                </h3>
                <p className="font-bold text-indigo-400 mb-5 text-base tracking-wide">{t("2026 首届 · 杭州 · 8 月 27–29 日", "2026 Inaugural · Hangzhou · Aug 27–29")}</p>
                <p className="text-gray-500 leading-relaxed mb-8" style={{ maxWidth: "480px" }}>
                  {t(
                    "来自 8 个国家和地区、63 所高校的 500+ 名青年报名，350 人在杭州完成了 109 个完整项目，覆盖 5 大前沿赛道。",
                    "500+ applicants from 8 countries and 63 universities. 350 participants delivered 109 complete projects across 5 frontier tracks in Hangzhou."
                  )}
                </p>
                <span className="inline-flex items-center gap-2 text-indigo-500 font-bold text-sm group-hover:gap-3 transition-all">
                  {t("查看完整回顾", "View Full Recap")} →
                </span>
              </div>
              <div className="relative overflow-hidden min-h-[220px]">
                <img
                  src="/images/hangzhou/opening.jpg"
                  alt="VentureD Hackathon Hangzhou 2026"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  style={{ position: "absolute", inset: 0 }}
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.3), transparent)" }} />
              </div>
            </div>
          </Link>
        </div>
      </section>

    </div>
  );
}
