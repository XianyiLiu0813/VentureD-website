"use client";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ShanghaiSkyline } from "@/components/ShanghaiArt";

export default function Shanghai2026Page() {
  const { t } = useLanguage();

  const orgs = [
    {
      zh: "上海交通大学计算机学院",
      en: "SJTU Computer Science",
      enFull: "Shanghai Jiao Tong University",
      desc: t(
        "国内顶尖理工类高校，计算机学院在 AI、系统与软件工程领域享有国际声誉。",
        "One of China's top technical universities, SJTU's CS School is internationally recognized in AI, systems, and software engineering."
      ),
      icon: "🎓",
      gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
      color: "#6366f1",
    },
    {
      zh: "上海欧美同学会青年委员会",
      en: "Shanghai WSA Youth Committee",
      enFull: "Shanghai Western Returned Scholars Association",
      desc: t(
        "聚焦海内外青年科创力量，推动国际交流与人才合作的权威青年组织。",
        "An authoritative youth organization connecting Chinese talent from home and abroad to advance international exchange and innovation collaboration."
      ),
      icon: "🌐",
      gradient: "linear-gradient(135deg, #8b5cf6, #a855f7)",
      color: "#8b5cf6",
    },
    {
      zh: "新加坡国立大学创新创业中心",
      en: "NUS Enterprise",
      enFull: "National University of Singapore",
      desc: t(
        "NUS 旗下创新创业生态核心，与全球顶尖创新中心深度合作，助力青年创始人走向国际。",
        "NUS's innovation and entrepreneurship arm — deeply connected to leading global innovation hubs, supporting young founders going international."
      ),
      icon: "🚀",
      gradient: "linear-gradient(135deg, #f97316, #ef4444)",
      color: "#f97316",
    },
  ];

  const supportOrgs = [
    {
      zh: "香港科技大学上海产教融合中心",
      en: "HKUST Shanghai Center",
      enFull: "The Hong Kong University of Science and Technology",
      icon: "🏛️",
      color: "#6366f1",
    },
  ];

  return (
    <div className="bg-white text-[#0f0e2a]">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden" style={{ minHeight: "72vh", background: "linear-gradient(150deg, #080720 0%, #0f0e2a 30%, #1a1760 60%, #1a0f0a 100%)" }}>
        {/* Orbs */}
        <div className="absolute top-0 right-1/4 w-[700px] h-[700px] rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(249,115,22,0.6), transparent 70%)" }} />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #6366f1, transparent)" }} />
        <div className="absolute top-1/3 left-0 w-64 h-64 rounded-full opacity-8 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(236,72,153,0.5), transparent)" }} />
        <div className="absolute bottom-1/3 right-0 w-72 h-72 rounded-full opacity-8 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(234,179,8,0.4), transparent)" }} />

        {/* Shanghai Pudong skyline silhouette */}
        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden pointer-events-none select-none" style={{ height: "260px", opacity: 0.07 }}>
          <ShanghaiSkyline className="w-full h-full text-white" />
        </div>

        {/* Giant watermark */}
        <div className="absolute right-0 bottom-0 select-none pointer-events-none" style={{ overflow: "hidden" }}>
          <span className="font-black block" style={{ fontSize: "clamp(14rem, 24vw, 22rem)", lineHeight: 1, color: "rgba(249,115,22,0.035)", transform: "translate(8%, 8%)" }}>
            上海
          </span>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 flex flex-col justify-end"
          style={{ minHeight: "72vh", paddingTop: "150px", paddingBottom: "80px" }}>

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-10 text-xs font-semibold text-white/25">
            <Link href="/events" className="hover:text-white/60 transition-colors">{t("活动", "Events")}</Link>
            <span>/</span>
            <span>Shanghai 2026</span>
          </div>

          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-[0.2em] uppercase mb-8 self-start"
            style={{ background: "rgba(249,115,22,0.15)", border: "1px solid rgba(249,115,22,0.35)", color: "rgba(253,186,116,1)" }}>
            ✦ &nbsp;{t("即将举办", "Coming Soon")}
          </div>

          <h1 className="font-black text-white mb-3" style={{ fontSize: "clamp(3rem, 7.5vw, 7rem)", lineHeight: 1.03 }}>
            VentureD Hackathon
          </h1>
          <p className="font-black mb-8" style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)", lineHeight: 1, background: "linear-gradient(135deg, #f97316 0%, #ef4444 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Shanghai 2026
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-10">
            {[
              { label: t("报名开放中", "Registration Open"), color: "#f97316" },
              { label: "Shanghai, China", color: "rgba(255,255,255,0.4)" },
              { label: t("2026 年 12 月 25–27 日", "Dec 25–27, 2026"), color: "rgba(255,255,255,0.4)" },
            ].map((tag, i) => (
              <span key={i} className="text-xs font-semibold px-3 py-1.5 rounded-full"
                style={{ background: i === 0 ? "rgba(249,115,22,0.12)" : "rgba(255,255,255,0.05)", color: tag.color, border: `1px solid ${i === 0 ? "rgba(249,115,22,0.35)" : "rgba(255,255,255,0.12)"}` }}>
                {tag.label}
              </span>
            ))}
          </div>

          <p className="text-white/40 leading-relaxed max-w-lg mb-10" style={{ fontSize: "0.95rem" }}>
            {t(
              "继首届杭州站的成功举办，VentureD 旗舰赛事第二届将落地上海，联合顶尖高校与国际机构，向全球青年创造者开放。",
              "Following the successful inaugural Hangzhou edition, VentureD's flagship hackathon comes to Shanghai — partnering with leading universities and international institutions, open to young builders worldwide."
            )}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/events/shanghai-2026/register" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold text-white transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", boxShadow: "0 8px 28px rgba(249,115,22,0.35)" }}>
              {t("立即报名", "Register Now")} →
            </Link>
            <Link href="/events/shanghai-2026/teammates" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold transition-all hover:bg-white/10"
              style={{ border: "1.5px solid rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.8)" }}>
              {t("找队友广场", "Find Teammates")} →
            </Link>
          </div>
        </div>
      </section>

      {/* ── CO-ORGANIZERS ── */}
      <section className="py-24 px-6" style={{ background: "linear-gradient(135deg, #f5f3ff 0%, #ede8ff 50%, #f5f0ff 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">{t("联合主办机构", "Co-Organizing Institutions")}</p>
          <h2 className="font-black text-[#0f0e2a] mb-10" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", lineHeight: 1.18 }}>
            {t("三方联合，聚力上海", "Three Partners, One Mission")}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {orgs.map((org, i) => (
              <div key={i} className="rounded-2xl border border-gray-100 hover:border-indigo-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white overflow-hidden">
                <div className="h-2" style={{ background: org.gradient }} />
                <div className="p-8">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5"
                    style={{ background: `${org.color}12`, border: `1.5px solid ${org.color}25` }}>
                    {org.icon}
                  </div>
                  <h3 className="font-black text-[#0f0e2a] mb-1" style={{ fontSize: "0.95rem", lineHeight: 1.3 }}>
                    {t(org.zh, org.en)}
                  </h3>
                  <p className="text-xs font-semibold mb-4 tracking-wide uppercase" style={{ color: `${org.color}90` }}>
                    {org.enFull}
                  </p>
                  <p className="text-sm text-gray-500 leading-relaxed">{org.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Supporting organizer */}
          <div className="mt-6 pt-6 border-t border-indigo-100/60">
            <p className="text-[10px] font-black tracking-[0.2em] text-indigo-300 uppercase mb-4">{t("协办单位", "Supporting Organizer")}</p>
            <div className="flex flex-wrap gap-4">
              {supportOrgs.map((org, i) => (
                <div key={i} className="flex items-center gap-3 rounded-2xl bg-white border border-gray-100 px-5 py-3.5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                    style={{ background: `${org.color}12`, border: `1.5px solid ${org.color}25` }}>
                    {org.icon}
                  </div>
                  <div>
                    <p className="font-black text-[#0f0e2a] text-sm leading-tight">{t(org.zh, org.en)}</p>
                    <p className="text-xs text-gray-400 font-medium">{org.enFull}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FORMAT ── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">{t("活动形式", "Format")}</p>
              <h2 className="font-black text-[#0f0e2a] mb-6" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", lineHeight: 1.18 }}>
                {t("延续首届，更进一步", "Building on the First Edition")}
              </h2>
              <p className="text-gray-500 leading-relaxed mb-8" style={{ fontSize: "0.95rem" }}>
                {t(
                  "上海站延续 VentureD 核心模式——48 小时黑客松、实战导师驻场、企业命题赛道——同时进一步拓展国际参与维度，接入上海的全球化创新生态。",
                  "The Shanghai edition continues VentureD's core format — 48-hour hackathon, industry mentors on-site, company challenge tracks — while expanding international participation and tapping into Shanghai's global innovation ecosystem."
                )}
              </p>
              <div className="space-y-3">
                {[
                  t("每队最多 3 人，三天活动期间至少 2 人同时在上海线下参与", "Teams of up to 3, with at least 2 members on-site in Shanghai together for all three days"),
                  t("继承首届完善的运营体系与评审机制", "Inheriting the refined ops and judging system from Hangzhou"),
                  t("进一步国际化的参赛者构成", "Even more internationally diverse participant mix"),
                  t("接入上海本地创投与科技生态", "Connected to Shanghai's local VC and tech ecosystem"),
                  t("更多赛道与合作机构即将公布", "More tracks and partners to be announced"),
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-sm font-medium text-gray-700">
                    <span className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] shrink-0"
                      style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>✓</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              {[
                { icon: "⏱️", num: "48H", label: t("极限创造", "Extreme Creation"), desc: t("从零开始，48 小时内产出可运行的真实 Demo", "Zero to live Demo in 48 hours"), gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "#6366f1" },
                { icon: "🎯", num: "30+", label: t("全程导师支持", "Full Mentor Support"), desc: t("行业一线 Mentor 全程驻场答疑指导", "Front-line industry mentors on-site throughout"), gradient: "linear-gradient(135deg, #8b5cf6, #a855f7)", color: "#8b5cf6" },
                { icon: "🌏", num: "Global", label: t("全球开放报名", "Open Globally"), desc: t("面向全球青年招募，多国多背景同台", "Open to young talent from around the world"), gradient: "linear-gradient(135deg, #f97316, #ef4444)", color: "#f97316" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-5 p-6 rounded-2xl border border-gray-100 hover:border-indigo-100 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 bg-white">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                    style={{ background: `${item.color}12`, border: `1.5px solid ${item.color}25` }}>
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-3 mb-1">
                      <span className="font-black text-2xl" style={{ color: item.color }}>{item.num}</span>
                      <span className="font-black text-[#0f0e2a] text-sm">{item.label}</span>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 relative overflow-hidden"
        style={{ background: "linear-gradient(180deg, #0a0820 0%, #141052 35%, #1a1760 55%, #141052 75%, #0a0820 100%)" }}>
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #f97316, transparent)" }} />
        <div className="absolute bottom-0 left-0 select-none pointer-events-none" style={{ overflow: "hidden" }}>
          <span className="font-black block" style={{ fontSize: "clamp(16rem, 28vw, 26rem)", lineHeight: 1, color: "rgba(249,115,22,0.025)", transform: "translate(-10%, 10%)" }}>V</span>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-[0.2em] uppercase mb-8"
            style={{ background: "rgba(249,115,22,0.12)", border: "1px solid rgba(249,115,22,0.3)", color: "rgba(253,186,116,1)" }}>
            ✦ &nbsp;{t("报名开放中", "Registration Open")}
          </div>
          <h2 className="font-black text-white mb-5" style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)", lineHeight: 1.1 }}>
            {t("现在报名", "Register Now")}
          </h2>
          <p className="text-white/40 leading-relaxed mb-10 mx-auto" style={{ fontSize: "0.95rem", maxWidth: "480px" }}>
            {t(
              "填写报名信息即可，无需注册账号。机构或赞助合作请联系我们。",
              "Just fill in the form — no account needed. For institutional or sponsorship partnerships, get in touch."
            )}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/events/shanghai-2026/register" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white", boxShadow: "0 8px 28px rgba(249,115,22,0.35)" }}>
              {t("立即报名", "Register Now")} →
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold transition-all hover:bg-white/10"
              style={{ border: "1.5px solid rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.75)" }}>
              {t("合作咨询", "Partner with Us")} →
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
