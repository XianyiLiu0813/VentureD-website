"use client";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const serif = "var(--font-cormorant), Georgia, serif";
const sans = "var(--font-space-grotesk), sans-serif";

export default function Hangzhou2026Page() {
  const { lang, t } = useLanguage();

  const stats = [
    { value: "500+", label: t("报名人数", "Applicants") },
    { value: "8", label: t("国家和地区", "Countries") },
    { value: "63", label: t("海内外高校", "Universities") },
    { value: "350", label: t("入选参赛者", "Participants") },
    { value: "120+", label: t("创新团队", "Teams") },
    { value: "109", label: t("完整项目", "Projects Built") },
  ];

  const tracks = [
    {
      num: "01", title: t("AI Agent", "AI Agent"), sub: t("智能 Agent", "Intelligent Agents"),
      partner: "TiDB", color: "#6366f1", icon: "🤖",
      desc: t("构建真正有用的 AI Agent 应用——从数据库驱动的智能查询到自主任务执行系统。", "Build genuinely useful AI Agent applications — from database-driven intelligent queries to autonomous task execution systems."),
      prizes: [t("3 个企业实习 Offer", "3 Corporate Internship Offers"), t("9,000 美元数据库代金券", "$9,000 Database Credits"), t("优秀项目全球联展推广", "Top Projects Global Exhibition")],
      gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    },
    {
      num: "02", title: t("Physical AI", "Physical AI"), sub: t("具身智能", "Embodied Intelligence"),
      partner: t("宇树科技", "Unitree"), color: "#3b82f6", icon: "🦾",
      desc: t("探索 AI 与物理世界融合的边界——让 AI Agent 拥有实体，感知、行动、改变世界。现场提供丰富机器人硬件。", "Explore where AI meets the physical world — give Agents a body to sense, act, and change reality. Rich robotics hardware on-site."),
      prizes: [t("超多真实硬件与开发设备支持", "Full hardware & dev equipment support"), t("宇树科技 Physical AI Demo 机会", "Unitree Physical AI Demo opportunity"), t("现场机器人硬件开放体验", "On-site robotics hardware experience")],
      gradient: "linear-gradient(135deg, #3b82f6, #6366f1)",
    },
    {
      num: "03", title: t("Deep Space", "Deep Space"), sub: t("前沿探索", "Frontier Exploration"),
      partner: t("群核科技", "Coohom"), color: "#db2777", icon: "🚀",
      desc: t("给最大胆的想法一个真实落地的机会——面向未来生活、未来科技与未来世界的可能性探索。", "Give the boldest ideas a chance to be built — exploring future living, future technology, and new possibilities ahead."),
      prizes: [t("空间智能课程与专家答疑", "Spatial Intelligence courses & expert Q&A"), t("aholo 平台及算力支持", "aholo platform & compute resources"), t("官方认证与训练营机会", "Official certification & camp")],
      gradient: "linear-gradient(135deg, #db2777, #9333ea)",
    },
    {
      num: "04", title: t("Global Commerce", "Global Commerce"), sub: t("全球商业", "Cross-Border Business"),
      partner: t("天识科技", "Antlinks"), color: "#d97706", icon: "🌐",
      desc: t("基于真实市场数据与出海场景，用 Agent 判断什么值得走向世界，重塑全球商业体验。", "Powered by real market data — use Agents to judge what's worth taking global and reimagine cross-border commerce."),
      prizes: [t("独有全球在地化电商 Live Agent", "Exclusive Global E-commerce Live Agent"), t("6 个线下训练营名额", "6 offline training camp slots"), t("1 个 Offer 直通名额", "1 direct internship Offer slot")],
      gradient: "linear-gradient(135deg, #d97706, #f97316)",
    },
    {
      num: "05", title: t("Healthcare", "Healthcare"), sub: t("医疗科技", "MedTech"),
      partner: t("德适科技", "Diagens"), color: "#059669", icon: "🏥",
      desc: t("面向真实医疗场景的开放挑战，与企业专家并肩，用 AI Agent 解决临床与健康领域中最真实的问题。", "Real clinical challenges, real expert mentors — use AI Agents to solve genuine problems in healthcare and diagnostics."),
      prizes: [t("真实医疗问题开放挑战", "Real clinical challenge problems"), t("企业专家驻场全程指导", "Enterprise experts on-site throughout"), t("实习 Offer 直通车", "Direct internship Offer opportunity")],
      gradient: "linear-gradient(135deg, #059669, #0d9488)",
    },
  ];

  const schedule = [
    {
      day: t("Day 1", "Day 1"), date: "08.27",
      title: t("开幕 · 破冰 · 开始创造", "Opening · Ice-Break · Build"),
      color: "#6366f1", gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
      items: [
        { time: "07:30", label: t("选手签到", "Check-in") },
        { time: "09:00", label: t("开幕式 & 赞助商介绍", "Opening Ceremony & Sponsor Intro") },
        { time: "10:00", label: t("Workshop & 工具上手", "Workshop & Tool Onboarding") },
        { time: "12:00", label: t("Dream Pitch — 灵感提出 & 组队", "Dream Pitch — Idea Pitch & Teams") },
        { time: "16:00", label: t("Define Sprint — 问题定义", "Define Sprint — Problem Definition") },
        { time: "19:00", label: t("D-Check 1 · Concept Lock", "D-Check 1 · Concept Lock") },
        { time: "19:00+", label: t("深夜开发 & Mentor 答疑", "Late-Night Build & Mentor Q&A") },
      ],
    },
    {
      day: t("Day 2", "Day 2"), date: "08.28",
      title: t("深度开发 · 科创之夜", "Deep Build · Innovation Night"),
      color: "#8b5cf6", gradient: "linear-gradient(135deg, #8b5cf6, #a855f7)",
      items: [
        { time: t("全天", "All day"), label: t("Hackathon 开发主赛程", "Main Build Phase") },
        { time: t("全天", "All day"), label: t("Mentor 驻场辅导", "On-site Mentor Coaching") },
        { time: "20:00", label: t("D-Check 2 · Prototype Proof", "D-Check 2 · Prototype Proof") },
        { time: t("晚间", "Evening"), label: t("科创之夜 ★ 企业嘉宾 × 创业者", "Innovation Night ★ Industry × Founders") },
      ],
    },
    {
      day: t("Day 3", "Day 3"), date: "08.29",
      title: t("冲刺 · Demo Day · 颁奖", "Final Sprint · Demo · Awards"),
      color: "#f97316", gradient: "linear-gradient(135deg, #f97316, #ef4444)",
      items: [
        { time: "09:00", label: t("Delivery Sprint — 最终打磨", "Delivery Sprint — Final Polish") },
        { time: "16:00", label: t("Demo Day — 现场展示 & 评审", "Demo Day — Live Showcase & Judging") },
        { time: "17:00", label: t("各赛道 Pitch & 答辩", "Track Pitches & Q&A") },
        { time: "19:00", label: t("颁奖典礼", "Awards Ceremony") },
        { time: "21:00", label: t("闭幕 & 庆祝", "Closing & Celebration") },
      ],
    },
  ];

  const photos = [
    { src: "/images/hangzhou/opening.jpg", alt: t("开幕式现场", "Opening Ceremony"), span: "lg:col-span-2 lg:row-span-2" },
    { src: "/images/hangzhou/keynote.jpg", alt: t("主旨演讲", "Keynote") },
    { src: "/images/hangzhou/hardware.jpg", alt: t("硬件赛道", "Hardware Track") },
    { src: "/images/hangzhou/hacking-1.jpg", alt: t("赛题开发", "Build Phase") },
    { src: "/images/hangzhou/tracks.jpg", alt: t("赛道展区", "Track Displays") },
    { src: "/images/hangzhou/group.jpg", alt: t("全体合影", "Group Photo"), span: "lg:col-span-2" },
  ];

  const provided = lang === "zh"
    ? ["AI Coding Agent 工具支持", "丰富硬件开发套件与机器人设备", "24 家合作企业真实场景命题", "30+ Mentor 专家全程驻场", "学习资料 & 技术文档", "场地、餐饮与休息区", "专业评委团队", "出海 & 投资人对接机会"]
    : ["AI Coding Agent Tools", "Hardware Dev Kits & Robotics Equipment", "Real-World Challenges from 24 Partners", "Expert Mentor Support (30+)", "Learning Resources & Technical Docs", "Venue, Meals & Rest Areas", "Professional Judge Panel", "Global & Investor Networking"];

  return (
    <div className="bg-white text-[#0f0e2a]">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden"
        style={{ minHeight: "70vh", backgroundImage: "url('/images/hangzhou/opening.jpg')", backgroundSize: "cover", backgroundPosition: "center top" }}>
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(15,14,42,0.90) 0%, rgba(26,23,96,0.82) 55%, rgba(99,102,241,0.25) 100%)" }} />
        <div className="absolute top-1/4 right-1/3 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #6366f1, transparent)" }} />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #8b5cf6, transparent)" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 flex flex-col justify-end"
          style={{ minHeight: "70vh", paddingTop: "150px", paddingBottom: "80px" }}>

          <div className="flex items-center gap-2 mb-10 text-xs font-semibold text-white/25">
            <Link href="/events" className="hover:text-white/60 transition-colors">{t("活动", "Events")}</Link>
            <span>/</span>
            <span>Hangzhou 2026</span>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-[0.2em] uppercase mb-8 self-start"
            style={{ background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.3)", color: "#10b981" }}>
            ✓ &nbsp;{t("首届旗舰赛事 · 已圆满落幕", "Inaugural Flagship · Completed")}
          </div>

          <h1 className="font-black text-white mb-3" style={{ fontSize: "clamp(3rem, 7vw, 6.5rem)", lineHeight: 1.03 }}>
            VentureD Hackathon
          </h1>
          <p className="font-black mb-8" style={{ fontSize: "clamp(1.8rem, 4vw, 3.2rem)", lineHeight: 1, color: "rgba(255,255,255,0.4)" }}>
            Hangzhou 2026
          </p>

          <div className="flex flex-wrap gap-2">
            {[
              { l: t("已举办", "Completed"), color: "#10b981", border: "rgba(16,185,129,0.3)", bg: "rgba(16,185,129,0.1)" },
              { l: t("杭州 · 2026.08.27–08.29", "Hangzhou · Aug 27–29, 2026"), color: "rgba(255,255,255,0.4)", border: "rgba(255,255,255,0.12)", bg: "transparent" },
              { l: t("首届 · 48 小时", "First Edition · 48 Hours"), color: "rgba(255,255,255,0.4)", border: "rgba(255,255,255,0.12)", bg: "transparent" },
            ].map((badge, i) => (
              <span key={i} className="text-xs font-semibold px-3 py-1.5 rounded-full"
                style={{ color: badge.color, border: `1px solid ${badge.border}`, background: badge.bg }}>
                {badge.l}
              </span>
            ))}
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

      {/* ── ABOUT ── */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">{t("活动回顾", "Event Recap")}</p>
              <h2 className="font-black text-[#0f0e2a] mb-6" style={{ fontSize: "clamp(2.2rem, 4vw, 3.4rem)", lineHeight: 1.15 }}>
                {t("首届 VentureD，在杭州诞生", "The First VentureD, Born in Hangzhou")}
              </h2>
              <p className="text-gray-500 leading-relaxed mb-5" style={{ fontSize: "0.95rem" }}>
                {t(
                  "VentureD Hackathon 2026 是 VentureD 的旗舰公益创新赛事，历时 48 小时，横跨三天，在杭州圆满举办。来自 8 个国家和地区、63 所海内外高校的 500+ 名青年踊跃报名，350 名参赛者围绕 5 大前沿赛道展开极限创造。",
                  "VentureD Hackathon 2026 was VentureD's inaugural flagship — a 48-hour, 3-day event in Hangzhou. 500+ applicants from 8 countries and 63 universities competed; 350 participants built across 5 cutting-edge tracks."
                )}
              </p>
              <p className="text-gray-500 leading-relaxed" style={{ fontSize: "0.95rem" }}>
                {t(
                  "24 家来自科技、医疗、金融、机器人等领域的合作企业参与命题，30+ 位 Mentor 全程驻场。特别设立「科创之夜」——企业嘉宾、创业者与参赛者同场，激发真实连接。",
                  "24 partner companies from tech, healthcare, finance, and robotics set challenges. 30+ expert mentors on-site throughout. A special 'Innovation Night' on Day 2 brought industry guests, founders, and participants together."
                )}
              </p>
            </div>
            <div className="rounded-2xl border border-gray-100 overflow-hidden">
              <div className="h-2" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6, #a855f7)" }} />
              <div className="p-8">
                <p className="text-xs font-black tracking-[0.22em] uppercase text-indigo-400 mb-5">{t("我们提供了什么", "What We Provided")}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {provided.map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-sm font-medium text-gray-700">
                      <span className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] shrink-0"
                        style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>✓</span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PHOTO GALLERY ── */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">{t("现场记录", "On Site")}</p>
          <h2 className="font-black text-[#0f0e2a] mb-10" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1.18 }}>
            {t("三天，定格的瞬间", "Three Days, Frozen in Time")}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[220px] gap-4">
            {photos.map((photo, i) => (
              <div key={i} className={`rounded-2xl overflow-hidden ${photo.span ?? ""}`}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  style={{ display: "block" }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VIDEOS ── */}
      <section className="py-20 px-6" style={{ background: "linear-gradient(135deg, #f5f3ff 0%, #ede8ff 50%, #f5f0ff 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">{t("精彩回顾", "Event Highlights")}</p>
          <h2 className="font-black text-[#0f0e2a] mb-10" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1.18 }}>
            {t("三天，留下什么", "Three Days, One Memory")}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {[
              { title: t("开幕式", "Opening Ceremony"), src: "https://pub-163f24c15ab1457085011503577c4c75.r2.dev/%E5%BC%80%E5%B9%95%E8%A7%86%E9%A2%91.mp4", type: "video/mp4", gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "#6366f1" },
              { title: t("颁奖典礼", "Awards Ceremony"), src: "https://pub-163f24c15ab1457085011503577c4c75.r2.dev/VentureD-2.m4v", type: "video/mp4", gradient: "linear-gradient(135deg, #f97316, #ef4444)", color: "#f97316" },
            ].map((v, i) => (
              <div key={i} className="rounded-2xl border border-gray-100 overflow-hidden bg-white hover:shadow-xl transition-all duration-300">
                <div className="h-2" style={{ background: v.gradient }} />
                <div className="flex items-center gap-3 px-5 py-3 border-b border-gray-50">
                  <div className="w-2 h-2 rounded-full" style={{ background: v.color }} />
                  <span className="text-sm font-black text-[#0f0e2a]">{v.title}</span>
                </div>
                <video className="w-full block bg-black" controls preload="metadata" style={{ maxHeight: "300px", objectFit: "contain" }}>
                  <source src={v.src} type={v.type} />
                </video>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5 TRACKS ── */}
      <section id="tracks" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">{t("五大竞赛赛道", "Five Competition Tracks")}</p>
          <h2 className="font-black text-[#0f0e2a] mb-12" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", lineHeight: 1.18 }}>
            {t("前沿命题，真实挑战", "Frontier Prompts, Real Challenges")}
          </h2>

          <div className="space-y-5">
            {tracks.map((tr) => (
              <div key={tr.num} className="rounded-2xl border border-gray-100 hover:border-indigo-100 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 bg-white overflow-hidden">
                <div className="h-2" style={{ background: tr.gradient }} />
                <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] gap-0">
                  {/* Left icon panel */}
                  <div className="flex flex-col items-center justify-center p-8 gap-3 border-b lg:border-b-0 lg:border-r border-gray-50 w-full lg:w-28"
                    style={{ background: `${tr.color}06` }}>
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                      style={{ background: `${tr.color}12`, border: `1.5px solid ${tr.color}25` }}>
                      {tr.icon}
                    </div>
                    <span className="text-xs font-black" style={{ color: `${tr.color}80` }}>{tr.num}</span>
                  </div>
                  {/* Main content */}
                  <div className="p-8">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <h3 className="font-black text-[#0f0e2a]" style={{ fontSize: "1.1rem" }}>{tr.title}</h3>
                      <span className="text-xs px-2.5 py-1 rounded-full font-semibold"
                        style={{ background: `${tr.color}12`, color: tr.color, border: `1px solid ${tr.color}25` }}>
                        {tr.sub}
                      </span>
                      <span className="text-xs text-gray-400 font-medium">{t("合作企业", "Partner")}: {tr.partner}</span>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">{tr.desc}</p>
                  </div>
                  {/* Right prizes */}
                  <div className="p-8 border-t lg:border-t-0 lg:border-l border-gray-50 min-w-[200px]">
                    <p className="text-[9px] font-black tracking-[0.15em] uppercase mb-3" style={{ color: `${tr.color}80` }}>{t("赛道奖励", "Prizes")}</p>
                    <div className="space-y-2">
                      {tr.prizes.map((p, j) => (
                        <div key={j} className="flex items-start gap-2 text-xs text-gray-500">
                          <span className="shrink-0 mt-0.5" style={{ color: tr.color }}>◆</span>
                          <span className="leading-relaxed">{p}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SCHEDULE ── */}
      <section className="py-24 px-6" style={{ background: "linear-gradient(135deg, #f5f3ff 0%, #ede8ff 50%, #f5f0ff 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">{t("赛程安排", "Schedule")}</p>
          <h2 className="font-black text-[#0f0e2a] mb-12" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", lineHeight: 1.18 }}>
            {t("三天三夜，极限创造", "72 Hours of Creation")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {schedule.map((day) => (
              <div key={day.day} className="rounded-2xl border border-gray-100 bg-white overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="h-2" style={{ background: day.gradient }} />
                <div className="p-7">
                  <div className="flex items-baseline justify-between mb-5">
                    <span className="font-black text-sm" style={{ color: day.color }}>{day.day}</span>
                    <span className="font-black text-3xl leading-none" style={{ color: `${day.color}18`, fontFamily: serif }}>{day.date}</span>
                  </div>
                  <h3 className="font-black text-[#0f0e2a] mb-5" style={{ fontSize: "0.9rem", lineHeight: 1.3 }}>{day.title}</h3>
                  <div className="space-y-3">
                    {day.items.map((item, j) => (
                      <div key={j} className="flex items-start gap-3">
                        <span className="text-[11px] font-semibold shrink-0 mt-0.5 w-14" style={{ color: `${day.color}80` }}>{item.time}</span>
                        <span className="text-xs text-gray-600 leading-relaxed">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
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
              "首届圆满结束，第二届已在筹备中。VentureD 旗舰赛事即将落地上海。",
              "The first edition wrapped successfully. The second is in the works — VentureD's flagship is heading to Shanghai."
            )}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/events/shanghai-2026" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white", boxShadow: "0 8px 28px rgba(249,115,22,0.35)" }}>
              {t("上海 2027 详情", "Shanghai 2027")} →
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
