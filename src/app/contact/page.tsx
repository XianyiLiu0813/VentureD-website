"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const partnerLogos = [
  { name: "TiDB", src: "/images/partners/tidb.png" },
  { name: "Antlinks", src: "/images/partners/antlinks.png" },
  { name: "Unitree", src: "/images/partners/unitree.png" },
  { name: "Diagens", src: "/images/partners/diagens.png" },
  { name: "China Unicom", src: "/images/partners/china-unicom.png" },
  { name: "AIPing", src: "/images/partners/aiping.png" },
  { name: "Guangmiao", src: "/images/partners/guangmiao.png" },
  { name: "Nebulon", src: "/images/partners/nebulon.png" },
  { name: "Zhihu", src: "/images/partners/zhihu.png" },
  { name: "HackQuest", src: "/images/partners/hackquest.png" },
  { name: "Chouzhou", src: "/images/partners/chouzhou.png" },
  { name: "OPC", src: "/images/partners/opc.png" },
  { name: "HSBC", src: "/images/partners/hsbc.png" },
  { name: "Qoder", src: "/images/partners/qoder.png" },
  { name: "ZION", src: "/images/partners/zion.png" },
  { name: "QCLaw", src: "/images/partners/qclaw.png" },
  { name: "EIC", src: "/images/partners/eic.png" },
  { name: "Rongsheng", src: "/images/partners/rongsheng.png" },
  { name: "Meihu", src: "/images/partners/meihu.png" },
  { name: "Manycore", src: "/images/partners/manycore.png" },
  { name: "NTU", src: "/images/partners/ntu.png" },
  { name: "ZJU", src: "/images/partners/zju.svg" },
  { name: "Hangzhou Global", src: "/images/partners/hangzhou-global.webp" },
  { name: "Shenzhen Innox", src: "/images/partners/shenzhen-innox.png" },
];

