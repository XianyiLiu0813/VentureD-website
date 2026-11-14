"use client";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
  const { t } = useLanguage();

  const team = [
    {
      name: "Andy",
      role: t("联合发起人", "Co-Founder"),
      img: "/images/team/andy.png",
      desc: t(
        "UCB 本科 | MIT Sloan MBA。曾举办 100+ 场创业活动，操盘 2000+ 人创新比赛。负责黑客松机制设计、国际化项目策划与青年创新生态连接。",
        "UCB undergrad | MIT Sloan MBA. Organized 100+ startup events and led 2000+ person competitions. Leads hackathon design, global program strategy, and youth innovation ecosystem."
      ),
      tags: ["MIT Sloan MBA", t("创新比赛", "Innovation Events"), t("国际化", "Global")],
      gradient: "linear-gradient(145deg, #6366f1, #4338ca)",
      light: "#6366f1",
    },
    {
      name: "Xianyi",
      role: t("联合发起人", "Co-Founder"),
      img: "/images/team/xianyi.png",
      desc: t(
        "南洋理工商学院｜新加坡国立大学创业硕士。第三十届 NTU 学联主席，长期参与青年社群建设与中新创新生态连接。负责 VentureD 国际合作与青年社群拓展。",
        "NTU Business School & NUS Entrepreneurship Master's. President of the 30th NTU Student Union. Long-term contributor to youth community building and China-Singapore innovation ecosystems. Leads VentureD's international partnerships and youth community growth."
      ),
      tags: ["NTU / NUS", t("青年社群", "Youth Community"), t("国际合作", "Global Partnerships")],
      gradient: "linear-gradient(145deg, #8b5cf6, #6d28d9)",
      light: "#8b5cf6",
    },
    {
      name: "Nicole",
      role: t("联合发起人", "Co-Founder"),
      img: "/images/team/nicole.png",
      desc: t(
        "前涂鸦智能全球品牌负责人。擅长科技品牌战略与全球传播，负责 VentureD 总项目统筹与品牌打造传播。",
        "Former Global Brand Director at Tuya Smart. Expert in tech brand strategy and global communications. Leads VentureD's overall project management and brand building."
      ),
      tags: [t("品牌战略", "Brand Strategy"), t("全球传播", "Global Comms"), t("项目统筹", "Operations")],
      gradient: "linear-gradient(145deg, #ec4899, #be185d)",
      light: "#ec4899",
    },
    {
      name: "Yann",
      role: t("联合发起人", "Co-Founder"),
      img: "/images/team/yann.png",
      desc: t(
        "沃顿商学院 | 克莱蒙特·麦肯纳学院经济学 & 金融学学士与硕士。拥有多年香港头部投行资产管理从业经历，负责活动生态统筹与资源整合。",
        "Wharton School | Claremont McKenna, BA & MA in Economics & Finance. Years at top-tier Hong Kong investment banks. Leads event ecosystem coordination and resource integration."
      ),
      tags: ["Wharton", t("投行背景", "Investment Banking"), t("资源整合", "Resource Integration")],
      gradient: "linear-gradient(145deg, #f97316, #c2410c)",
      light: "#f97316",
    },
  ];

  const values = [
    { emoji: "🚀", color: "#6366f1", title: t("创造优先", "Build First"), desc: t("想法只有付诸实践，才能改变世界。", "Ideas only change the world when they're built.") },
    { emoji: "🌍", color: "#3b82f6", title: t("全球视野", "Global Lens"), desc: t("立足中国，面向全球。创意没有边界。", "Rooted in China, facing the world. Ideas have no borders.") },
    { emoji: "🤝", color: "#8b5cf6", title: t("共同成长", "Grow Together"), desc: t("生态共建，每个人的成功让社区更强大。", "Every win makes the community stronger.") },
    { emoji: "⚡", color: "#f97316", title: t("极速迭代", "Rapid Iteration"), desc: t("快速验证，快速学习，快速进化。", "Validate fast, learn fast, evolve fast.") },
  ];

  return (
    <div className="bg-white text-[#0f0e2a]">

      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden"
        style={{
          minHeight: "100vh",
          backgroundImage: "url('/images/bg-city.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      >
        <div className="absolute inset-0" style={{
          background: "linear-gradient(160deg, rgba(10,8,36,0.95) 0%, rgba(26,23,96,0.90) 45%, rgba(99,102,241,0.18) 100%)",
        }} />
        {/* Orbs */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full opacity-10 blur-[80px] pointer-events-none"
          style={{ background: "radial-gradient(circle, #8b5cf6, transparent)" }} />
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #3b82f6, transparent)" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 flex flex-col items-center justify-center text-center"
          style={{ minHeight: "100vh", paddingTop: "130px", paddingBottom: "80px" }}>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-[0.2em] uppercase mb-8 text-indigo-300"
            style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.35)" }}>
            ✦ &nbsp;{t("关于 VentureD", "About VentureD")}
          </div>

          <h1 className="font-black text-white mb-8 max-w-4xl" style={{ fontSize: "clamp(3.5rem, 9vw, 7.5rem)", lineHeight: 0.97 }}>
            {t("我们相信", "We believe")}<br />
            <span style={{ background: "linear-gradient(135deg,#6366f1 0%,#8b5cf6 40%,#ec4899 70%,#f97316 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              {t("创意可以", "ideas can")}
            </span><br />
            <span className="text-white">{t("改变世界", "change the world")}</span>
          </h1>

          <p className="text-white/50 max-w-xl leading-relaxed mb-14" style={{ fontSize: "clamp(1rem, 1.8vw, 1.2rem)" }}>
            {t(
              "从杭州出发的公益创新赛事，推动真实的创造与碰撞。让年轻人用 48 小时，把想法变成现实。",
              "A public-interest innovation competition rooted in Hangzhou — driving real creation and connection. Giving young people 48 hours to turn ideas into reality."
            )}
          </p>

          {/* Team avatars center */}
          <div className="flex flex-col items-center gap-5 mb-14">
            <div className="flex -space-x-5">
              {team.map((m) => (
                <div key={m.name}
                  className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/20 shadow-xl"
                  style={{ background: m.gradient }}>
                  <img src={m.img} alt={m.name}
                    className="w-full h-full object-contain object-bottom"
                    style={{ filter: "brightness(1.15)" }} />
                </div>
              ))}
            </div>
            <div className="text-center">
              <div className="text-white font-bold">{t("4 位联合创始人", "4 Co-Founders")}</div>
              <div className="text-white/35 text-sm tracking-wider mt-1">MIT · NTU · Wharton · UCB</div>
            </div>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-px rounded-2xl overflow-hidden border border-white/10">
            {[
              { v: "2025", l: t("成立于杭州", "Founded in Hangzhou") },
              { v: "350", l: t("首届参与者", "S1 Participants") },
              { v: "24", l: t("合作企业", "Partner Companies") },
              { v: "30+", l: t("行业导师", "Expert Mentors") },
            ].map((s, i) => (
              <div key={i} className="flex flex-col items-center px-10 py-5 text-center"
                style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(12px)" }}>
                <span className="text-3xl font-black text-white leading-none">{s.v}</span>
                <span className="text-xs text-white/35 font-semibold mt-1.5">{s.l}</span>
              </div>
            ))}
          </div>

          {/* Scroll hint */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-30">
            <div className="w-px h-8 bg-indigo-400 animate-pulse" />
            <span className="text-[10px] tracking-widest text-indigo-400 font-semibold uppercase">Scroll</span>
          </div>
        </div>
      </section>

      {/* ── MANIFESTO ── */}
      <section className="py-28 px-6"
        style={{ background: "linear-gradient(160deg, #0d0c28 0%, #1a1760 50%, #0d0c28 100%)" }}>
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs font-black tracking-[0.25em] text-indigo-400 uppercase mb-8">Mission · 使命</p>
          <blockquote className="font-black text-white mb-10" style={{ fontSize: "clamp(1.8rem, 4.5vw, 3.5rem)", lineHeight: 1.28 }}>
            "
            {t(
              "当技术遇上创意，当年轻人拥有正确的平台与资源——一切皆有可能。",
              "When technology meets creativity, and young people have the right platform and resources — anything is possible."
            )}
            "
          </blockquote>
          <p className="text-indigo-300 leading-relaxed text-lg max-w-2xl mx-auto mb-16">
            {t(
              "VentureD 从一场 48 小时黑客松出发，不断成长。我们相信真正的创新需要真实的场域——不是 PPT，而是可以运行的 Demo；不是假设，而是真实的挑战。",
              "VentureD started as a 48-hour hackathon, and keeps growing. We believe real innovation requires real arenas — not slides, but working demos; not assumptions, but real challenges."
            )}
          </p>

          {/* Journey timeline */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-0">
            {[
              { year: "2025", label: t("成立 · 杭州", "Founded · Hangzhou"), color: "#6366f1" },
              { year: "2026.08", label: t("首届黑客松", "First Hackathon"), color: "#8b5cf6" },
              { year: "2026+", label: t("多城市 · 多 IP", "Multi-city · Multi-IP"), color: "#ec4899" },
            ].map((m, i, arr) => (
              <div key={i} className="flex items-center">
                <div className="flex flex-col items-center px-8">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3 font-black text-white text-xs"
                    style={{ background: m.color, boxShadow: `0 0 20px ${m.color}60` }}>
                    {i + 1}
                  </div>
                  <div className="text-white font-black text-sm mb-1">{m.year}</div>
                  <div className="text-white/40 text-xs">{m.label}</div>
                </div>
                {i < arr.length - 1 && (
                  <div className="hidden sm:block w-16 h-px bg-gradient-to-r from-white/20 to-white/5 shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-24 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">Values · 价值观</p>
              <h2 className="font-black text-[#0f0e2a]" style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", lineHeight: 1.2 }}>
                {t("驱动我们的", "What Drives Us")}
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <div key={i}
                className="group rounded-2xl border border-gray-100 hover:border-indigo-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden bg-white">
                <div className="h-2" style={{ background: `linear-gradient(135deg, ${v.color}, ${v.color}99)` }} />
                <div className="p-8">
                  <div className="absolute -right-3 -bottom-3 text-[100px] font-black leading-none pointer-events-none select-none"
                    style={{ color: `${v.color}06` }}>
                    {i + 1}
                  </div>
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-6 relative z-10"
                    style={{ background: `${v.color}12`, border: `1.5px solid ${v.color}25` }}>
                    {v.emoji}
                  </div>
                  <h4 className="font-black text-[#0f0e2a] text-xl mb-3 relative z-10">{v.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed relative z-10">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section id="team" className="py-24 px-6 border-t border-gray-100"
        style={{ background: "linear-gradient(180deg, #fafbff 0%, #f0edff 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">Team · 核心团队</p>
            <h2 className="font-black text-[#0f0e2a] mb-3" style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)" }}>
              {t("认识", "Meet the")}{" "}
              <span style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                VentureD {t("团队", "Team")}
              </span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-base">
              {t("MIT、Wharton、NTU——来自不同背景、同样热爱创造的年轻人。", "MIT, Wharton, NTU — young people from different backgrounds, united by the love of building.")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((m, i) => (
              <div key={i}
                className="group rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-400 flex flex-col bg-white">
                {/* Photo area with gradient overlay */}
                <div className="relative h-72 overflow-hidden" style={{ background: `${m.light}10` }}>
                  {/* Gradient bg decoration */}
                  <div className="absolute inset-0 opacity-30"
                    style={{ background: m.gradient }} />
                  <div className="absolute bottom-0 left-0 right-0 h-1/2"
                    style={{ background: "linear-gradient(to top, white, transparent)" }} />
                  <img src={m.img} alt={m.name}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[105%] w-auto object-contain object-bottom"
                    style={{ filter: "brightness(1.1)" }} />
                  {/* Top badge */}
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] font-black tracking-widest px-2.5 py-1 rounded-full text-white"
                      style={{ background: `${m.light}cc` }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
                {/* Info */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-black text-[#0f0e2a] text-xl leading-tight">{m.name}</h3>
                      <p className="text-sm font-semibold mt-0.5" style={{ color: m.light }}>{m.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-500 text-xs leading-relaxed mb-4 flex-1">{m.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {m.tags.map((tag) => (
                      <span key={tag} className="text-[11px] px-2.5 py-1 rounded-full font-semibold"
                        style={{ background: `${m.light}10`, color: m.light, border: `1px solid ${m.light}25` }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MASCOT ── */}
      <section className="py-24 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl overflow-hidden border border-indigo-100"
            style={{ background: "linear-gradient(135deg, #ede9ff 0%, #ddd6fe 60%, #e4e0ff 100%)" }}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Text */}
              <div className="p-14 flex flex-col justify-center">
                <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-4">Mascot · 吉祥物</p>
                <h2 className="font-black text-[#0f0e2a] leading-tight mb-5" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
                  {t("认识", "Meet")}{" "}
                  <span style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>D-Dog</span>
                  {" ——"}<br />{t("我们的潮酷吉祥物", "Our Iconic Mascot")}
                </h2>
                <p className="text-gray-600 leading-relaxed text-base mb-4">
                  {t(
                    "D-Dog 是一只永远充满活力的潮狗，戴着标志性的紫色棒球帽，身穿印有渐变「D」字的黑色卫衣，挂着 VentureD 定制耳机。",
                    "D-Dog is an ever-energetic trendy dog wearing an iconic purple baseball cap, a black hoodie with the gradient 'D' logo, and custom VentureD headphones."
                  )}
                </p>
                <p className="text-gray-600 leading-relaxed text-base">
                  {t("D-Dog 代表着 VentureD 的精神：", "D-Dog embodies the VentureD spirit: ")}
                  <span className="font-bold text-[#0f0e2a]">{t("年轻、酷、不按套路出牌", "young, cool, unconventional")}</span>
                  {t("，却始终充满创造力与热情。", " — yet always full of creativity and passion.")}
                </p>
              </div>
              {/* Mascots */}
              <div className="flex items-end justify-center gap-3 px-10 pt-10 overflow-hidden">
                {[
                  { src: "/images/mascot/mascot-peace.png", alt: "Peace", h: "h-52", mt: "mt-8" },
                  { src: "/images/mascot/mascot-celebrate.png", alt: "Celebrate", h: "h-64", mt: "mt-0" },
                  { src: "/images/mascot/mascot-boba.png", alt: "Chill", h: "h-52", mt: "mt-8" },
                ].map((pose, i) => (
                  <div key={i}
                    className={`${pose.mt} shrink-0 hover:-translate-y-2 transition-transform duration-300`}>
                    <img src={pose.src} alt={pose.alt}
                      className={`${pose.h} w-auto object-contain object-bottom drop-shadow-xl`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        className="py-28 relative overflow-hidden"
        style={{ background: "linear-gradient(180deg, #0a0820 0%, #141052 35%, #1a1760 55%, #141052 75%, #0a0820 100%)" }}
      >
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #6366f1, transparent)" }} />
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 rounded-full opacity-8 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #8b5cf6, transparent)" }} />
        <div className="absolute bottom-0 left-0 select-none pointer-events-none" style={{ overflow: "hidden" }}>
          <span className="font-black block" style={{ fontSize: "clamp(16rem, 28vw, 26rem)", lineHeight: 1, color: "rgba(99,102,241,0.025)", transform: "translate(-10%, 10%)" }}>V</span>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <p className="text-xs font-black tracking-[0.25em] text-indigo-400 uppercase mb-5">Join Us · 加入我们</p>
          <h2 className="font-black text-white leading-tight mb-5" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)" }}>
            {t("想加入 VentureD 大家庭？", "Want to Join the VentureD Family?")}
          </h2>
          <p className="text-white/50 text-lg mb-12 max-w-xl mx-auto leading-relaxed">
            {t(
              "我们始终在寻找热爱创造、敢于突破的伙伴。无论是合作企业还是团队成员，欢迎联系我们。",
              "We're always looking for partners who love to build and dare to break boundaries. Corporate partner or team member — we'd love to hear from you."
            )}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full text-white font-bold text-base shadow-xl hover:opacity-90 hover:-translate-y-0.5 transition-all"
              style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)", boxShadow: "0 8px 32px rgba(99,102,241,0.40)" }}>
              {t("企业合作 →", "Partner with Us →")}
            </Link>
            <Link href="/events"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full font-bold text-base transition-all hover:-translate-y-0.5"
              style={{ border: "2px solid rgba(255,255,255,0.20)", color: "rgba(255,255,255,0.80)" }}>
              {t("了解活动 →", "Explore Events →")}
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
