"use client";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const serif = "var(--font-cormorant), Georgia, serif";
const sans = "var(--font-space-grotesk), sans-serif";

export default function ImpactPage() {
  const { t } = useLanguage();

  const stats = [
    { value: "500+", label: t("申请参赛青年", "Applicants") },
    { value: "350", label: t("入选参赛者", "Selected Participants") },
    { value: "8", label: t("国家和地区", "Countries & Regions") },
    { value: "63", label: t("海内外高校", "Universities") },
    { value: "109", label: t("完整项目产出", "Projects Built") },
    { value: "30+", label: t("驻场 Mentor", "On-site Mentors") },
  ];

  const highlights = [
    {
      icon: "🌍",
      num: "8",
      numLabel: t("国家和地区", "Countries"),
      title: t("国际化的参与者构成", "An International Maker Community"),
      desc: t(
        "来自中国大陆、新加坡、澳大利亚、美国、英国等地的参赛者同台，63 所海内外高校的学生共同完成了 109 个完整项目。VentureD 实现了真正的跨国界科技创造。",
        "Participants from mainland China, Singapore, Australia, the US, the UK, and beyond — 63 universities, 109 complete projects. VentureD delivered a genuinely cross-border builder experience."
      ),
      gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
      color: "#6366f1",
    },
    {
      icon: "🤝",
      num: "24",
      numLabel: t("合作企业", "Partner Companies"),
      title: t("企业真题，不只是赞助", "Real Challenges, Not Just Sponsors"),
      desc: t(
        "24 家来自 AI、医疗、机器人、跨境电商等领域的企业带来了真实业务命题，参赛者直面产业一线问题。企业 Mentor 全程驻场，推动真实连接与转化。",
        "24 companies from AI, healthcare, robotics, and cross-border e-commerce brought real business challenges. Participants tackled actual industry problems with on-site mentors throughout."
      ),
      gradient: "linear-gradient(135deg, #8b5cf6, #a855f7)",
      color: "#8b5cf6",
    },
    {
      icon: "🚀",
      num: "109",
      numLabel: t("完整项目", "Complete Projects"),
      title: t("48 小时，109 个完整项目", "48 Hours, 109 Complete Projects"),
      desc: t(
        "从 AI Agent 到具身智能、从医疗创新到全球商业——350 名参赛者在 48 小时内完成了 109 个覆盖 5 大前沿赛道的真实项目。不是 Slide，而是可运行的 Demo。",
        "From AI Agents to embodied intelligence, from healthcare to global commerce — 350 builders completed 109 real projects across 5 frontier tracks in 48 hours. Not slides, running Demos."
      ),
      gradient: "linear-gradient(135deg, #f97316, #ef4444)",
      color: "#f97316",
    },
  ];

  const media = [
    {
      outlet: t("人民网", "People's Daily Online"),
      outletEn: "People's Daily Online",
      desc: t("全国核心主流媒体对 VentureD 首届活动的权威报道", "Authoritative coverage from China's flagship national media"),
      href: "http://edu.people.com.cn/n1/2026/0902/c1006-40791189.html",
      icon: "📰",
      gradient: "linear-gradient(135deg, #ef4444, #f97316)",
      color: "#ef4444",
    },
    {
      outlet: t("中国日报", "China Daily"),
      outletEn: "China Daily",
      desc: t("中国日报对 VentureD 创新赛事的深度报道", "In-depth feature from China Daily on VentureD's innovation event"),
      href: "https://cnews.chinadaily.com.cn/a/202608/31/",
      icon: "📄",
      gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
      color: "#6366f1",
    },
  ];

  return (
    <div className="bg-white text-[#0f0e2a]">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden"
        style={{ minHeight: "60vh", backgroundImage: "url('/images/hangzhou/group.jpg')", backgroundSize: "cover", backgroundPosition: "center top" }}>
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(15,14,42,0.90) 0%, rgba(26,23,96,0.82) 55%, rgba(99,102,241,0.25) 100%)" }} />
        <div className="absolute top-1/4 right-1/3 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #6366f1, transparent)" }} />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #8b5cf6, transparent)" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-8 flex flex-col justify-end"
          style={{ minHeight: "60vh", paddingTop: "150px", paddingBottom: "80px" }}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-[0.2em] uppercase mb-8 self-start"
            style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.35)", color: "rgba(165,180,252,1)" }}>
            ✦ &nbsp;Impact · 成果
          </div>
          <h1 className="font-black text-white mb-5" style={{ fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: 1.03 }}>
            {t("VentureD 的成果", "VentureD Impact")}
          </h1>
          <p className="text-white/50 leading-relaxed max-w-lg" style={{ fontSize: "clamp(1rem, 1.8vw, 1.15rem)" }}>
            {t(
              "数字背后是真实的人、真实的项目、真实的连接。首届 VentureD 留下的，不只是一次活动。",
              "Behind the numbers are real people, real projects, real connections. What the first VentureD left behind is more than an event."
            )}
          </p>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="px-6 -mt-10 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl overflow-hidden" style={{ borderTop: "2px solid #6366f1", boxShadow: "0 20px 60px rgba(99,102,241,0.13), 0 4px 12px rgba(99,102,241,0.07)", border: "1px solid rgba(99,102,241,0.12)" }}>
            <p className="text-center py-4 text-[9px] font-black tracking-[0.25em] uppercase" style={{ color: "rgba(99,102,241,0.3)", borderBottom: "1px solid rgba(99,102,241,0.07)", fontFamily: sans }}>
              VentureD Hackathon 2026 · Hangzhou · First Edition
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-6">
              {stats.map((s, i) => (
                <div key={i} className="flex flex-col items-center text-center py-9 px-3"
                  style={{ borderRight: i < 5 ? "1px solid rgba(99,102,241,0.07)" : "none" }}>
                  <span style={{ fontFamily: serif, fontSize: "clamp(2.2rem, 4vw, 3.2rem)", fontWeight: 700, color: "#4338ca", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
                    {s.value}
                  </span>
                  <span className="text-[9.5px] font-semibold tracking-[0.13em] uppercase mt-2.5 block"
                    style={{ color: "rgba(15,14,42,0.35)", fontFamily: sans, lineHeight: 1.5 }}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── HIGHLIGHTS ── */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">{t("首届亮点", "First Edition Highlights")}</p>
          <h2 className="font-black text-[#0f0e2a] mb-12" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", lineHeight: 1.18 }}>
            {t("真实发生的事", "What Really Happened")}
          </h2>

          <div className="space-y-5">
            {highlights.map((h, i) => (
              <div key={i} className="rounded-2xl border border-gray-100 hover:border-indigo-100 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 bg-white overflow-hidden">
                <div className="h-2" style={{ background: h.gradient }} />
                <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-0">
                  <div className="flex flex-col items-center justify-center p-8 gap-2 border-b lg:border-b-0 lg:border-r border-gray-50 w-full lg:w-32"
                    style={{ background: `${h.color}06` }}>
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                      style={{ background: `${h.color}12`, border: `1.5px solid ${h.color}25` }}>
                      {h.icon}
                    </div>
                    <div className="text-3xl font-black leading-none mt-2" style={{ color: h.color }}>{h.num}</div>
                    <div className="text-[9px] font-semibold tracking-wider uppercase text-center" style={{ color: `${h.color}70` }}>{h.numLabel}</div>
                  </div>
                  <div className="p-8">
                    <h3 className="font-black text-[#0f0e2a] mb-3" style={{ fontSize: "1.15rem" }}>{h.title}</h3>
                    <p className="text-gray-500 leading-relaxed" style={{ fontSize: "0.9rem", maxWidth: "620px" }}>{h.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MEDIA ── */}
      <section className="py-24 px-6" style={{ background: "linear-gradient(135deg, #f5f3ff 0%, #ede8ff 50%, #f5f0ff 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">{t("媒体报道", "Media Coverage")}</p>
          <h2 className="font-black text-[#0f0e2a] mb-10" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", lineHeight: 1.18 }}>
            {t("权威媒体关注", "Press & Coverage")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {media.map((m, i) => (
              <a key={i} href={m.href} target="_blank" rel="noopener noreferrer"
                className="group rounded-2xl border border-gray-100 hover:border-indigo-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white overflow-hidden block">
                <div className="h-2" style={{ background: m.gradient }} />
                <div className="p-8">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5"
                    style={{ background: `${m.color}12`, border: `1.5px solid ${m.color}25` }}>
                    {m.icon}
                  </div>
                  <h3 className="font-black text-[#0f0e2a] mb-1 text-lg">{t(m.outlet, m.outletEn)}</h3>
                  <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: `${m.color}80` }}>{m.outletEn}</p>
                  <p className="text-sm text-gray-500 leading-relaxed mb-5">{m.desc}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-bold group-hover:gap-3 transition-all" style={{ color: m.color }}>
                    {t("查看报道", "Read Article")} →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 relative overflow-hidden"
        style={{ background: "linear-gradient(180deg, #0a0820 0%, #141052 35%, #1a1760 55%, #141052 75%, #0a0820 100%)" }}>
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #6366f1, transparent)" }} />
        <div className="absolute bottom-0 left-0 select-none pointer-events-none" style={{ overflow: "hidden" }}>
          <span className="font-black block" style={{ fontSize: "clamp(16rem, 28vw, 26rem)", lineHeight: 1, color: "rgba(99,102,241,0.025)", transform: "translate(-10%, 10%)" }}>V</span>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-[0.2em] uppercase mb-8"
            style={{ background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.3)", color: "rgba(165,180,252,1)" }}>
            ✦ &nbsp;{t("下一站", "What's Next")}
          </div>
          <h2 className="font-black text-white mb-5" style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)", lineHeight: 1.1 }}>
            {t("上海，我们来了", "Shanghai Is Next")}
          </h2>
          <p className="text-white/40 leading-relaxed mb-10 mx-auto" style={{ fontSize: "0.95rem", maxWidth: "480px" }}>
            {t(
              "首届成果已经证明了方向。第二届旗舰赛事即将落地上海，更大、更国际、更多可能。",
              "The first edition proved the direction. The second flagship event is coming to Shanghai — bigger, more international, more possibilities."
            )}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/events/shanghai-2026" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white", boxShadow: "0 8px 28px rgba(249,115,22,0.35)" }}>
              {t("上海 2026 详情", "Shanghai 2026")} →
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold transition-all hover:bg-white/10"
              style={{ border: "1.5px solid rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.75)" }}>
              {t("成为合作伙伴", "Become a Partner")} →
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
