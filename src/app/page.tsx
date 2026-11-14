"use client";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const partners = [
  { name: "TiDB", img: "/images/partners/tidb.png" },
  { name: "UNITREE 宇树科技", img: "/images/partners/unitree.png" },
  { name: "群核科技 MANYCORE", img: "/images/partners/manycore.png" },
  { name: "天识科技 ANTLINKS", img: "/images/partners/antlinks.png" },
  { name: "德适科技 DIAGENS", img: "/images/partners/diagens.png" },
  { name: "HSBC 汇丰银行", img: "/images/partners/hsbc.png" },
  { name: "浙江稠州商业银行", img: "/images/partners/chouzhou.png" },
  { name: "中国联通 China Unicom", img: "/images/partners/china-unicom.png" },
  { name: "HackQuest", img: "/images/partners/hackquest.png" },
  { name: "Qoder", img: "/images/partners/qoder.png" },
  { name: "Zion", img: "/images/partners/zion.png" },
  { name: "AIPing", img: "/images/partners/aiping.png" },
  { name: "知乎科技", img: "/images/partners/zhihu.png" },
  { name: "Nebulon Ventures", img: "/images/partners/nebulon.png" },
  { name: "EiC", img: "/images/partners/eic.png" },
  { name: "春风智汇 OPC社区", img: "/images/partners/opc.png" },
  { name: "荣晟文化科技", img: "/images/partners/rongsheng.png" },
  { name: "美虎媒体 MEI HU MEDIA", img: "/images/partners/meihu.png" },
  { name: "光秒 GUANG MIAO", img: "/images/partners/guangmiao.png" },
  { name: "QClaw", img: "/images/partners/qclaw.png" },
  { name: "NTU Entrepreneurship Academy", img: "/images/partners/ntu.png" },
  { name: "深圳科创学院 Shenzhen InnoX", img: "/images/partners/shenzhen-innox.png" },
  { name: "浙江大学计算机学院", img: "/images/partners/zju.svg" },
  { name: "杭州全球青年人才中心", img: "/images/partners/hangzhou-global.webp" },
  { name: "NTU AI 联盟", img: "/images/partners/ntu-ai.png" },
  { name: "通商中国 SCCCI", img: "/images/partners/sccci.png" },
];

const serif = "var(--font-cormorant), Georgia, serif";
const sans = "var(--font-space-grotesk), sans-serif";