export default function ContactPage() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", company: "", email: "", wechat: "", type: "", message: "", website: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.email.trim() && !form.wechat.trim()) return setError(t("请填写邮箱或微信号，至少一项", "Please give an email or a WeChat ID"));
    setSubmitting(true);
    const res = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    setSubmitting(false);
    if (res?.ok) setSubmitted(true);
    else setError(data.error === "INVALID_EMAIL" ? t("邮箱格式不对", "That email doesn't look right")
      : data.error === "RATE_LIMITED" ? t("提交太频繁了，请稍后再试", "Too many submissions — try again later")
      : t("发送失败，请稍后再试，或直接发邮件到 zishenliu@gmail.com", "Couldn't send — try again, or email zishenliu@gmail.com"));
  };

  const valuePillars = [
    {
      icon: "🏆",
      num: "01",
      color: "#6366f1",
      title: t("接触顶尖青年创造者", "Connect with Top Young Builders"),
      desc: t(
        "与来自全球 63 所高校、经过层层筛选的顶尖青年创造者面对面交流。在 48 小时极限创造中，真实观察他们的思维方式与协作能力。",
        "Meet top young builders from 63 universities worldwide, selected through rigorous screening. Observe their thinking and collaboration skills firsthand through 48 hours of real creation."
      ),
      bullets: [
        t("赛道命题直接发现解决方案", "Track challenges surface real solutions"),
        t("企业专家 × 参赛者深度交流", "Expert × participant in-depth exchange"),
        t("评审环节近距离观察团队表现", "Close-up team observation through judging"),
      ],
    },
    {
      icon: "📢",
      num: "02",
      color: "#8b5cf6",
      title: t("品牌深度曝光", "Deep Brand Exposure"),
      desc: t(
        "从 Logo 展示到赛道冠名，VentureD 提供多层次品牌合作方案。350+ 参赛者与 24 家企业构成的活跃网络，将品牌影响力延伸至全球青年创新者社区。",
        "From logo placement to track naming rights, VentureD offers multi-tier brand partnership. 350+ participants and 24 partner companies create an active network reaching the global youth innovator community."
      ),
      bullets: [
        t("线下活动品牌展示与互动区", "On-site brand display & activation zone"),
        t("官网 & 社交媒体联合曝光", "Website & social media co-exposure"),
        t("赛道冠名权（如宇树、TiDB）", "Track naming rights (e.g. Unitree, TiDB)"),
      ],
    },
    {
      icon: "💡",
      num: "03",
      color: "#f97316",
      title: t("开放创新 & R&D", "Open Innovation & R&D"),
      desc: t(
        "将企业真实业务挑战带入竞赛赛道，获得来自数十支队伍的多元解决方案。低成本探索创新方向，发现有潜力的早期项目，甚至直接孵化内部创业机会。",
        "Bring real business challenges into competition tracks and receive diverse solutions from dozens of teams. Low-cost innovation exploration, discovery of promising early-stage projects."
      ),
      bullets: [
        t("企业命题 × 真实开发者解题", "Corporate challenges × real developer solutions"),
        t("多维度原型方案快速验证", "Multi-angle prototype rapid validation"),
        t("优秀项目后续合作通道", "Partnership pipeline for top projects"),
      ],
    },
  ];

  const partnerTypes = [
    {
      tier: t("主赞助商", "Title Sponsor"),
      gradient: "linear-gradient(135deg, #f97316, #ef4444)",
      accentColor: "#f97316",
      badge: t("旗舰级", "Flagship"),
      icon: "🥇",
      desc: t(
        "最高级别合作，品牌全场景深度绑定，享有赛事命名冠名权、最大 Logo 展示、专属展位与人才优先通道。",
        "Highest-tier partnership with full-scene brand integration — event naming rights, largest logo placement, dedicated booth, and prime speaking opportunities."
      ),
      perks: [
        t("赛事冠名权", "Event naming rights"),
        t("最大尺寸 Logo 全场展示", "Largest logo across all placements"),
        t("专属展位 & 互动体验区", "Dedicated booth & activation zone"),
        t("开幕 & 颁奖环节致辞", "Speaking slot at opening & awards"),
      ],
    },
    {
      tier: t("赛道合作方", "Track Partner"),
      gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
      accentColor: "#6366f1",
      badge: t("核心级", "Core"),
      icon: "🎯",
      desc: t(
        "命题一个专属赛道，围绕你的真实业务挑战与参赛者共同探索，直接获得来自数十支队伍的多元解决方案。",
        "Own a dedicated competition track — explore your real business challenges with participants and receive diverse solutions from dozens of teams."
      ),
      perks: [
        t("赛道命名权", "Track naming rights"),
        t("企业专家全程驻场", "Expert on-site throughout event"),
        t("所有队伍方案完整获取", "Full access to all team solutions"),
        t("赛道颁奖环节专属展示", "Dedicated track awards showcase"),
      ],
    },
    {
      tier: t("生态合作伙伴", "Ecosystem Partner"),
      gradient: "linear-gradient(135deg, #059669, #0d9488)",
      accentColor: "#059669",
      badge: t("成长级", "Growth"),
      icon: "🌱",
      desc: t(
        "适合希望接触年轻科技人才、扩展品牌影响力的企业。灵活的合作形式，从资源赞助到联合传播均可定制。",
        "Ideal for companies looking to engage young tech talent and expand brand reach. Flexible forms — from resource sponsorship to joint communications."
      ),
      perks: [
        t("品牌 Logo 展示", "Brand logo placement"),
        t("联合社媒推广", "Joint social media promotion"),
        t("资源赞助（算力/工具/课程）", "Resource sponsorship (compute/tools/courses)"),
        t("活动现场品牌露出", "On-site brand visibility"),
        t("活动后社区持续连接", "Post-event community engagement"),
      ],
    },
    {
      tier: t("媒体 & 内容合作", "Media & Content"),
      gradient: "linear-gradient(135deg, #ec4899, #8b5cf6)",
      accentColor: "#ec4899",
      badge: t("传播级", "Media"),
      icon: "📡",
      desc: t(
        "面向媒体、内容平台与教育机构，通过联合报道、内容共创与资讯传播，共同扩大 VentureD 创新影响力。",
        "For media, content platforms and education institutions — expand VentureD's innovation reach through joint coverage and co-created content."
      ),
      perks: [
        t("联合内容报道", "Joint content coverage"),
        t("独家赛事素材获取", "Exclusive event media materials"),
        t("互相渠道曝光置换", "Cross-channel exposure exchange"),
        t("受众资源共享", "Audience resource sharing"),
        t("后续活动优先合作权", "Priority for future events"),
      ],
    },
  ];

  const row1 = partnerLogos.slice(0, 12);
  const row2 = partnerLogos.slice(12, 24);

  return (
    <div className="bg-white text-[#0f0e2a]">

      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden"
        style={{
          minHeight: "70vh",
          backgroundImage: "url('/images/bg-city.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0" style={{
          background: "linear-gradient(135deg, rgba(15,14,42,0.93) 0%, rgba(26,23,96,0.88) 55%, rgba(99,102,241,0.20) 100%)",
        }} />
        {/* Floating orbs */}
        <div className="absolute top-1/4 right-1/3 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #f97316, transparent)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #8b5cf6, transparent)" }} />
        <div className="absolute top-1/2 left-1/4 w-48 h-48 rounded-full opacity-10 blur-2xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #3b82f6, transparent)" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-8 flex flex-col lg:flex-row items-center justify-between gap-16"
          style={{ minHeight: "70vh", paddingTop: "130px", paddingBottom: "80px" }}>

          {/* Left text */}
          <div className="flex-1 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-[0.2em] uppercase mb-7 text-orange-300"
              style={{ background: "rgba(249,115,22,0.15)", border: "1px solid rgba(249,115,22,0.35)" }}>
              ✦ &nbsp;{t("企业合作 & 社群", "Partnership & Community")}
            </div>
            <h1 className="font-black text-white mb-6" style={{ fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: 1.0 }}>
              {t("共同打造", "Build the")}<br />
              <span style={{ background: "linear-gradient(135deg,#f97316,#ef4444,#ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                {t("创新生态", "Innovation")}
              </span>
              {t("", "\nEcosystem")}
            </h1>
            <p className="text-white/60 leading-relaxed mb-10 max-w-lg" style={{ fontSize: "clamp(1rem, 1.8vw, 1.15rem)" }}>
              {t(
                "VentureD 连接企业与下一代科技人才。寻找人才、拓展品牌、探索创新——这里都有你的位置。",
                "VentureD connects companies with the next generation of tech talent. Find talent, expand your brand, explore innovation — there's a place for you here."
              )}
            </p>
            {/* Stats row */}
            <div className="flex flex-wrap gap-6">
              {[
                { v: "24", l: t("合作企业", "Partners") },
                { v: "180+", l: t("人才参与", "Talents") },
                { v: "30+", l: t("行业导师", "Mentors") },
                { v: "5", l: t("竞赛赛道", "Tracks") },
              ].map((s, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-black text-white leading-none">{s.v}</div>
                  <div className="text-xs text-white/40 font-semibold mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: quick nav card */}
          <div className="shrink-0 w-full lg:w-72">
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-white/5 backdrop-blur-md">
              <div className="px-6 py-5 border-b border-white/10">
                <p className="text-white/50 text-xs font-black tracking-widest uppercase">{t("快速导航", "Quick Nav")}</p>
              </div>
              {[
                { label: t("合作价值", "Partnership Value"), href: "#value", icon: "🏆" },
                { label: t("往届合作企业", "Past Partners"), href: "#logos", icon: "🤝" },
                { label: t("加入社群", "Join Community"), href: "#community", icon: "👥" },
                { label: t("立即联系", "Contact Us"), href: "#contact", icon: "✉️" },
              ].map((p) => (
                <a key={p.href} href={p.href}
                  className="flex items-center gap-3 px-6 py-3.5 text-white/70 hover:text-white hover:bg-white/10 transition-all text-sm font-semibold border-b border-white/5 last:border-0">
                  <span className="text-base w-6 text-center">{p.icon}</span>
                  {p.label}
                  <span className="ml-auto text-white/25">→</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUE PILLARS ── */}
      <section id="value" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">Why Partner · 为什么合作</p>
              <h2 className="font-black text-[#0f0e2a]" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", lineHeight: 1.18 }}>
                {t("与 VentureD 合作，你能获得什么", "What You Gain Partnering with VentureD")}
              </h2>
            </div>
            <p className="text-gray-500 text-base max-w-sm lg:text-right shrink-0">
              {t("从人才到品牌到创新，为合作企业提供实质性商业价值。", "From talent to brand to innovation — delivering real business value.")}
            </p>
          </div>

          <div className="space-y-5">
            {valuePillars.map((p, i) => (
              <div key={i}
                className="group rounded-2xl border border-gray-100 hover:border-indigo-100 hover:shadow-xl transition-all duration-300 overflow-hidden"
                style={{ background: i % 2 === 0 ? "white" : `${p.color}03` }}>
                <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] gap-0 items-stretch">
                  {/* Number + icon */}
                  <div className="flex flex-col items-center justify-center px-10 py-8 border-r border-gray-100 shrink-0"
                    style={{ background: `${p.color}08` }}>
                    <span className="text-5xl mb-3">{p.icon}</span>
                    <span className="text-3xl font-black" style={{ color: `${p.color}40` }}>{p.num}</span>
                  </div>
                  {/* Main content */}
                  <div className="px-10 py-8">
                    <h3 className="font-black text-2xl text-[#0f0e2a] mb-3">{p.title}</h3>
                    <p className="text-gray-500 text-base leading-relaxed max-w-2xl">{p.desc}</p>
                  </div>
                  {/* Bullets */}
                  <div className="px-10 py-8 border-l border-gray-100 min-w-[260px] flex flex-col justify-center gap-3">
                    {p.bullets.map((b, j) => (
                      <div key={j} className="flex items-center gap-2.5 text-sm font-medium text-gray-700">
                        <span className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] shrink-0"
                          style={{ background: `linear-gradient(135deg, ${p.color}, ${p.color}bb)` }}>✓</span>
                        {b}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARTNER TYPES ── */}
      <section className="py-24 px-6 border-t border-gray-100"
        style={{ background: "linear-gradient(180deg, #0d0c28 0%, #1a1760 60%, #0d0c28 100%)" }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-black tracking-[0.25em] text-indigo-400 uppercase mb-4">Partnership · 企业合作</p>
          <h2 className="font-black text-white leading-tight mb-4" style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)" }}>
            {t("欢迎联系我们", "Get in Touch")}
          </h2>
          <p className="text-indigo-300 text-lg leading-relaxed mb-14 max-w-xl mx-auto">
            {t(
              "合作形式灵活多样，欢迎扫码添加微信，告诉我们你的想法。",
              "Partnership is flexible and open. Scan to add us on WeChat and tell us what you have in mind."
            )}
          </p>
          <div className="inline-flex flex-col items-center gap-5">
            <div className="rounded-2xl overflow-hidden border border-white/20 shadow-2xl"
              style={{ background: "rgba(255,255,255,0.97)", padding: "20px" }}>
              <img
                src="/images/qr-wechat.jpg"
                alt="VentureD WeChat QR Code"
                className="w-52 h-52 object-contain block"
              />
            </div>
            <p className="text-white/50 text-sm font-medium">{t("扫码添加微信", "Scan to add on WeChat")}</p>
            <a href="mailto:zishenliu@gmail.com"
              className="flex items-center gap-2 text-indigo-300 hover:text-white transition-colors text-sm font-semibold">
              <span>✉️</span> zishenliu@gmail.com
            </a>
          </div>
        </div>
      </section>

      {/* ── PARTNER LOGOS MARQUEE ── */}
      <section id="logos" className="py-24 px-6 border-t border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto mb-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">Past Partners · 往届合作企业</p>
              <h2 className="font-black text-[#0f0e2a] leading-tight" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)" }}>
                {t("24 家企业共同参与首届", "24 Companies, First Edition")}
              </h2>
            </div>
            <p className="text-gray-400 text-base shrink-0">{t("科技 · 金融 · 医疗 · 机器人 · 教育", "Tech · Finance · Healthcare · Robotics · Education")}</p>
          </div>
        </div>

        {/* Row 1 */}
        <div className="relative mb-4">
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to right, white, transparent)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to left, white, transparent)" }} />
          <div className="overflow-hidden">
            <div className="flex gap-4 animate-marquee" style={{ width: "max-content" }}>
              {[...row1, ...row1].map((logo, i) => (
                <div key={i}
                  className="w-32 h-20 rounded-xl border border-gray-100 bg-white flex items-center justify-center p-3 hover:border-indigo-200 hover:shadow-md transition-all shrink-0">
                  <img src={logo.src} alt={logo.name} className="max-w-full max-h-full object-contain" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to right, white, transparent)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to left, white, transparent)" }} />
          <div className="overflow-hidden">
            <div className="flex gap-4 animate-marquee-reverse" style={{ width: "max-content" }}>
              {[...row2, ...row2].map((logo, i) => (
                <div key={i}
                  className="w-32 h-20 rounded-xl border border-gray-100 bg-white flex items-center justify-center p-3 hover:border-indigo-200 hover:shadow-md transition-all shrink-0">
                  <img src={logo.src} alt={logo.name} className="max-w-full max-h-full object-contain" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="text-center text-gray-400 text-sm mt-8">
          {t("更多合作伙伴持续加入中 · 欢迎成为下一届合作企业", "More partners joining · Welcome to join the next edition")}
        </p>
      </section>

      {/* ── COMMUNITY ── */}
      <section id="community" className="py-24 px-6 border-t border-gray-100"
        style={{ background: "linear-gradient(135deg, #f5f3ff 0%, #ede8ff 50%, #f5f0ff 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">Community · 社群</p>
            <h2 className="font-black text-[#0f0e2a] leading-tight mb-3" style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)" }}>
              {t("加入 VentureD 创新社群", "Join the VentureD Community")}
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              {t("创造者、导师、合作伙伴共同构成持续运转的创新生态。", "Builders, mentors, and partners together form a continuously thriving innovation ecosystem.")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "👨‍💻",
                color: "#6366f1",
                title: t("创造者社群", "Builders Community"),
                size: "500+",
                desc: t("来自全国各地的 AI 创业者、开发者与设计师，持续分享项目进展、技术洞察与合作机会。", "AI builders, developers, and designers from across China — continuously sharing project updates, tech insights, and collaboration opportunities."),
                tags: [t("AI 开发者", "AI Devs"), t("创业者", "Builders"), t("设计师", "Designers")],
                ctaLabel: t("加入微信群", "Join WeChat Group"),
                ctaType: "qr" as const,
              },
              {
                icon: "🎓",
                color: "#8b5cf6",
                title: t("导师 & 专家网络", "Mentor Network"),
                size: "30+",
                desc: t("来自科技、医疗、金融、机器人等领域的资深从业者与创业者，为创造者提供持续指导与资源连接。", "Senior practitioners and founders from tech, healthcare, finance, and robotics — providing ongoing guidance and resource connections to creators."),
                tags: [t("行业专家", "Industry Experts"), t("连续创业者", "Serial Founders"), t("投资人", "Investors")],
                ctaLabel: t("申请成为导师", "Apply as Mentor"),
                ctaType: "link" as const,
              },
              {
                icon: "🏢",
                color: "#f97316",
                title: t("企业合作网络", "Corporate Network"),
                size: "24+",
                desc: t("已与 24 家来自科技、医疗、金融等领域的企业建立合作，持续欢迎更多企业加入创新生态共建。", "Partnerships with 24+ companies across tech, healthcare, and finance — always welcoming more companies to co-build the innovation ecosystem."),
                tags: ["TiDB", t("宇树科技", "Unitree"), "HSBC", t("中国联通", "China Unicom")],
                ctaLabel: t("成为合作企业", "Become a Partner"),
                ctaType: "link" as const,
              },
            ].map((g, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden border border-indigo-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                {/* Color top bar */}
                <div className="h-2" style={{ background: `linear-gradient(135deg, ${g.color}, ${g.color}88)` }} />
                <div className="p-8 flex flex-col h-full">
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                      style={{ background: `${g.color}12`, border: `1.5px solid ${g.color}25` }}>
                      {g.icon}
                    </div>
                    <div>
                      <h3 className="font-black text-[#0f0e2a] text-xl leading-tight">{g.title}</h3>
                      <span className="text-3xl font-black" style={{ color: g.color }}>{g.size}</span>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5 flex-1">{g.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {g.tags.map((tag, j) => (
                      <span key={j} className="text-xs px-2.5 py-1 rounded-full font-semibold"
                        style={{ background: `${g.color}10`, color: g.color, border: `1px solid ${g.color}25` }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  {g.ctaType === "qr" ? (
                    <div className="flex items-center gap-4 pt-5 border-t border-gray-100">
                      <img src="/images/qr-wechat.jpg" alt="QR" className="w-16 h-16 rounded-xl object-contain border border-gray-100 shrink-0" />
                      <div>
                        <p className="font-bold text-[#0f0e2a] text-sm">{g.ctaLabel}</p>
                        <p className="text-gray-400 text-xs mt-0.5">{t("微信扫码加入", "Scan WeChat QR to join")}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="pt-5 border-t border-gray-100">
                      <a href="#contact"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all hover:opacity-80"
                        style={{ background: `${g.color}15`, color: g.color, border: `1.5px solid ${g.color}35` }}>
                        {g.ctaLabel} →
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-28 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-14 items-start">

            {/* Left: heading + info */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">Contact · 联系</p>
                <h2 className="font-black text-[#0f0e2a] leading-tight mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
                  {t("开始你的合作之旅", "Start Your Partnership")}
                </h2>
                <p className="text-gray-500 text-base leading-relaxed">
                  {t("填写表单，我们会在 24 小时内与你取得联系，发送合作方案。", "Fill in the form and we'll reach out within 24 hours with partnership details.")}
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { icon: "✉️", label: "Email", value: "zishenliu@gmail.com", sub: t("24h 内回复", "Reply within 24h") },
                  { icon: "💬", label: t("微信公众号", "WeChat"), value: "VentureDHackathon", sub: t("搜索公众号关注", "Search & follow") },
                  { icon: "📍", label: t("所在地", "Location"), value: t("中国 · 杭州", "Hangzhou, China"), sub: "" },
                ].map((c, i) => (
                  <div key={i} className="flex items-start gap-4 p-5 rounded-2xl border border-gray-100 bg-white hover:border-indigo-100 transition-colors">
                    <span className="text-2xl shrink-0 mt-0.5">{c.icon}</span>
                    <div>
                      <div className="text-xs font-black text-gray-400 uppercase tracking-wider mb-0.5">{c.label}</div>
                      <div className="font-bold text-[#0f0e2a] text-sm">{c.value}</div>
                      {c.sub && <div className="text-gray-400 text-xs mt-0.5">{c.sub}</div>}
                    </div>
                  </div>
                ))}
              </div>

              {/* WeChat QR */}
              <div className="flex items-center gap-5 p-5 rounded-2xl border border-indigo-100 bg-white">
                <img src="/images/qr-wechat.jpg" alt="WeChat QR" className="w-20 h-20 rounded-xl object-contain border border-gray-100 shrink-0" />
                <div>
                  <div className="font-black text-[#0f0e2a] mb-1 text-sm">{t("微信扫码联系", "WeChat Scan to Connect")}</div>
                  <div className="text-gray-400 text-xs leading-snug">{t("扫码关注公众号，或添加工作人员微信直接沟通", "Scan to follow our account or add our team WeChat")}</div>
                </div>
              </div>

              {/* Socials */}
              <div>
                <p className="text-gray-400 text-sm mb-3">{t("关注我们", "Follow Us")}</p>
                <div className="flex gap-2">
                  <div className="relative group">
                    <button aria-label="WeChat"
                      className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-[#07c160] hover:text-[#07c160] transition-colors text-xs font-bold">微</button>
                    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden group-hover:block z-20">
                      <div className="bg-white rounded-2xl p-3 shadow-xl border border-gray-100 flex flex-col items-center gap-2">
                        <img src="/images/qr-wechat.jpg" alt="WeChat QR" className="w-28 h-28 rounded-xl object-contain" />
                        <p className="text-[10px] text-gray-400 whitespace-nowrap">VentureDHackathon</p>
                      </div>
                      <div className="w-3 h-3 bg-white border-r border-b border-gray-100 rotate-45 mx-auto -mt-1.5" />
                    </div>
                  </div>
                  {[{ label: "LinkedIn", icon: "in" }, { label: "X", icon: "𝕏" }, { label: "Instagram", icon: "◉" }, { label: "YouTube", icon: "▶" }].map((s) => (
                    <button key={s.label} aria-label={s.label}
                      className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-[#6366f1] hover:text-[#6366f1] transition-colors text-xs font-bold">
                      {s.icon}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl border border-gray-100 shadow-sm bg-white p-10">
                <h3 className="font-black text-[#0f0e2a] text-2xl mb-7">{t("发送合作申请", "Send Partnership Inquiry")}</h3>
                {submitted ? (
                  <div className="text-center py-10">
                    <div className="text-5xl mb-4">🎉</div>
                    <h4 className="font-black text-[#0f0e2a] text-2xl mb-3">{t("消息已发送！", "Message Sent!")}</h4>
                    <p className="text-gray-500 mb-6">{t("感谢你的联系，我们会在 24 小时内回复你。", "Thanks for reaching out — we'll get back to you within 24 hours.")}</p>
                    <button
                      className="px-7 py-3 rounded-full font-bold text-sm transition-all hover:-translate-y-0.5"
                      style={{ border: "2px solid rgba(99,102,241,0.30)", color: "#4338ca" }}
                      onClick={() => { setSubmitted(false); setForm({ name: "", company: "", email: "", wechat: "", type: "", message: "", website: "" }); }}>
                      {t("发送新消息", "Send Another")}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <input name="website" value={form.website} onChange={handleChange} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-gray-600 text-sm font-semibold mb-2">{t("姓名 *", "Name *")}</label>
                        <input name="name" value={form.name} onChange={handleChange} required
                          placeholder={t("你的名字", "Your name")}
                          className="w-full bg-[#f8f7ff] border border-indigo-100 rounded-xl px-4 py-3 text-[#0f0e2a] placeholder-gray-400 focus:outline-none focus:border-[#6366f1] transition-colors text-sm" />
                      </div>
                      <div>
                        <label className="block text-gray-600 text-sm font-semibold mb-2">{t("公司 / 机构", "Company")}</label>
                        <input name="company" value={form.company} onChange={handleChange}
                          placeholder={t("公司或机构名称", "Company name")}
                          className="w-full bg-[#f8f7ff] border border-indigo-100 rounded-xl px-4 py-3 text-[#0f0e2a] placeholder-gray-400 focus:outline-none focus:border-[#6366f1] transition-colors text-sm" />
                      </div>
                    </div>
                    <div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-gray-600 text-sm font-semibold mb-2">{t("邮箱", "Email")}</label>
                          <input name="email" type="email" value={form.email} onChange={handleChange}
                            placeholder="your@email.com"
                            className="w-full bg-[#f8f7ff] border border-indigo-100 rounded-xl px-4 py-3 text-[#0f0e2a] placeholder-gray-400 focus:outline-none focus:border-[#6366f1] transition-colors text-sm" />
                        </div>
                        <div>
                          <label className="block text-gray-600 text-sm font-semibold mb-2">{t("微信号", "WeChat ID")}</label>
                          <input name="wechat" value={form.wechat} onChange={handleChange}
                            placeholder={t("方便我们加你", "So we can add you")}
                            className="w-full bg-[#f8f7ff] border border-indigo-100 rounded-xl px-4 py-3 text-[#0f0e2a] placeholder-gray-400 focus:outline-none focus:border-[#6366f1] transition-colors text-sm" />
                        </div>
                      </div>
                      <p className="text-xs text-gray-400 mt-2">{t("邮箱和微信至少填一项 *", "Email or WeChat — at least one *")}</p>
                    </div>
                    <div>
                      <label className="block text-gray-600 text-sm font-semibold mb-2">{t("合作类型", "Partnership Type")}</label>
                      <select name="type" value={form.type} onChange={handleChange}
                        className="w-full bg-[#f8f7ff] border border-indigo-100 rounded-xl px-4 py-3 text-[#0f0e2a] focus:outline-none focus:border-[#6366f1] transition-colors appearance-none cursor-pointer text-sm">
                        <option value="">{t("请选择合作类型", "Select type")}</option>
                        <option value="title">{t("主赞助商", "Title Sponsor")}</option>
                        <option value="track">{t("赛道合作方", "Track Partner")}</option>
                        <option value="ecosystem">{t("生态合作伙伴", "Ecosystem Partner")}</option>
                        <option value="media">{t("媒体 & 内容合作", "Media Partner")}</option>
                        <option value="mentor">{t("导师 / 评委申请", "Mentor / Judge")}</option>
                        <option value="community">{t("加入创造者社群", "Join Community")}</option>
                        <option value="other">{t("其他", "Other")}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-600 text-sm font-semibold mb-2">{t("消息 *", "Message *")}</label>
                      <textarea name="message" value={form.message} onChange={handleChange} required rows={5}
                        placeholder={t("简单介绍你的合作想法或需求...", "Briefly describe your partnership idea or needs...")}
                        className="w-full bg-[#f8f7ff] border border-indigo-100 rounded-xl px-4 py-3 text-[#0f0e2a] placeholder-gray-400 focus:outline-none focus:border-[#6366f1] transition-colors resize-none text-sm" />
                    </div>
                    {error && <p className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-700">{error}</p>}
                    <p className="text-xs text-gray-400">{t("提交即表示你同意我们按照", "By sending you agree to our")} <Link href="/privacy" className="text-indigo-500 font-semibold">{t("《隐私说明》", "Privacy Notice")}</Link>{t("处理你的联系信息。", ".")}</p>
                    <button type="submit" disabled={submitting}
                      className="w-full py-4 rounded-full text-white font-bold text-base shadow-lg hover:opacity-90 hover:-translate-y-0.5 transition-all disabled:opacity-60"
                      style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)", boxShadow: "0 8px 32px rgba(99,102,241,0.30)" }}>
                      {submitting ? t("发送中...", "Sending...") : t("发送合作申请 →", "Send Inquiry →")}
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
