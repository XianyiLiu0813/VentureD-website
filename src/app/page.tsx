"use client";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

// ── Partner logos ─────────────────────────────────────────────────────────────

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
];

// ── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const { lang, t } = useLanguage();

  const pillars = [
    {
      icon: "⚡",
      title: t("活动 IP 矩阵", "Event IP Matrix"),
      desc: t(
        "以 Hackathon 为旗舰，持续构建 Demo Day、Industry Night、Founder Forum 等多元创新活动生态，覆盖从创意萌芽到落地转化的全周期。",
        "With Hackathon as the flagship, we build a diverse innovation event ecosystem — Demo Day, Industry Night, Founder Forum and more — covering the full journey from idea to execution."
      ),
      color: "#6366f1",
    },
    {
      icon: "◈",
      title: t("人才社群", "Talent Community"),
      desc: t(
        "聚集全球青年学生、开发者与创业者，通过活动与内容持续沉淀，打造有影响力的创新人才社群网络。",
        "Bringing together students, developers and founders worldwide. Through events and content, we build a lasting community of next-gen innovators."
      ),
      color: "#8b5cf6",
    },
    {
      icon: "✦",
      title: t("企业合作", "Corporate Partnership"),
      desc: t(
        "为企业提供人才发现与招募、品牌在年轻科技群体中的深度曝光，以及与创新团队对接技术合作的完整价值通道。",
        "We give companies access to emerging talent, deep brand visibility among tech-savvy youth, and direct channels to collaborate with innovative teams."
      ),
      color: "#f97316",
    },
  ];

  const s1Stats = [
    { value: "500+", label: t("报名人数", "Applicants") },
    { value: "8", label: t("国家和地区", "Countries & Regions") },
    { value: "63", label: t("海内外高校", "Universities") },
    { value: "350", label: t("入选参赛者", "Participants") },
    { value: "109", label: t("完整项目产出", "Projects Built") },
  ];

  const events = [
    {
      status: t("已举办", "Completed"),
      statusColor: "#10b981",
      tag: t("旗舰活动", "Flagship"),
      title: "VentureD Hackathon",
      edition: t("2026 首届 · 杭州", "2026 Inaugural · Hangzhou"),
      desc: t(
        "48小时极限创造，350名青年在杭州共同构建 AI Agent 项目，产出109个可落地Demo。",
        "48 hours of extreme creation — 350 young innovators in Hangzhou built AI Agent projects, producing 109 working demos."
      ),
      link: "/services",
      gradient: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
    },
    {
      status: t("即将推出", "Coming Soon"),
      statusColor: "#f97316",
      tag: t("中型活动", "Mid-Scale"),
      title: "Demo Day",
      edition: t("项目展示与路演", "Project Showcase & Roadshow"),
      desc: t(
        "优秀项目面向投资人与行业专家的集中路演展示，连接创业者与资本资源。",
        "Selected projects pitch to investors and industry experts — connecting founders with capital and resources."
      ),
      link: "/services",
      gradient: "linear-gradient(135deg, #f97316 0%, #ef4444 100%)",
    },
    {
      status: t("即将推出", "Coming Soon"),
      statusColor: "#f97316",
      tag: t("中型活动", "Mid-Scale"),
      title: "Industry Night",
      edition: t("产业主题之夜", "Industry Theme Night"),
      desc: t(
        "聚焦特定产业方向，连接行业从业者、技术专家与年轻创造者，激发跨界合作。",
        "Focused on specific industry verticals, bringing together practitioners, tech experts and young builders for cross-domain collaboration."
      ),
      link: "/services",
      gradient: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)",
    },
    {
      status: t("即将推出", "Coming Soon"),
      statusColor: "#f97316",
      tag: t("中型活动", "Mid-Scale"),
      title: "Founder Forum",
      edition: t("创始人圆桌", "Founder Roundtable"),
      desc: t(
        "创业者与投资人面对面的深度交流，分享真实创业经历与行业洞察。",
        "Intimate roundtables between founders and investors — sharing real startup experiences and industry insights."
      ),
      link: "/services",
      gradient: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)",
    },
  ];

  return (
    <div className="bg-white text-[#0f0e2a]">

      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          backgroundImage: "url('/images/bg-scene.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0" style={{
          background: [
            "linear-gradient(to right, rgba(245,244,255,0.96) 0%, rgba(235,232,255,0.80) 40%, rgba(220,215,255,0.40) 65%, rgba(200,195,255,0.10) 85%, transparent 100%)",
            "linear-gradient(to bottom, rgba(255,255,255,0.10) 0%, transparent 40%)",
          ].join(", "),
        }} />

        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full" style={{ paddingTop: "100px", paddingBottom: "100px" }}>
          <div className="max-w-[660px]">
            {/* Badge */}
            <div className="mb-7 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest"
              style={{ background: "rgba(99,102,241,0.10)", border: "1px solid rgba(99,102,241,0.28)", color: "#4f46e5" }}>
              ✦ &nbsp;{t("青年创新平台 · Innovation Platform", "Innovation Platform · 青年创新平台")}
            </div>

            {/* Wordmark */}
            <h1 className="font-black leading-[0.88] tracking-tight mb-6" style={{ fontSize: "clamp(4rem, 11vw, 9.5rem)" }}>
              <span className="block text-[#1a1760]">
                VENTURE<span style={{ background: "linear-gradient(135deg,#f97316,#ef4444)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>D</span>
              </span>
            </h1>

            {/* Tagline */}
            <p className="text-[#1a1760] font-bold mb-3 leading-tight" style={{ fontSize: "clamp(1.2rem, 2.8vw, 1.75rem)" }}>
              {t("连接下一代科技人才与产业的创新平台", "The Innovation Platform Connecting Next-Gen Tech Talent with Industry")}
            </p>
            <p className="text-[#6366f1]/70 font-semibold mb-10 text-base leading-relaxed max-w-[520px]">
              {t(
                "不只是一场黑客松——通过活动 IP、人才社群与企业合作，推动真实创新持续落地。",
                "More than a hackathon — through events, talent community and corporate partnerships, we turn bold ideas into real-world impact."
              )}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link href="/services"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-bold text-sm shadow-xl hover:opacity-90 hover:-translate-y-0.5 transition-all"
                style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)", boxShadow: "0 8px 32px rgba(99,102,241,0.35)" }}>
                {t("了解活动 →", "Explore Events →")}
              </Link>
              <Link href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-sm transition-all hover:-translate-y-0.5"
                style={{ border: "2px solid rgba(99,102,241,0.35)", color: "#4338ca", background: "rgba(255,255,255,0.60)", backdropFilter: "blur(8px)" }}>
                {t("企业合作 →", "Partner with Us →")}
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40">
          <div className="w-px h-8 bg-indigo-400 animate-pulse" />
          <span className="text-[10px] tracking-widest text-indigo-400 font-semibold uppercase">Scroll</span>
        </div>
      </section>

      {/* ── FIRST EDITION STATS ── */}
      <section className="px-6 -mt-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl border border-indigo-100/60 px-4 py-5"
            style={{ boxShadow: "0 16px 48px rgba(99,102,241,0.13)" }}>
            <p className="text-center text-xs font-black tracking-[0.2em] text-gray-300 uppercase mb-4">
              {t("VentureD Hackathon 2026 · 首届成果", "VentureD Hackathon 2026 · First Edition")}
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-5 divide-x divide-gray-100">
              {s1Stats.map((s, i) => (
                <div key={i} className="flex flex-col items-center text-center px-4 py-2 gap-1">
                  <span className="text-2xl sm:text-3xl font-black text-[#6366f1] leading-none">{s.value}</span>
                  <span className="text-xs text-gray-500 font-medium leading-snug">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT IS VENTURED ── */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">What We Do</p>
            <h2 className="font-black leading-tight mb-4" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
              {t("VentureD 是什么？", "What is VentureD?")}
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
              {t(
                "从一次 Hackathon 出发，成长为一个连接人才、企业与创新资源的持续性平台生态。",
                "Starting from a Hackathon, growing into a continuous platform ecosystem connecting talent, companies and innovation resources."
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((p, i) => (
              <div key={i}
                className="rounded-3xl p-8 border border-gray-100 hover:border-indigo-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                style={{ background: `${p.color}06` }}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-6 shrink-0"
                  style={{ background: `${p.color}18`, border: `1.5px solid ${p.color}30` }}>
                  {p.icon}
                </div>
                <h3 className="font-black text-xl text-[#0f0e2a] mb-3">{p.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed flex-1">{p.desc}</p>
                <div className="mt-6 h-0.5 rounded-full w-12" style={{ background: `linear-gradient(90deg, ${p.color}, transparent)` }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EVENTS ── */}
      <section className="py-24 px-6" style={{ background: "linear-gradient(160deg, #0d0c28 0%, #1a1760 50%, #0d0c28 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs font-black tracking-[0.25em] text-indigo-400 uppercase mb-3">Events</p>
              <h2 className="font-black text-white leading-tight" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)" }}>
                {t("活动 IP 矩阵", "Event IP Matrix")}
              </h2>
            </div>
            <Link href="/services" className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-300 hover:text-white hover:gap-2 transition-all shrink-0">
              {t("查看全部 →", "View All →")}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {events.map((e, i) => (
              <Link key={i} href={e.link}
                className="group rounded-2xl overflow-hidden border border-white/10 hover:border-white/25 transition-all duration-300 hover:-translate-y-1 flex flex-col">
                {/* Color band */}
                <div className="h-1.5 w-full" style={{ background: e.gradient }} />
                <div className="p-6 flex flex-col flex-1 bg-white/5 backdrop-blur-sm">
                  {/* Status + tag */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-black tracking-widest px-2.5 py-1 rounded-full"
                      style={{ background: `${e.statusColor}22`, color: e.statusColor, border: `1px solid ${e.statusColor}44` }}>
                      {e.status}
                    </span>
                    <span className="text-[10px] text-white/40 font-semibold">{e.tag}</span>
                  </div>
                  <h3 className="text-white font-black text-lg mb-1 group-hover:opacity-80 transition-opacity">{e.title}</h3>
                  <p className="text-indigo-300 text-xs font-semibold mb-4">{e.edition}</p>
                  <p className="text-white/50 text-sm leading-relaxed flex-1">{e.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARTNERS ── */}
      <section className="py-24 px-6 border-t border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">Partners</p>
            <h2 className="font-black text-[#0f0e2a] leading-tight mb-3" style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}>
              {t("共同打造创新生态", "Building the Innovation Ecosystem Together")}
            </h2>
            <p className="text-gray-400 text-sm">{t("来自科技、金融、教育等领域的合作伙伴", "Partners across tech, finance, education and more")}</p>
          </div>

          {/* Marquee row 1 */}
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
              style={{ background: "linear-gradient(to right, white, transparent)" }} />
            <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
              style={{ background: "linear-gradient(to left, white, transparent)" }} />
            <div className="overflow-hidden">
              <div className="flex gap-6 animate-marquee" style={{ width: "max-content" }}>
                {[...partners, ...partners].map((p, i) => (
                  <div key={i}
                    className="shrink-0 h-16 w-36 rounded-xl border border-gray-100 flex items-center justify-center px-4 hover:border-indigo-200 hover:shadow-md transition-all bg-white">
                    <img src={p.img} alt={p.name} className="max-h-9 max-w-[110px] w-auto object-contain grayscale hover:grayscale-0 transition-all" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Marquee row 2 (reverse) */}
          <div className="relative mt-4">
            <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
              style={{ background: "linear-gradient(to right, white, transparent)" }} />
            <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
              style={{ background: "linear-gradient(to left, white, transparent)" }} />
            <div className="overflow-hidden">
              <div className="flex gap-6 animate-marquee-reverse" style={{ width: "max-content" }}>
                {[...partners.slice(12), ...partners.slice(12)].map((p, i) => (
                  <div key={i}
                    className="shrink-0 h-16 w-36 rounded-xl border border-gray-100 flex items-center justify-center px-4 hover:border-indigo-200 hover:shadow-md transition-all bg-white">
                    <img src={p.img} alt={p.name} className="max-h-9 max-w-[110px] w-auto object-contain grayscale hover:grayscale-0 transition-all" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-gray-400 mt-8">{t("更多合作伙伴持续加入中 · More partners joining", "More partners joining · 更多合作伙伴持续加入中")}</p>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6" style={{
        background: "linear-gradient(135deg, #f0f0ff 0%, #e8e4ff 50%, #f5f0ff 100%)",
      }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-4">Join Us</p>
          <h2 className="font-black text-[#0f0e2a] leading-tight mb-4" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)" }}>
            {t("成为 VentureD 生态的一部分", "Become Part of the VentureD Ecosystem")}
          </h2>
          <p className="text-gray-500 text-base leading-relaxed mb-10 max-w-xl mx-auto">
            {t(
              "无论你是创造者、导师还是企业伙伴，都有你的位置。",
              "Whether you're a builder, mentor, or corporate partner — there's a place for you here."
            )}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full text-white font-bold text-sm shadow-xl hover:opacity-90 hover:-translate-y-0.5 transition-all"
              style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)", boxShadow: "0 8px 32px rgba(99,102,241,0.30)" }}>
              {t("企业合作 →", "Partner with Us →")}
            </Link>
            <Link href="/about"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full font-bold text-sm transition-all hover:-translate-y-0.5"
              style={{ border: "2px solid rgba(99,102,241,0.30)", color: "#4338ca", background: "white" }}>
              {t("了解我们 →", "About Us →")}
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