export default function HomePage() {
  const { t } = useLanguage();

  const s1Stats = [
    { value: "500+", label: t("报名人数", "Applicants") },
    { value: "8", label: t("国家和地区", "Countries") },
    { value: "63", label: t("海内外高校", "Universities") },
    { value: "350", label: t("入选参赛者", "Participants") },
    { value: "120+", label: t("创新团队", "Teams") },
    { value: "109", label: t("完整项目", "Projects") },
  ];

  const tracks = [
    { num: "01", name: t("AI Agent", "AI Agent"), sub: t("智能 Agent", "Intelligent Agents"), partner: "TiDB", color: "#6366f1", icon: "🤖", gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)", desc: t("构建真正有用的 AI Agent 应用", "Build genuinely useful AI Agent applications") },
    { num: "02", name: t("Physical AI", "Physical AI"), sub: t("具身智能", "Embodied Intelligence"), partner: t("宇树科技", "Unitree"), color: "#3b82f6", icon: "🦾", gradient: "linear-gradient(135deg, #3b82f6, #6366f1)", desc: t("让 AI 拥有实体，感知与行动", "Give AI a body — sense and act") },
    { num: "03", name: t("MedTech", "MedTech"), sub: t("医疗科技", "Healthcare Innovation"), partner: t("德适科技", "Diagens"), color: "#059669", icon: "🏥", gradient: "linear-gradient(135deg, #059669, #0d9488)", desc: t("用技术解决真实医疗场景挑战", "Solve real healthcare challenges") },
    { num: "04", name: t("Global Commerce", "Global Commerce"), sub: t("全球商业", "Cross-Border Business"), partner: "HSBC", color: "#d97706", icon: "🌐", gradient: "linear-gradient(135deg, #d97706, #f97316)", desc: t("推动跨境商业与金融科技创新", "Drive cross-border commerce innovation") },
    { num: "05", name: t("Deep Space", "Deep Space"), sub: t("深空探索", "Frontier Exploration"), partner: t("群核科技", "Coohom"), color: "#db2777", icon: "🚀", gradient: "linear-gradient(135deg, #db2777, #9333ea)", desc: t("给最大胆的想法一个真实落地的机会", "Give the boldest ideas a chance to be built") },
  ];

  return (
    <div className="bg-white text-[#0f0e2a]">

      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ backgroundImage: "url('/images/hangzhou/venue.jpg')", backgroundSize: "cover", backgroundPosition: "center top" }}
      >
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(242,240,255,0.97) 0%, rgba(232,228,255,0.90) 40%, rgba(218,212,255,0.55) 62%, rgba(200,194,255,0.14) 80%, transparent 100%)" }} />
        <div className="absolute pointer-events-none" style={{ left: "-10%", top: "30%", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div className="absolute pointer-events-none" style={{ left: "5%", bottom: "10%", width: "300px", height: "300px", background: "radial-gradient(circle, rgba(168,85,247,0.08) 0%, transparent 70%)", borderRadius: "50%" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center" style={{ paddingTop: "130px", paddingBottom: "130px" }}>
          <div>
            {/* Eyebrow pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-[0.2em] uppercase mb-10"
              style={{ background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.25)", color: "rgba(79,70,229,0.75)" }}>
              ✦ &nbsp;{t("公益创新赛事", "Public Interest Innovation")}
            </div>

            {/* Wordmark */}
            <h1 className="font-black tracking-tight mb-7" style={{ fontSize: "clamp(5rem, 13vw, 11rem)", lineHeight: 0.88 }}>
              <span className="block text-[#1a1760]">
                VENTURE<span style={{ background: "linear-gradient(135deg,#f97316 0%,#ef4444 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>D</span>
              </span>
            </h1>

            {/* Tagline */}
            <p className="mb-5" style={{ fontFamily: serif, fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)", fontWeight: 600, fontStyle: "italic", color: "#1a1760", lineHeight: 1.25 }}>
              {t("48 小时，让想法成为真实", "48 Hours to Make Ideas Real")}
            </p>

            {/* Description */}
            <p className="mb-10" style={{ fontFamily: sans, fontSize: "15px", fontWeight: 400, color: "rgba(26,23,96,0.55)", lineHeight: 1.8, maxWidth: "460px" }}>
              {t(
                "让年轻创造者走出课堂，进入真实的创造现场——与同行者、导师和前沿技术共同碰撞出下一个创新时刻。",
                "Bringing young builders out of the classroom into real creation — sparking the next innovation moment alongside peers, mentors, and frontier technology."
              )}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-10">
              <Link href="/events/shanghai-2026/register"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-white font-bold text-sm hover:opacity-90 transition-all"
                style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", boxShadow: "0 8px 24px rgba(249,115,22,0.30)" }}>
                {t("报名上海 2026", "Register for Shanghai 2026")} →
              </Link>
              <Link href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm transition-all hover:bg-indigo-50/80"
                style={{ border: "1.5px solid rgba(99,102,241,0.28)", color: "#3730a3", background: "rgba(255,255,255,0.72)", backdropFilter: "blur(10px)" }}>
                {t("合作咨询", "Partner with Us")} →
              </Link>
            </div>

            <span className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: "rgba(99,102,241,0.4)", fontFamily: sans }}>
              Hangzhou · Aug 2026 · First Edition
            </span>
          </div>

          {/* Right: quick-nav card */}
          <div className="hidden lg:flex justify-end">
            <div className="rounded-2xl border border-indigo-100/60 bg-white/50 backdrop-blur-md p-7 w-80 shadow-xl shadow-indigo-100/40">
              <p className="text-[9px] font-black tracking-[0.25em] uppercase text-indigo-300 mb-5">Quick Nav · 快速导航</p>
              <div className="space-y-2.5">
                {[
                  { href: "/events/hangzhou-2026", label: t("首届回顾 · 杭州 2026", "Recap · Hangzhou 2026"), icon: "✓", color: "#10b981" },
                  { href: "/events/shanghai-2026/register", label: t("上海 2026 · 报名开放中", "Shanghai 2026 · Registration Open"), icon: "→", color: "#f97316" },
                  { href: "/impact", label: t("赛事成果 · 数据一览", "Impact & Statistics"), icon: "◆", color: "#6366f1" },
                  { href: "/contact", label: t("合作咨询 · Partner", "Become a Partner"), icon: "✦", color: "#8b5cf6" },
                ].map((item, i) => (
                  <Link key={i} href={item.href}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-indigo-50/60 transition-all group"
                    style={{ border: "1px solid rgba(99,102,241,0.08)" }}>
                    <span className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black shrink-0"
                      style={{ background: `${item.color}12`, color: item.color, border: `1px solid ${item.color}20` }}>
                      {item.icon}
                    </span>
                    <span className="text-xs font-semibold text-gray-600 group-hover:text-gray-900 transition-colors leading-tight">{item.label}</span>
                  </Link>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-indigo-50 flex items-center justify-between">
                <span className="text-[9px] font-black text-indigo-200 tracking-widest uppercase">VentureD 2026</span>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-[9px] font-semibold text-gray-400">Live</span>
                </div>
              </div>
            </div>
          </div>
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
              {s1Stats.map((s, i) => (
                <div key={i} className="flex flex-col items-center text-center py-9 px-3"
                  style={{ borderRight: i < 5 ? "1px solid rgba(99,102,241,0.07)" : "none" }}>
                  <span style={{ fontFamily: serif, fontSize: "clamp(2.2rem, 4vw, 3.2rem)", fontWeight: 700, color: "#4338ca", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
                    {s.value}
                  </span>
                  <span className="text-[9.5px] font-semibold tracking-[0.13em] uppercase mt-2.5 block" style={{ color: "rgba(15,14,42,0.35)", fontFamily: sans, lineHeight: 1.5 }}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SHANGHAI 2026 TEASER ── */}
      <section className="py-24 px-6" style={{ background: "linear-gradient(135deg, #fff7ed 0%, #ffedd5 50%, #fff7ed 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-black tracking-[0.25em] text-[#f97316] uppercase mb-3">{t("即将举办", "Upcoming Event")}</p>
          <h2 className="font-black text-[#0f0e2a] mb-10" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", lineHeight: 1.18 }}>
            {t("下一站：上海 2026", "Next Stop: Shanghai 2026")}
          </h2>

          <Link href="/events/shanghai-2026" className="group block rounded-2xl border border-orange-100 hover:border-orange-200 hover:shadow-2xl transition-all duration-300 bg-white overflow-hidden">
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
                  Shanghai 2026
                </p>
                <div className="flex flex-wrap gap-2 mb-7">
                  {["Shanghai, China", t("2026 年 12 月 25–27 日", "Dec 25–27, 2026")].map((tag, i) => (
                    <span key={i} className="text-xs font-semibold px-3 py-1.5 rounded-full"
                      style={{ background: "rgba(15,14,42,0.05)", color: "rgba(15,14,42,0.5)", border: "1px solid rgba(15,14,42,0.1)" }}>
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-gray-500 leading-relaxed mb-8" style={{ fontSize: "0.9rem", maxWidth: "400px" }}>
                  {t(
                    "VentureD 旗舰赛事第二届落地上海，联合上海顶尖高校与国际机构，向全球青年开放。",
                    "The second flagship edition comes to Shanghai — partnering with leading universities and international institutions, open to young builders worldwide."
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
                      { zh: "上海交通大学计算机学院", en: "SJTU Computer Science", icon: "🎓" },
                      { zh: "上海欧美同学会青年委员会", en: "Shanghai WSA Youth Committee", icon: "🌐" },
                      { zh: "新加坡国立大学创新创业中心", en: "NUS Enterprise", icon: "🚀" },
                    ].map((org, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 rounded-xl border border-orange-50 bg-white/70">
                        <span className="text-lg shrink-0">{org.icon}</span>
                        <span className="text-sm font-semibold text-gray-700">{t(org.zh, org.en)}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-8 text-right font-black text-orange-100 select-none" style={{ fontSize: "clamp(4rem, 8vw, 7rem)", lineHeight: 0.9 }}>
                  2026
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ── HIGHLIGHTS ── */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">VentureD</p>
          <h2 className="font-black text-[#0f0e2a] mb-5" style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)", lineHeight: 1.1 }}>
            {t("在这里，创意真正落地", "Where Ideas Become Real")}
          </h2>
          <p className="text-gray-500 leading-relaxed mb-14" style={{ fontSize: "15px", fontFamily: sans, maxWidth: "520px" }}>
            {t(
              "VentureD 不是展会，不是讲座——是一个让年轻创造者在有限时间内面对真实挑战、产出真实成果的创造现场。",
              "VentureD isn't an expo or a lecture — it's a creation ground where young builders face real challenges, with real resources, and deliver real outcomes."
            )}
          </p>

          <div className="space-y-5">
            {[
              {
                icon: "⚡", color: "#6366f1", gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                num: "30+", numLabel: t("驻场 Mentor", "On-site Mentors"),
                num2: "24", num2Label: t("合作企业", "Partners"),
                title: t("48 小时极限创造", "48-Hour Extreme Creation"),
                desc: t(
                  "每位参赛者只有 48 小时——从零开始组队、构思、开发，到 Demo Day 现场展示一个真正可运行的产品。30+ 位来自行业一线的 Mentor 全程驻场，24 家企业合作伙伴提供真实命题方向和开发资源。不接受 PPT，只接受 Demo。",
                  "Every participant gets 48 hours — from team formation to a live working demo at Demo Day. 30+ industry mentors on-site throughout. 24 partner companies providing real challenge tracks and dev resources. No slides accepted. Demos only."
                ),
              },
              {
                icon: "🌍", color: "#8b5cf6", gradient: "linear-gradient(135deg, #8b5cf6, #a855f7)",
                num: "8", numLabel: t("国家和地区", "Countries"),
                num2: "63", num2Label: t("海内外高校", "Universities"),
                title: t("跨国界的真实相遇", "Cross-Border Real Encounters"),
                desc: t(
                  "首届 VentureD 吸引了来自 8 个国家和地区、63 所高校的 500+ 名青年报名，最终 350 人相聚杭州。Day 2 夜间特别设立「科创之夜」，企业嘉宾、创业者与参赛者同场交流，不是 Panel，是真实的人与人的碰撞。",
                  "VentureD S1 attracted 500+ applicants from 8 countries and 63 universities. 350 gathered in Hangzhou. On Day 2, a special 'Innovation Night' brought together industry guests, founders and participants — not a panel, but a genuine meeting of people."
                ),
              },
              {
                icon: "🏆", color: "#f97316", gradient: "linear-gradient(135deg, #f97316, #ef4444)",
                num: "109", numLabel: t("完整项目", "Projects Built"),
                num2: "5", num2Label: t("竞赛赛道", "Tracks"),
                title: t("可见的创新成果", "Visible Innovation Output"),
                desc: t(
                  "48 小时结束时，120+ 支团队共产出 109 个完整项目——覆盖 AI Agent、具身智能、医疗科技、全球商业与前沿探索 5 大赛道。这些不是概念，是首届 VentureD 留下的真实答卷。",
                  "When the 48 hours ended, 120+ teams delivered 109 complete projects across 5 tracks — AI Agent, Physical AI, MedTech, Global Commerce, and Deep Space. Not concepts. Real output from the first edition of VentureD."
                ),
              },
            ].map((p, i) => (
              <div key={i} className="rounded-2xl border border-gray-100 hover:border-indigo-100 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 bg-white overflow-hidden">
                <div className="h-2" style={{ background: p.gradient }} />
                <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] gap-0">
                  <div className="flex flex-col items-center justify-center p-8 gap-2 border-b lg:border-b-0 lg:border-r border-gray-50 w-full lg:w-32"
                    style={{ background: `${p.color}06` }}>
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                      style={{ background: `${p.color}12`, border: `1.5px solid ${p.color}25` }}>
                      {p.icon}
                    </div>
                    <div className="text-3xl font-black leading-none mt-1" style={{ color: p.color }}>{p.num}</div>
                    <div className="text-[9px] font-semibold tracking-wider uppercase text-center" style={{ color: `${p.color}70` }}>{p.numLabel}</div>
                  </div>
                  <div className="p-8 lg:p-10">
                    <h3 className="font-black text-[#0f0e2a] mb-3" style={{ fontSize: "1.15rem" }}>{p.title}</h3>
                    <p className="text-gray-500 leading-relaxed" style={{ fontSize: "0.9rem", maxWidth: "620px" }}>{p.desc}</p>
                  </div>
                  <div className="flex lg:flex-col items-center lg:items-end justify-center gap-3 p-8 border-t lg:border-t-0 lg:border-l border-gray-50">
                    <div className="text-center">
                      <div className="text-2xl font-black" style={{ color: p.color }}>{p.num2}</div>
                      <div className="text-[9px] font-semibold tracking-wider uppercase text-gray-400 mt-1">{p.num2Label}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5 TRACKS TEASER ── */}
      <section className="py-24 px-6" style={{ background: "linear-gradient(135deg, #f5f3ff 0%, #ede8ff 50%, #f5f0ff 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">{t("五大竞赛赛道", "Five Competition Tracks")}</p>
              <h2 className="font-black text-[#0f0e2a]" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", lineHeight: 1.18 }}>
                {t("前沿命题，真实挑战", "Frontier Prompts, Real Challenges")}
              </h2>
            </div>
            <Link href="/events/hangzhou-2026#tracks"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold transition-all hover:bg-indigo-100 shrink-0"
              style={{ border: "1.5px solid rgba(99,102,241,0.3)", color: "#6366f1" }}>
              {t("查看赛道详情", "See Track Details")} →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
            {tracks.map((tr) => (
              <div key={tr.num} className="rounded-2xl border border-gray-100 hover:border-indigo-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white overflow-hidden">
                <div className="h-2" style={{ background: tr.gradient }} />
                <div className="p-6">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-4"
                    style={{ background: `${tr.color}12`, border: `1.5px solid ${tr.color}25` }}>
                    {tr.icon}
                  </div>
                  <h4 className="font-black text-[#0f0e2a] mb-1 text-sm">{tr.name}</h4>
                  <p className="text-xs font-semibold mb-3" style={{ color: tr.color }}>{tr.sub}</p>
                  <p className="text-xs text-gray-500 leading-relaxed mb-4">{tr.desc}</p>
                  <div className="flex items-center gap-1.5 pt-3 border-t border-gray-50">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: tr.color }} />
                    <span className="text-[10px] font-semibold uppercase tracking-wide" style={{ color: `${tr.color}80` }}>{tr.partner}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DARK ZONE: Concept Film + KK + Events ── */}
      <section style={{ background: "linear-gradient(180deg, #0a0820 0%, #141052 35%, #1a1760 55%, #141052 75%, #0a0820 100%)" }}>

        {/* Concept Film */}
        <div className="py-28 px-6 relative">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
            style={{ background: "radial-gradient(circle, #6366f1, transparent)" }} />
          <div className="max-w-4xl mx-auto relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-[0.2em] uppercase mb-7"
              style={{ background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.3)", color: "rgba(165,180,252,0.9)" }}>
              ✦ &nbsp;{t("先导片", "Concept Film")}
            </div>
            <h2 className="font-black text-white mb-10" style={{ fontFamily: serif, fontSize: "clamp(2rem, 4vw, 3.2rem)", lineHeight: 1.25, fontStyle: "italic" }}>
              {t("我们为什么做这件事", "Why We Built This")}
            </h2>
            <div className="rounded-2xl overflow-hidden" style={{ boxShadow: "0 40px 100px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.06)" }}>
              <video className="w-full block bg-black" controls preload="metadata">
                <source src="https://pub-58b8f832404042a48f7c9fa49beb52a4.r2.dev/VentureD%20Hackathon%202026%20%E5%BC%80%E5%9C%BA%E8%A7%86%E9%A2%91.mov" type="video/mp4" />
              </video>
            </div>
            <div className="flex items-center gap-3 mt-5">
              <div className="w-2 h-2 rounded-full bg-indigo-400/50" />
              <span className="text-xs font-semibold tracking-wider text-white/20" style={{ fontFamily: sans }}>
                {t("四位联合发起人 · VentureD 2026", "Four Co-Founders · VentureD 2026")}
              </span>
            </div>
          </div>
        </div>

        {/* Thin separator */}
        <div className="px-6"><div className="max-w-7xl mx-auto" style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(99,102,241,0.2) 20%, rgba(99,102,241,0.2) 80%, transparent)" }} /></div>

        {/* Kevin Kelly */}
        <div className="py-28 px-6 relative">
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full opacity-8 blur-3xl pointer-events-none"
            style={{ background: "radial-gradient(circle, #f97316, transparent)" }} />
          <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-[0.2em] uppercase mb-8"
                style={{ background: "rgba(249,115,22,0.12)", border: "1px solid rgba(249,115,22,0.3)", color: "rgba(253,186,116,0.9)" }}>
                ✦ &nbsp;{t("特邀对话", "Featured Conversation")}
              </div>
              <h2 className="font-black text-white mb-4" style={{ fontFamily: serif, fontSize: "clamp(3rem, 6vw, 5rem)", lineHeight: 1.05, fontStyle: "italic" }}>
                Kevin Kelly
              </h2>
              <p className="font-semibold tracking-wider uppercase mb-2" style={{ fontSize: "12px", color: "rgba(249,115,22,0.75)", fontFamily: sans }}>
                {t("《连线》杂志联合创始人 · 未来学家 · 作家", "Co-Founder of WIRED · Futurist · Author")}
              </p>
              <p className="font-medium mb-8" style={{ fontSize: "11px", color: "rgba(255,255,255,0.28)", letterSpacing: "0.06em", fontFamily: sans }}>
                《失控》《必然》《技术想要什么》
              </p>
              <p className="leading-relaxed" style={{ fontSize: "14px", fontWeight: 400, color: "rgba(255,255,255,0.38)", lineHeight: 1.85, fontFamily: sans }}>
                {t(
                  "首届 VentureD Hackathon 期间，我们与 Kevin Kelly 进行了一场关于 AI、创新与年轻一代创造力的深度对话。",
                  "During the inaugural VentureD Hackathon, we sat down with Kevin Kelly for an in-depth conversation on AI, innovation, and the creative potential of the next generation."
                )}
              </p>
            </div>
            <div className="relative">
              <div className="absolute inset-[-20px] pointer-events-none" style={{ background: "radial-gradient(ellipse at center, rgba(249,115,22,0.07) 0%, transparent 70%)" }} />
              <div className="relative z-10 rounded-2xl overflow-hidden" style={{ boxShadow: "0 32px 80px rgba(0,0,0,0.65), 0 0 0 1px rgba(249,115,22,0.15)" }}>
                <video className="w-full block bg-black" controls preload="metadata">
                  <source src="https://pub-163f24c15ab1457085011503577c4c75.r2.dev/%E5%87%AF%E6%96%87%E5%87%AF%E5%88%A9%E9%87%87%E8%AE%BF.mp4" type="video/mp4" />
                </video>
              </div>
              <div className="flex items-center gap-2 mt-4">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-400/50" />
                <span className="text-[10px] font-semibold tracking-wider uppercase text-white/20" style={{ fontFamily: sans }}>VentureD Hackathon 2026 · Hangzhou</span>
              </div>
            </div>
          </div>
        </div>

        {/* Thin separator */}
        <div className="px-6"><div className="max-w-7xl mx-auto" style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(99,102,241,0.2) 20%, rgba(99,102,241,0.2) 80%, transparent)" }} /></div>

        {/* Events */}
        <div className="py-28 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-[0.2em] uppercase mb-6"
                  style={{ background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.3)", color: "rgba(165,180,252,0.8)" }}>
                  Events · 活动
                </div>
                <h2 className="font-black text-white" style={{ fontFamily: serif, fontSize: "clamp(2.4rem, 5vw, 3.8rem)", lineHeight: 1.15, fontStyle: "italic" }}>
                  {t("VentureD 活动", "VentureD Events")}
                </h2>
              </div>
              <Link href="/events" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold shrink-0 transition-all hover:bg-white/10"
                style={{ border: "1.5px solid rgba(255,255,255,0.15)", color: "rgba(165,180,252,0.6)" }}>
                {t("查看全部", "View All")} →
              </Link>
            </div>

            {/* Featured — Hangzhou 2026 */}
            <Link href="/events/hangzhou-2026" className="group block mb-4 rounded-2xl overflow-hidden transition-all hover:opacity-95"
              style={{ background: "rgba(99,102,241,0.07)", border: "1px solid rgba(99,102,241,0.18)", backdropFilter: "blur(8px)" }}>
              <div className="h-0.5" style={{ background: "rgba(99,102,241,0.55)" }} />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="p-10 lg:p-14" style={{ borderRight: "1px solid rgba(255,255,255,0.05)" }}>
                  <div className="flex flex-wrap items-center gap-2 mb-8">
                    <span className="text-[9px] font-black tracking-[0.16em] uppercase px-3 py-1.5 rounded-full"
                      style={{ color: "#10b981", border: "1px solid rgba(16,185,129,0.35)", background: "rgba(16,185,129,0.08)" }}>
                      {t("已举办", "Completed")}
                    </span>
                    <span className="text-[9px] font-semibold tracking-[0.12em] uppercase" style={{ color: "rgba(255,255,255,0.18)" }}>
                      {t("旗舰活动", "Flagship Event")}
                    </span>
                  </div>
                  <h3 className="font-black text-white mb-2" style={{ fontFamily: serif, fontSize: "clamp(2.2rem, 3.8vw, 3.2rem)", lineHeight: 1.1 }}>
                    VentureD Hackathon
                  </h3>
                  <p className="font-semibold mb-6 tracking-wider" style={{ fontSize: "12px", color: "rgba(129,140,248,0.6)", fontFamily: sans }}>
                    {t("2026 首届 · 杭州 · 8 月 27–29 日", "2026 Inaugural · Hangzhou · Aug 27–29")}
                  </p>
                  <p className="leading-relaxed mb-8" style={{ fontSize: "14px", fontWeight: 400, color: "rgba(255,255,255,0.4)", lineHeight: 1.85, maxWidth: "420px", fontFamily: sans }}>
                    {t(
                      "首届 VentureD 旗舰赛事。48 小时，5 大前沿赛道，350 名来自全球的顶尖青年创造者在杭州完成了 109 个完整项目。",
                      "The inaugural VentureD flagship. 48 hours, 5 frontier tracks, 350 of the world's top young builders in Hangzhou — delivering 109 complete projects."
                    )}
                  </p>
                  <span className="text-xs font-bold tracking-wider text-indigo-300/60 group-hover:text-indigo-300 transition-colors" style={{ fontFamily: sans }}>
                    {t("查看完整回顾", "View Full Recap")} →
                  </span>
                </div>
                <div className="grid grid-cols-2 divide-x divide-y divide-white/5">
                  {[
                    { v: "350", l: t("参赛者", "Participants") },
                    { v: "109", l: t("完整项目", "Projects Built") },
                    { v: "5", l: t("竞赛赛道", "Competition Tracks") },
                    { v: "30+", l: t("驻场 Mentor", "On-site Mentors") },
                    { v: "24", l: t("合作企业", "Partner Companies") },
                    { v: "8", l: t("国家和地区", "Countries") },
                  ].map((s, i) => (
                    <div key={i} className="flex flex-col justify-center py-8 px-6">
                      <div className="font-black leading-none" style={{ fontFamily: serif, fontSize: "clamp(1.8rem, 3vw, 2.6rem)", color: "white" }}>{s.v}</div>
                      <div className="text-[10px] font-medium tracking-wider uppercase mt-2" style={{ color: "rgba(255,255,255,0.25)", fontFamily: sans }}>{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Link>

            {/* Secondary event cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  status: t("即将推出", "Coming Soon"), statusColor: "#f97316",
                  tag: t("中型活动", "Mid-Scale"), title: "Industry Night",
                  edition: t("产业主题之夜", "Industry Theme Night"),
                  desc: t("聚焦特定产业方向，邀请行业从业者、技术专家与年轻创造者同场，激发跨界合作。", "Focused on specific industry verticals — practitioners, tech experts and young builders in the same room, sparking cross-domain collaboration."),
                  gradient: "linear-gradient(135deg, #8b5cf6, #6366f1)",
                },
                {
                  status: t("即将推出", "Coming Soon"), statusColor: "#f97316",
                  tag: t("中型活动", "Mid-Scale"), title: "Founder Forum",
                  edition: t("创始人圆桌", "Founder Roundtable"),
                  desc: t("创业者与投资人面对面的深度交流，聚焦真实创业经历、行业洞察与早期项目机会。", "Founders and investors in deep conversation — real startup stories, industry insight, and early-stage project opportunities."),
                  gradient: "linear-gradient(135deg, #ec4899, #8b5cf6)",
                },
              ].map((e, i) => (
                <Link key={i} href="/events" className="group flex flex-col rounded-2xl overflow-hidden transition-all hover:opacity-90"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                  <div className="h-0.5" style={{ background: e.gradient }} />
                  <div className="p-8 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-[9px] font-black tracking-[0.16em] uppercase px-3 py-1.5 rounded-full"
                        style={{ color: e.statusColor, border: `1px solid ${e.statusColor}38`, background: `${e.statusColor}08` }}>
                        {e.status}
                      </span>
                      <span className="text-[9px] font-semibold tracking-wider uppercase" style={{ color: "rgba(255,255,255,0.18)" }}>{e.tag}</span>
                    </div>
                    <h3 className="font-black text-white mb-1 text-lg group-hover:opacity-80 transition-opacity">{e.title}</h3>
                    <p className="font-semibold tracking-wider mb-4" style={{ fontSize: "11px", color: "rgba(129,140,248,0.5)", fontFamily: sans }}>{e.edition}</p>
                    <p className="leading-relaxed flex-1" style={{ fontSize: "13px", fontWeight: 400, color: "rgba(255,255,255,0.35)", lineHeight: 1.8, fontFamily: sans }}>
                      {e.desc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PARTNERS ── */}
      <section className="py-24 px-6 overflow-hidden" style={{ background: "linear-gradient(135deg, #f5f3ff 0%, #ede8ff 50%, #f5f0ff 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">Partners</p>
              <h2 className="font-black text-[#0f0e2a]" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", lineHeight: 1.18 }}>
                {t("共同打造创新生态", "Building the Innovation Ecosystem Together")}
              </h2>
            </div>
            <span className="text-xs font-semibold tracking-[0.12em] uppercase text-indigo-300" style={{ fontFamily: sans }}>
              {t("科技 · 金融 · 教育 · 医疗", "Tech · Finance · Education · Healthcare")}
            </span>
          </div>

          {/* Row 1 */}
          <div className="relative mb-3">
            <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, #ede8ff, transparent)" }} />
            <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, #ede8ff, transparent)" }} />
            <div className="overflow-hidden">
              <div className="flex gap-3 animate-marquee" style={{ width: "max-content" }}>
                {[...partners, ...partners].map((p, i) => (
                  <div key={i} className="shrink-0 h-16 w-36 flex items-center justify-center px-4 bg-white rounded-xl transition-all hover:shadow-md"
                    style={{ border: "1px solid rgba(99,102,241,0.09)" }}>
                    <img src={p.img} alt={p.name} className="max-h-8 max-w-[108px] w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 2 */}
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, #ede8ff, transparent)" }} />
            <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, #ede8ff, transparent)" }} />
            <div className="overflow-hidden">
              <div className="flex gap-3 animate-marquee-reverse" style={{ width: "max-content" }}>
                {[...partners.slice(12), ...partners.slice(12)].map((p, i) => (
                  <div key={i} className="shrink-0 h-16 w-36 flex items-center justify-center px-4 bg-white rounded-xl transition-all hover:shadow-md"
                    style={{ border: "1px solid rgba(99,102,241,0.09)" }}>
                    <img src={p.img} alt={p.name} className="max-h-8 max-w-[108px] w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MEDIA COVERAGE ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">{t("媒体报道", "Media Coverage")}</p>
          <h2 className="font-black text-[#0f0e2a] mb-10" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1.18 }}>
            {t("VentureD 在全国引发广泛关注", "VentureD in the National Press")}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                outlet: "人民网", outletEn: "People's Daily Online", icon: "📰",
                href: "http://edu.people.com.cn/n1/2026/0902/c1006-40791189.html",
                gradient: "linear-gradient(135deg, #ef4444, #f97316)", color: "#ef4444",
                desc: t("人民网报道 VentureD 首届黑客松，聚焦科创赛事对青年创新人才培养的积极意义。", "People's Daily Online covers VentureD's inaugural hackathon and its role in cultivating young innovation talent."),
              },
              {
                outlet: "中国日报", outletEn: "China Daily", icon: "📄",
                href: "https://cnews.chinadaily.com.cn/a/202608/31/",
                gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "#6366f1",
                desc: t("中国日报深度报道首届 VentureD Hackathon，记录 350 名青年创造者在杭州的 48 小时。", "China Daily reports in depth on VentureD Hackathon, documenting 48 hours of 350 young builders in Hangzhou."),
              },
            ].map((article, i) => (
              <a key={i} href={article.href} target="_blank" rel="noopener noreferrer"
                className="group rounded-2xl border border-gray-100 hover:border-indigo-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white overflow-hidden block">
                <div className="h-2" style={{ background: article.gradient }} />
                <div className="p-8">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5"
                    style={{ background: `${article.color}12`, border: `1.5px solid ${article.color}25` }}>
                    {article.icon}
                  </div>
                  <h3 className="font-black text-[#0f0e2a] mb-1 text-lg">{article.outlet}</h3>
                  <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: `${article.color}80` }}>{article.outletEn}</p>
                  <p className="text-sm text-gray-500 leading-relaxed mb-5">{article.desc}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-bold group-hover:gap-3 transition-all" style={{ color: article.color }}>
                    {t("阅读报道", "Read Article")} →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative overflow-hidden py-36 px-6"
        style={{ background: "linear-gradient(150deg, #0f0e2a 0%, #1e1b6e 45%, #0f0e2a 100%)" }}>
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #6366f1, transparent)" }} />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-8 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #8b5cf6, transparent)" }} />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 select-none pointer-events-none" style={{ overflow: "hidden" }}>
          <span className="font-black block" style={{ fontFamily: serif, fontSize: "clamp(18rem, 30vw, 28rem)", lineHeight: 1, color: "rgba(99,102,241,0.06)", transform: "translateX(15%)" }}>V</span>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-[0.2em] uppercase mb-8"
            style={{ background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.3)", color: "rgba(165,180,252,1)" }}>
            ✦ &nbsp;Join Us
          </div>
          <h2 className="font-black text-white mb-7" style={{ fontFamily: serif, fontSize: "clamp(2.8rem, 6vw, 5.5rem)", lineHeight: 1.1, fontStyle: "italic" }}>
            {t("成为 VentureD 生态的一部分", "Become Part of the VentureD Ecosystem")}
          </h2>
          <p className="text-white/40 leading-relaxed mb-12 mx-auto" style={{ fontSize: "15px", fontFamily: sans, maxWidth: "460px" }}>
            {t("无论你是创造者、导师还是合作伙伴，都有你的位置。", "Whether you're a builder, mentor, or partner — there's a place for you here.")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-full text-white font-bold text-sm hover:opacity-90 transition-all"
              style={{ background: "linear-gradient(135deg, #6366f1, #4338ca)", boxShadow: "0 8px 28px rgba(99,102,241,0.35)" }}>
              {t("合作咨询", "Partner with Us")} →
            </Link>
            <Link href="/about"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-full font-bold text-sm transition-all hover:bg-white/10"
              style={{ border: "1.5px solid rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.80)" }}>
              {t("了解我们", "About Us")} →
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
