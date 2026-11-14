"use client";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function ServicesPage() {
  const { lang, t } = useLanguage();

  const stats = [
    { value: "500+", label: t("报名人数", "Applicants") },
    { value: "8", label: t("国家和地区", "Countries & Regions") },
    { value: "63", label: t("海内外高校", "Universities") },
    { value: "350", label: t("入选参赛者", "Selected Participants") },
    { value: "120+", label: t("创新团队", "Teams") },
    { value: "109", label: t("完整项目产出", "Projects Built") },
  ];

  const tracks = [
    {
      number: "01",
      emoji: "🗄️",
      title: t("Hardware · 硬件创新", "Hardware · Innovation"),
      subtitle: t("让 Agent 通过硬件触达真实世界", "Let Agents reach the physical world through hardware"),
      partner: "TiDB",
      partnerColor: "#6366f1",
      accent: "linear-gradient(135deg, #6366f1, #7c3aed)",
      accentColor: "#6366f1",
      desc: t(
        "从机器人、无人机、穿戴设备到智能终端，让 Agent 不再停留在屏幕中，而是拥有「感知、理解、执行」的能力。",
        "From robots, drones, and wearables to smart terminals — let Agents move beyond the screen with the ability to sense, understand, and act."
      ),
      prizes: [
        t("3 个企业实习 Offer", "3 Corporate Internship Offers"),
        t("9,000 美元数据库代金券", "$9,000 Database Credits"),
        t("优秀项目全球联展推广", "Top Projects in Global Exhibition"),
      ],
      tags: ["IoT", t("机器人", "Robotics"), t("无人机", "Drones"), t("穿戴设备", "Wearables")],
    },
    {
      number: "02",
      emoji: "🦾",
      title: t("Physical AI · 具身智能", "Physical AI · Embodied Intelligence"),
      subtitle: t("让 AI Agent 拥有实体，融合物理世界", "Give AI Agents a physical form, fusing with the real world"),
      partner: t("宇树科技", "Unitree Robotics"),
      partnerColor: "#3b82f6",
      accent: "linear-gradient(135deg, #3b82f6, #06b6d4)",
      accentColor: "#3b82f6",
      desc: t(
        "探索 AI 与物理世界融合的无限边界——让 AI Agent 拥有实体，感知、行动、改变世界。现场提供丰富机器人硬件与开发设备。",
        "Explore the limitless frontier where AI meets the physical world — give Agents a body to sense, act, and change the world. Rich robotics hardware and dev kits available on-site."
      ),
      prizes: [
        t("超多真实硬件与开发设备支持", "Full hardware & dev equipment support"),
        t("宇树科技 Physical AI Demo 机会", "Unitree Physical AI Demo opportunity"),
        t("现场机器人硬件开放体验", "On-site robotics hardware experience"),
      ],
      tags: ["Embodied AI", "Physical AI", "Hardware", "Robotics"],
    },
    {
      number: "03",
      emoji: "🌌",
      title: t("Deep Space · 深空探索", "Deep Space · Exploration"),
      subtitle: t("给天马行空的想法一个被创造的机会", "Give bold, unconventional ideas a chance to be built"),
      partner: t("群核科技", "Coohom"),
      partnerColor: "#ec4899",
      accent: "linear-gradient(135deg, #f472b6, #6366f1)",
      accentColor: "#ec4899",
      desc: t(
        "面向那些更前沿、更大胆、甚至看似不切实际的创意，鼓励年轻人探索未来生活、未来科技与未来世界的全新可能。",
        "For frontier, bold, and seemingly impossible ideas — encouraging young people to explore future living, future technology, and new possibilities in the world ahead."
      ),
      prizes: [
        t("空间智能课程与专家答疑", "Spatial Intelligence courses & expert Q&A"),
        t("aholo 平台及算力支持", "aholo platform & computing resources"),
        t("官方认证与训练营机会", "Official certification & training camp"),
      ],
      tags: ["Space Tech", t("未来科技", "Future Tech"), "Deep Tech", t("前沿探索", "Frontier")],
    },
    {
      number: "04",
      emoji: "🌐",
      title: t("Global Commerce · 全球商业", "Global Commerce"),
      subtitle: t("让 Agent 用真实数据判断什么值得走向世界", "Use real data Agents to judge what's worth going global"),
      partner: t("天识科技", "Antlinks"),
      partnerColor: "#f97316",
      accent: "linear-gradient(135deg, #f97316, #ef4444)",
      accentColor: "#f97316",
      desc: t(
        "基于真实市场数据与出海场景，用 Agent 判断什么值得走向世界，重塑全球商业体验。",
        "Powered by real market data and global commerce scenarios — use Agents to judge what's worth taking to the world and reimagine global business."
      ),
      prizes: [
        t("独有全球在地化电商 Live Agent", "Exclusive Global E-commerce Live Agent"),
        t("6 个线下训练营名额", "6 offline training camp slots"),
        t("1 个 Offer 直通名额", "1 direct internship Offer slot"),
      ],
      tags: ["E-commerce", "Fintech", t("出海", "Global"), "AI Retail"],
    },
    {
      number: "05",
      emoji: "🏥",
      title: t("Healthcare · 医疗创新", "Healthcare · Innovation"),
      subtitle: t("用 Agent 解决真实医疗场景的真实难题", "Use Agents to solve real problems in real clinical settings"),
      partner: t("德适科技", "Diagens"),
      partnerColor: "#059669",
      accent: "linear-gradient(135deg, #059669, #0d9488)",
      accentColor: "#059669",
      desc: t(
        "面向真实医疗场景的开放挑战，与企业专家并肩，用 AI Agent 解决临床与健康领域中最真实的问题，让技术真正服务于人。",
        "Real clinical challenges, real expert mentors — use AI Agents to solve genuine problems in healthcare and diagnostics, making technology serve people meaningfully."
      ),
      prizes: [
        t("真实医疗问题开放挑战", "Real clinical challenge problems"),
        t("企业专家驻场全程指导", "Enterprise experts on-site throughout"),
        t("实习 Offer 直通车", "Direct internship Offer opportunity"),
      ],
      tags: [t("医疗AI", "Medical AI"), t("临床", "Clinical"), t("健康科技", "HealthTech"), t("诊断", "Diagnostics")],
    },
  ];

  const flow = [
    { step: 1, name: "Dream Pitch", sub: t("灵感提出", "Idea Pitch"), time: t("Day 1 · 12:00–14:00", "Day 1 · 12:00–14:00"), icon: "💡", color: "#6366f1", items: [t("提出想法", "Pitch your idea"), t("找到队友", "Find teammates"), t("明确方向", "Clarify direction")] },
    { step: 2, name: "Define Sprint", sub: t("问题定义", "Define Sprint"), time: t("Day 1 · 16:00–19:00", "Day 1 · 16:00–19:00"), icon: "🎯", color: "#7c3aed", items: [t("明确用户痛点", "Define user pain points"), t("确定核心问题", "Identify core problem"), t("定义 MVP", "Define MVP")] },
    { step: 3, name: "D-Check 1", sub: "Concept Lock", time: t("Day 1 · 19:00", "Day 1 · 19:00"), icon: "🔒", color: "#f59e0b", checkpoint: true, items: [t("概念评审", "Concept review"), t("可行性验证", "Feasibility check"), t("锁定方向", "Lock direction")] },
    { step: 4, name: "Develop", sub: t("开发实现", "Build Phase"), time: t("Day 1–2 全程", "Day 1–2 Full"), icon: "💻", color: "#3b82f6", items: [t("AI Agent 开发", "AI Agent development"), t("硬件联调", "Hardware integration"), t("原型迭代", "Prototype iteration")] },
    { step: 5, name: "D-Check 2", sub: "Prototype Proof", time: t("Day 2 · 20:00", "Day 2 · 20:00"), icon: "💎", color: "#ec4899", checkpoint: true, items: [t("原型评审", "Prototype review"), t("功能验证", "Feature validation"), t("体验测试", "UX testing")] },
    { step: 6, name: "Delivery Sprint", sub: t("打磨完善", "Polish"), time: t("Day 3 · 09:00–16:00", "Day 3 · 09:00–16:00"), icon: "🚀", color: "#06b6d4", items: [t("完善功能", "Polish features"), t("优化体验", "Optimize UX"), t("准备展示材料", "Prepare demo materials")] },
    { step: 7, name: "Demo Day", sub: t("现场展示 & 颁奖", "Demo & Awards"), time: t("Day 3 · 16:00–20:00", "Day 3 · 16:00–20:00"), icon: "🏆", color: "#f59e0b", items: [t("现场 Pitch & 答辩", "Live pitch & Q&A"), t("评委打分", "Judge scoring"), t("赛道颁奖", "Track awards")] },
  ];

  const schedule = [
    {
      day: t("Day 1", "Day 1"), date: "08.27", title: t("开幕 · 破冰 · 开始创造", "Opening · Ice-Break · Start Building"),
      color: "#6366f1",
      items: [
        { time: "07:30", label: t("选手签到", "Participant Check-in") },
        { time: "09:00", label: t("开幕式 & 赞助商介绍", "Opening Ceremony & Sponsor Intro") },
        { time: "10:00", label: t("Workshop & 工具上手", "Workshop & Tool Onboarding") },
        { time: "12:00", label: "Dream Pitch — " + t("灵感提出 & 组队", "Idea Pitch & Team Formation") },
        { time: "16:00", label: "Define Sprint — " + t("问题定义", "Problem Definition") },
        { time: "19:00", label: "D-Check 1 · Concept Lock — " + t("概念锁定", "Concept Review") },
        { time: "19:00+", label: t("深夜开发 & Mentor 答疑", "Late-Night Build & Mentor Q&A") },
      ],
    },
    {
      day: t("Day 2", "Day 2"), date: "08.28", title: t("深度开发 · 科创之夜", "Deep Build · Innovation Night"),
      color: "#8b5cf6",
      items: [
        { time: "全天", label: t("Hackathon 开发主赛程", "Main Hackathon Build Phase") },
        { time: "全天", label: t("Mentor 驻场辅导（各赛道企业专家）", "On-site Mentor Coaching (Track Experts)") },
        { time: "20:00", label: "D-Check 2 · Prototype Proof — " + t("原型验证", "Prototype Review") },
        { time: "晚间", label: t("科创之夜 🌟 企业嘉宾 × 创业者交流分享", "Innovation Night 🌟 Industry Guest × Founder Talks") },
      ],
    },
    {
      day: t("Day 3", "Day 3"), date: "08.29", title: t("冲刺 · Demo Day · 颁奖", "Final Sprint · Demo Day · Awards"),
      color: "#f97316",
      items: [
        { time: "09:00", label: "Delivery Sprint — " + t("最终打磨 & 准备展示", "Final Polish & Demo Prep") },
        { time: "16:00", label: t("作品提交截止", "Submission Deadline") },
        { time: "16:00", label: t("Demo Day 开始 — 现场展示 & 评审", "Demo Day — Live Showcase & Judging") },
        { time: "17:00", label: t("各赛道 Pitch & 答辩", "Track Pitches & Q&A") },
        { time: "19:00", label: t("颁奖典礼 🏆", "Awards Ceremony 🏆") },
        { time: "21:00", label: t("闭幕 & 庆祝", "Closing & Celebration") },
      ],
    },
  ];

  const provided = lang === "en"
    ? ["AI Coding Agent Tools", "Hardware Dev Kits & Robotics Equipment", "Real-World Problem Tracks", "Expert Mentor Support (30+)", "Learning Resources & Docs", "Venue, Meals & Rest Areas", "Judging Rubric & Judge Panel", "Industry & Investor Networking"]
    : ["AI Coding Agent 工具支持", "丰富硬件开发套件与机器人设备", "真实场景命题方向", "30+ Mentor 专家全程驻场", "学习资料 & 技术文档", "场地、餐饮与休息区", "评审标准 & 专业评委团队", "出海 & 投资人对接机会"];

  const upcoming = [
    {
      title: "Industry Night",
      subtitle: t("产业主题之夜", "Industry Theme Night"),
      status: t("即将推出", "Coming Soon"),
      statusColor: "#f97316",
      gradient: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)",
      tag: t("中型活动", "Mid-Scale Event"),
      desc: t(
        "聚焦特定产业方向，连接行业从业者、技术专家与年轻创造者，激发跨界合作与深度对话。不只是演讲，而是真实连接。",
        "Focused on specific industry verticals — connecting practitioners, tech experts and young builders for deep cross-domain dialogue. Not just talks, but real connections."
      ),
      bullets: [
        t("行业专家演讲 & 圆桌讨论", "Industry expert talks & roundtables"),
        t("企业 × 人才精准匹配", "Corporate × talent precision matching"),
        t("创业项目对接展示", "Startup project showcase"),
      ],
    },
    {
      title: "Founder Forum",
      subtitle: t("创始人圆桌", "Founder Roundtable"),
      status: t("即将推出", "Coming Soon"),
      statusColor: "#f97316",
      gradient: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)",
      tag: t("小型精英活动", "Intimate Elite"),
      desc: t(
        "创业者与投资人面对面的深度交流，分享真实创业经历、行业洞察与资源连接。小而精，真诚深度。",
        "Intimate roundtables between founders and investors — sharing real startup experiences, industry insights and resource connections. Small, curated, and genuinely deep."
      ),
      bullets: [
        t("10–20 人精英小圆桌", "10–20 person elite roundtables"),
        t("真实创业故事分享", "Real founder story sharing"),
        t("投资人 1v1 对接", "Investor 1-on-1 matching"),
      ],
    },
    {
      title: "VentureD Hackathon S2",
      subtitle: t("第二届旗舰赛事 · 筹备中", "Season 2 Flagship · In Planning"),
      status: t("规划中", "In Planning"),
      statusColor: "#6366f1",
      gradient: "linear-gradient(135deg, #f97316 0%, #ef4444 100%)",
      tag: t("旗舰赛事", "Flagship Event"),
      desc: t(
        "第二届 VentureD Hackathon 正在筹备中。更大的规模、更多城市、更丰富的赛道，持续推动 AI 创新落地。",
        "The second VentureD Hackathon is in planning — bigger scale, more cities, richer tracks, continuing to drive AI innovation in the real world."
      ),
      bullets: [
        t("更多城市 & 更大规模", "More cities & larger scale"),
        t("全新赛道与合作企业", "New tracks & partner companies"),
        t("第一届优秀队伍特别通道", "Fast-track for S1 top teams"),
      ],
    },
  ];

  return (
    <div className="bg-white text-[#0f0e2a]">

      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden"
        style={{
          minHeight: "65vh",
          backgroundImage: "url('/images/bg-scene.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0" style={{
          background: "linear-gradient(135deg, rgba(15,14,42,0.88) 0%, rgba(26,23,96,0.82) 55%, rgba(99,102,241,0.30) 100%)",
        }} />
        {/* Decorative orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #8b5cf6, transparent)" }} />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #3b82f6, transparent)" }} />

        <div
          className="relative z-10 max-w-7xl mx-auto px-8 flex flex-col items-start justify-center"
          style={{ minHeight: "65vh", paddingTop: "120px", paddingBottom: "80px" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-[0.2em] uppercase mb-6 text-indigo-300"
            style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.35)" }}>
            ✦ &nbsp;{t("活动 IP 矩阵", "Event IP Matrix")}
          </div>
          <h1 className="font-black text-white mb-5 max-w-3xl" style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", lineHeight: 1.08 }}>
            {t("VentureD 活动生态", "VentureD Events")}
          </h1>
          <p className="text-indigo-200 max-w-2xl leading-relaxed mb-8" style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)" }}>
            {t(
              "从旗舰黑客松出发，打造多元活动 IP——连接创造者、企业与投资人的持续性创新场域。",
              "Starting from our flagship hackathon, building a multi-format event ecosystem — a continuous innovation arena connecting builders, corporates, and investors."
            )}
          </p>
          {/* Quick nav pills */}
          <div className="flex flex-wrap gap-3">
            {[
              { label: t("Hackathon 2026 回顾", "Hackathon 2026 Recap"), href: "#recap" },
              { label: t("五大赛道", "5 Tracks"), href: "#tracks" },
              { label: t("赛程流程", "Competition Flow"), href: "#flow" },
              { label: t("日程安排", "Event Schedule"), href: "#schedule" },
              { label: t("即将推出", "Coming Soon"), href: "#upcoming" },
            ].map((p) => (
              <a key={p.href} href={p.href}
                className="px-4 py-2 rounded-full text-sm font-semibold transition-all hover:bg-white/20"
                style={{ background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.20)", color: "rgba(255,255,255,0.85)" }}>
                {p.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── HACKATHON 2026 RECAP ── */}
      <section id="recap" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">Flagship · 旗舰活动</p>
              <h2 className="font-black mb-2" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", lineHeight: 1.15 }}>
                VentureD Hackathon{" "}
                <span style={{ background: "linear-gradient(135deg,#f97316,#ef4444)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>2026</span>
              </h2>
              <p className="text-gray-500 text-lg">{t("杭州 · 2026.08.27–08.29 · 第一届 · 48小时", "Hangzhou · Aug 27–29, 2026 · First Edition · 48 Hours")}</p>
            </div>
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-black text-sm shrink-0"
              style={{ background: "rgba(99,102,241,0.08)", border: "1.5px solid rgba(99,102,241,0.25)", color: "#6366f1" }}>
              ✓ &nbsp;{t("已圆满落幕", "Successfully Concluded")}
            </span>
          </div>

          {/* Stats */}
          <div className="rounded-2xl border border-indigo-100/60 px-4 py-6 mb-16"
            style={{ boxShadow: "0 16px 48px rgba(99,102,241,0.10)" }}>
            <p className="text-center text-xs font-black tracking-[0.2em] text-gray-300 uppercase mb-5">
              {t("第一届成果数据", "First Edition Outcomes")}
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-6 divide-x divide-gray-100">
              {stats.map((s, i) => (
                <div key={i} className="flex flex-col items-center text-center px-3 py-3 gap-1">
                  <span className="text-3xl sm:text-4xl font-black text-[#6366f1] leading-none">{s.value}</span>
                  <span className="text-xs text-gray-500 font-medium leading-snug mt-1">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20">
            <div>
              <h3 className="text-2xl font-black text-[#0f0e2a] mb-4">{t("关于这场黑客松", "About This Hackathon")}</h3>
              <p className="text-gray-600 leading-relaxed text-base mb-4">
                {t(
                  "VentureD Hackathon 2026 是 VentureD 的旗舰公益创新赛事，历时 48 小时，横跨三天，在杭州圆满举办。来自 8 个国家和地区、63 所海内外高校的 500+ 名青年踊跃报名，经层层筛选，350 名优秀青年相聚杭州，围绕 5 大前沿赛道展开极限创造，配备丰富硬件设备与开发支持。",
                  "VentureD Hackathon 2026 was VentureD's flagship innovation event — a 48-hour, 3-day competition held in Hangzhou. 500+ applicants from 8 countries and 63 universities competed for spots; 350 selected participants gathered in Hangzhou across 5 cutting-edge tracks, supported by rich hardware equipment and development resources."
                )}
              </p>
              <p className="text-gray-600 leading-relaxed text-base">
                {t(
                  "24 家来自科技、医疗、金融、机器人等领域的合作企业参与赞助与命题，30+ 位 Mentor 全程驻场指导。特别设立「科创之夜」——在 Day 2 晚间，企业嘉宾、创业者与参赛者共聚一堂，分享前沿洞察，激发真实连接。",
                  "24 partner companies from tech, healthcare, finance, and robotics co-sponsored and set challenges. 30+ expert mentors were on-site throughout. A special 'Innovation Night' on Day 2 brought together industry guests, founders, and participants for frontier insights and genuine connections."
                )}
              </p>
            </div>
            <div className="rounded-2xl p-7 border border-gray-100"
              style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.04) 0%, rgba(139,92,246,0.04) 100%)" }}>
              <h4 className="text-lg font-black text-[#0f0e2a] mb-5">{t("我们提供了什么", "What We Provided")}</h4>
              <div className="grid grid-cols-2 gap-2.5">
                {provided.map((r) => (
                  <div key={r} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] flex items-center justify-center text-white text-[10px] shrink-0">✓</span>
                    {r}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Videos */}
          <div className="mb-20">
            <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-2">Highlights · 精彩回顾</p>
            <h3 className="text-3xl font-black text-[#0f0e2a] mb-8">{t("活动视频", "Event Videos")}</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                <div className="px-5 py-3 flex items-center gap-2.5" style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.06), rgba(139,92,246,0.06))", borderBottom: "1px solid rgba(99,102,241,0.10)" }}>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#6366f1] shrink-0" />
                  <span className="text-sm font-bold text-[#0f0e2a]">{t("开幕式", "Opening Ceremony")}</span>
                </div>
                <video className="w-full block bg-black" controls preload="metadata" style={{ maxHeight: "320px", objectFit: "contain" }}>
                  <source src="https://pub-163f24c15ab1457085011503577c4c75.r2.dev/%E5%BC%80%E5%B9%95%E8%A7%86%E9%A2%91.mp4" type="video/mp4" />
                </video>
              </div>
              <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                <div className="px-5 py-3 flex items-center gap-2.5" style={{ background: "linear-gradient(135deg, rgba(249,115,22,0.06), rgba(239,68,68,0.06))", borderBottom: "1px solid rgba(249,115,22,0.10)" }}>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f97316] shrink-0" />
                  <span className="text-sm font-bold text-[#0f0e2a]">{t("颁奖典礼", "Awards Ceremony")}</span>
                </div>
                <video className="w-full block bg-black" controls preload="metadata" style={{ maxHeight: "320px", objectFit: "contain" }}>
                  <source src="https://pub-163f24c15ab1457085011503577c4c75.r2.dev/VentureD-2.m4v" type="video/mp4" />
                </video>
              </div>
            </div>
          </div>

          {/* 5 Tracks */}
          <div id="tracks">
            <div className="mb-10">
              <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-2">5 Tracks · 五大赛道</p>
              <h3 className="text-3xl font-black text-[#0f0e2a]">{t("五大竞赛赛道", "Five Competition Tracks")}</h3>
            </div>
            <div className="space-y-5">
              {tracks.map((tr, i) => (
                <div key={i} className="rounded-2xl overflow-hidden border border-gray-100 hover:border-indigo-100 hover:shadow-lg transition-all">
                  <div className="h-1.5" style={{ background: tr.accent }} />
                  <div className="p-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                      {/* Left */}
                      <div>
                        <div className="flex items-center gap-3 mb-4">
                          <span className="text-4xl">{tr.emoji}</span>
                          <div>
                            <div className="text-3xl font-black leading-none" style={{ background: tr.accent, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{tr.number}</div>
                            <span className="text-xs font-black px-2.5 py-0.5 rounded-full text-white inline-block mt-1" style={{ background: tr.accentColor }}>
                              {tr.partner}
                            </span>
                          </div>
                        </div>
                        <h4 className="font-black text-[#0f0e2a] text-xl mb-1">{tr.title}</h4>
                        <p className="text-sm font-semibold mb-4" style={{ color: tr.accentColor }}>{tr.subtitle}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {tr.tags.map((tag) => (
                            <span key={tag} className="text-xs px-2.5 py-1 rounded-full font-semibold"
                              style={{ background: `${tr.accentColor}12`, color: tr.accentColor, border: `1px solid ${tr.accentColor}30` }}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      {/* Middle */}
                      <div>
                        <p className="text-gray-600 text-sm leading-relaxed mb-5">{tr.desc}</p>
                      </div>
                      {/* Right: prizes */}
                      <div className="rounded-xl p-5" style={{ background: `${tr.accentColor}08`, border: `1px solid ${tr.accentColor}25` }}>
                        <div className="text-xs font-black tracking-[0.18em] uppercase mb-4 opacity-70" style={{ color: tr.accentColor }}>
                          🏆 {t("赛道奖励", "Track Prizes")}
                        </div>
                        <ul className="space-y-3">
                          {tr.prizes.map((p, j) => (
                            <li key={j} className="flex items-start gap-2.5 text-sm font-medium text-[#0f0e2a]">
                              <span className="shrink-0 mt-0.5" style={{ color: tr.accentColor }}>◆</span>
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── COMPETITION FLOW ── */}
      <section id="flow" className="py-24 px-6 border-t border-gray-100"
        style={{ background: "linear-gradient(180deg, #fafbff 0%, #f5f3ff 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">Competition Flow · 赛程流程</p>
            <h2 className="font-black text-[#0f0e2a] mb-3" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", lineHeight: 1.2 }}>
              {t("从一个想法到一个", "From an Idea to a")}{" "}
              <span style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                {t("可体验 Demo", "Live Demo")}
              </span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-base">
              {t("48 小时，从灵感到可体验 Demo，让 AI Agent 走出屏幕，进入真实世界。", "48 hours — from inspiration to a live Demo, letting AI Agents step off the screen and into the real world.")}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {flow.map((s, i) => (
              <div key={s.step} className="relative flex flex-col">
                {s.checkpoint && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
                    <span className="text-[10px] font-black text-white px-2 py-0.5 rounded-full whitespace-nowrap"
                      style={{ background: "#f59e0b", boxShadow: "0 2px 8px rgba(245,158,11,0.4)" }}>
                      ★ CHECK
                    </span>
                  </div>
                )}
                <div className="rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col h-full bg-white"
                  style={{ border: s.checkpoint ? "2px solid #f59e0b80" : "1px solid rgba(99,102,241,0.10)" }}>
                  <div className="px-3 pt-3 pb-2.5 flex items-start gap-2" style={{ background: `${s.color}10` }}>
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-black shrink-0"
                      style={{ background: s.color }}>{s.step}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] font-bold text-gray-400 mb-0.5 truncate">{s.time}</div>
                      <div className="font-black text-[#0f0e2a] text-xs leading-tight">{s.name}</div>
                      <div className="text-[10px] font-semibold mt-0.5" style={{ color: s.color }}>{s.sub}</div>
                    </div>
                    <span className="text-base shrink-0">{s.icon}</span>
                  </div>
                  <div className="px-3 py-2.5 flex-1">
                    <ul className="space-y-1">
                      {s.items.map((item, j) => (
                        <li key={j} className="text-gray-600 text-[11px] flex items-start gap-1.5">
                          <div className="w-1 h-1 rounded-full shrink-0 mt-1.5" style={{ background: s.color }} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                {/* Arrow */}
                {i < flow.length - 1 && (
                  <div className="hidden lg:flex absolute top-[22px] right-[-9px] z-10">
                    <svg width="18" height="10" viewBox="0 0 18 10" fill="none">
                      <path d="M0 5 H12 M9 1 L17 5 L9 9" stroke="rgba(99,102,241,0.30)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EVENT SCHEDULE ── */}
      <section id="schedule" className="py-24 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">Event Schedule · 日程安排</p>
            <h2 className="font-black text-[#0f0e2a]" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", lineHeight: 1.2 }}>
              {t("三天完整日程", "Three-Day Full Agenda")}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {schedule.map((day, di) => (
              <div key={di} className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                {/* Day header */}
                <div className="px-6 py-5" style={{ background: `${day.color}12`, borderBottom: `2px solid ${day.color}30` }}>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs font-black tracking-widest px-3 py-1 rounded-full text-white" style={{ background: day.color }}>
                      {day.day}
                    </span>
                    <span className="text-sm font-black text-gray-400">{day.date}</span>
                  </div>
                  <h4 className="font-black text-[#0f0e2a] text-base leading-tight">{day.title}</h4>
                </div>
                {/* Timeline items */}
                <div className="px-6 py-5 bg-white">
                  <div className="space-y-4">
                    {day.items.map((item, j) => (
                      <div key={j} className="flex gap-4 items-start">
                        <span className="text-xs font-black text-gray-300 w-12 shrink-0 pt-0.5 text-right">{item.time}</span>
                        <div className="flex items-start gap-2.5 flex-1">
                          <div className="w-2 h-2 rounded-full shrink-0 mt-1.5" style={{ background: day.color }} />
                          <span className="text-sm text-gray-700 leading-snug">{item.label}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── UPCOMING EVENTS ── */}
      <section id="upcoming" className="py-24 px-6"
        style={{ background: "linear-gradient(160deg, #0d0c28 0%, #1a1760 50%, #0d0c28 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <p className="text-xs font-black tracking-[0.25em] text-indigo-400 uppercase mb-3">Coming Soon · 即将推出</p>
            <h2 className="font-black text-white mb-3" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", lineHeight: 1.15 }}>
              {t("更多活动 IP，持续扩展", "More Events, Always Expanding")}
            </h2>
            <p className="text-indigo-300 text-lg max-w-2xl">
              {t(
                "VentureD 不止于黑客松。我们正在打造多元活动矩阵，覆盖不同规模与场景的创新需求。",
                "VentureD is more than a hackathon. We're building a multi-format event matrix covering diverse scales and innovation contexts."
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcoming.map((e, i) => (
              <div key={i}
                className="rounded-2xl overflow-hidden border border-white/10 hover:border-white/25 transition-all duration-300 hover:-translate-y-1 flex flex-col">
                <div className="h-1.5 w-full" style={{ background: e.gradient }} />
                <div className="p-7 flex flex-col flex-1 bg-white/5 backdrop-blur-sm">
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[10px] font-black tracking-widest px-2.5 py-1 rounded-full"
                      style={{ background: `${e.statusColor}22`, color: e.statusColor, border: `1px solid ${e.statusColor}44` }}>
                      {e.status}
                    </span>
                    <span className="text-[10px] text-white/40 font-semibold">{e.tag}</span>
                  </div>
                  <h3 className="text-white font-black text-xl mb-1">{e.title}</h3>
                  <p className="text-indigo-300 text-xs font-semibold mb-4">{e.subtitle}</p>
                  <p className="text-white/60 text-sm leading-relaxed mb-6 flex-1">{e.desc}</p>
                  <ul className="space-y-2.5 border-t border-white/10 pt-5">
                    {e.bullets.map((b, j) => (
                      <li key={j} className="flex items-center gap-2.5 text-sm text-white/70">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6" style={{
        background: "linear-gradient(135deg, #f0f0ff 0%, #e8e4ff 50%, #f5f0ff 100%)",
      }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-4">Partner · 合作</p>
          <h2 className="font-black text-[#0f0e2a] mb-4" style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", lineHeight: 1.18 }}>
            {t("参与下一场活动", "Join the Next Event")}
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
            {t(
              "无论是企业赞助、社群合作还是活动共创，欢迎与我们一起打造下一个创新时刻。",
              "Whether as a sponsor, community partner or co-creator — let's build the next innovation moment together."
            )}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full text-white font-bold text-base shadow-xl hover:opacity-90 hover:-translate-y-0.5 transition-all"
              style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)", boxShadow: "0 8px 32px rgba(99,102,241,0.30)" }}>
              {t("企业合作 →", "Partner with Us →")}
            </Link>
            <Link href="/about"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full font-bold text-base transition-all hover:-translate-y-0.5"
              style={{ border: "2px solid rgba(99,102,241,0.30)", color: "#4338ca", background: "white" }}>
              {t("了解我们 →", "About Us →")}
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
