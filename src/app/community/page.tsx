"use client";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const serif = "var(--font-cormorant), Georgia, serif";
const sans = "var(--font-space-grotesk), sans-serif";

export default function CommunityPage() {
  const { t } = useLanguage();

  return (
    <div className="bg-white text-[#0f0e2a]">

      {/* ── HERO ── */}
      <section className="pt-40 pb-32 px-8 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #f8f7ff 0%, white 100%)" }}>
        <div className="absolute right-0 top-0 pointer-events-none" style={{ width: "600px", height: "600px", background: "radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 65%)", borderRadius: "50%", transform: "translate(20%, -20%)" }} />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-px" style={{ background: "rgba(99,102,241,0.45)" }} />
            <span style={{ fontFamily: sans, fontSize: "10px", fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase", color: "#6366f1" }}>
              {t("社群", "Community")}
            </span>
          </div>
          <h1 style={{ fontFamily: serif, fontSize: "clamp(3rem, 7vw, 6rem)", fontWeight: 600, color: "#0f0e2a", lineHeight: 1.05, marginBottom: "24px" }}>
            {t("VentureD 社群", "The VentureD Community")}
          </h1>
          <p style={{ fontFamily: sans, fontSize: "16px", fontWeight: 400, color: "rgba(15,14,42,0.45)", lineHeight: 1.9, maxWidth: "560px", marginBottom: "16px" }}>
            {t(
              "VentureD 不仅仅是一场活动。它是一个由青年创造者、行业 Mentor 与合作企业共同构成的持续成长的社群。",
              "VentureD is more than an event. It's a continuously growing community of young builders, industry mentors, and partner companies."
            )}
          </p>
        </div>
      </section>

      {/* ── WHO'S IN THE COMMUNITY ── */}
      <section className="py-20 px-8" style={{ borderTop: "1px solid rgba(99,102,241,0.07)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-10 h-px" style={{ background: "rgba(99,102,241,0.45)" }} />
            <span style={{ fontFamily: sans, fontSize: "10px", fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase", color: "#6366f1" }}>
              {t("社群构成", "Who's Here")}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                label: t("青年创造者", "Young Builders"),
                count: "350+",
                desc: t("来自 8 个国家和地区、63 所高校的参赛者——他们是 VentureD 社群的核心。", "Participants from 8 countries and 63 universities — the core of the VentureD community."),
                color: "#6366f1",
              },
              {
                label: t("行业 Mentor", "Industry Mentors"),
                count: "30+",
                desc: t("来自科技、医疗、金融、机器人等领域的一线 Mentor，驻场指导并持续与社群保持连接。", "Front-line mentors from tech, healthcare, finance, and robotics — on-site, and staying connected beyond the event."),
                color: "#8b5cf6",
              },
              {
                label: t("合作企业", "Partner Companies"),
                count: "24",
                desc: t("通过赛道命题、资源支持和现场驻场与社群深度互动的企业伙伴。", "Partner companies who engage deeply through challenge tracks, resources, and on-site presence."),
                color: "#f97316",
              },
            ].map((group, i) => (
              <div key={i} className="p-8" style={{ border: `1.5px solid ${group.color}22`, background: "white" }}>
                <div style={{ width: "3px", height: "28px", background: group.color, opacity: 0.5, marginBottom: "20px" }} />
                <span style={{ fontFamily: serif, fontSize: "clamp(2.5rem, 4vw, 3.5rem)", fontWeight: 700, color: group.color, lineHeight: 1, fontVariantNumeric: "tabular-nums", display: "block", marginBottom: "8px" }}>
                  {group.count}
                </span>
                <p style={{ fontFamily: sans, fontSize: "14px", fontWeight: 700, color: "#0f0e2a", marginBottom: "12px" }}>
                  {group.label}
                </p>
                <p style={{ fontFamily: sans, fontSize: "13px", fontWeight: 400, color: "rgba(15,14,42,0.48)", lineHeight: 1.8 }}>
                  {group.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW WE STAY CONNECTED ── */}
      <section className="py-20 px-8" style={{ background: "#f9f8ff", borderTop: "1px solid rgba(99,102,241,0.07)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="flex items-center gap-4 mb-7">
                <div className="w-10 h-px" style={{ background: "rgba(99,102,241,0.45)" }} />
                <span style={{ fontFamily: sans, fontSize: "10px", fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase", color: "#6366f1" }}>
                  {t("保持连接", "Stay Connected")}
                </span>
              </div>
              <h2 style={{ fontFamily: serif, fontSize: "clamp(2.2rem, 4vw, 3.2rem)", fontWeight: 600, color: "#0f0e2a", lineHeight: 1.15, marginBottom: "20px" }}>
                {t("活动之后\n社群继续", "After the Event,\nthe Community Continues")}
              </h2>
              <p style={{ fontFamily: sans, fontSize: "14px", fontWeight: 400, color: "rgba(15,14,42,0.5)", lineHeight: 1.9 }}>
                {t(
                  "VentureD 的连接不止于赛场。活动结束后，参赛者、导师与合作企业继续通过社群保持联系——分享资源、探索合作、持续成长。",
                  "VentureD connections don't end at the event. After the hackathon, participants, mentors, and partners continue through the community — sharing resources, exploring collaboration, and growing together."
                )}
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {[
                {
                  platform: "WeChat 公众号 & 视频号",
                  handle: "VentureDHackathon",
                  desc: t("第一时间获取活动动态、报名信息与社群精选内容", "Be first to hear about events, registrations, and curated community content"),
                  icon: "微",
                  color: "#07c160",
                },
                {
                  platform: "小红书",
                  handle: "Venture D · 49963026652",
                  desc: t("参赛者故事、活动现场记录与创新洞察", "Participant stories, event coverage, and innovation insights"),
                  icon: "红",
                  color: "#ff2442",
                },
                {
                  platform: t("邮件联系", "Email"),
                  handle: "zishenliu@gmail.com",
                  desc: t("活动合作、社群接入或一般咨询", "Event partnerships, community access, or general inquiries"),
                  icon: "✉",
                  color: "#6366f1",
                },
              ].map((ch, i) => (
                <div key={i} className="flex items-start gap-4 p-5" style={{ background: "white", border: "1px solid rgba(99,102,241,0.09)" }}>
                  <div className="w-10 h-10 flex items-center justify-center font-bold text-sm shrink-0"
                    style={{ border: `1.5px solid ${ch.color}40`, color: ch.color }}>
                    {ch.icon}
                  </div>
                  <div>
                    <p style={{ fontFamily: sans, fontSize: "11px", fontWeight: 700, color: "rgba(15,14,42,0.4)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "2px" }}>
                      {ch.platform}
                    </p>
                    <p style={{ fontFamily: sans, fontSize: "13px", fontWeight: 600, color: "#0f0e2a", marginBottom: "5px" }}>
                      {ch.handle}
                    </p>
                    <p style={{ fontFamily: sans, fontSize: "12px", fontWeight: 400, color: "rgba(15,14,42,0.45)", lineHeight: 1.7 }}>
                      {ch.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── JOIN ── */}
      <section className="py-20 px-8 relative overflow-hidden" style={{ background: "linear-gradient(150deg, #0f0e2a 0%, #1e1b6e 45%, #0f0e2a 100%)" }}>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" style={{ width: "500px", height: "500px", background: "radial-gradient(circle, rgba(99,102,241,0.10) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-7">
            <div className="w-10 h-px" style={{ background: "rgba(129,140,248,0.4)" }} />
            <span style={{ fontFamily: sans, fontSize: "10px", fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase", color: "rgba(129,140,248,0.55)" }}>
              {t("加入我们", "Join Us")}
            </span>
          </div>
          <h2 style={{ fontFamily: serif, fontSize: "clamp(2.4rem, 5vw, 4rem)", fontWeight: 600, fontStyle: "italic", color: "white", lineHeight: 1.1, marginBottom: "20px" }}>
            {t("成为社群的一部分", "Become Part of the Community")}
          </h2>
          <p style={{ fontFamily: sans, fontSize: "15px", fontWeight: 400, color: "rgba(255,255,255,0.4)", lineHeight: 1.85, marginBottom: "40px", maxWidth: "460px" }}>
            {t("无论你是创造者、导师还是合作伙伴，都有你的位置。VentureD Shanghai 2026 即将开放报名。", "Whether you're a builder, mentor, or partner — there's a place for you. VentureD Shanghai 2026 registration is opening soon.")}
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/events/shanghai-2026"
              className="inline-flex items-center gap-3 px-10 py-4 text-white font-semibold text-sm hover:opacity-88 transition-all"
              style={{ background: "linear-gradient(135deg, #6366f1, #4338ca)", letterSpacing: "0.07em", boxShadow: "0 8px 28px rgba(99,102,241,0.35)" }}>
              {t("探索上海 2026", "Explore Shanghai 2026")}
              <span style={{ opacity: 0.65 }}>→</span>
            </Link>
            <Link href="/contact"
              className="inline-flex items-center gap-3 px-10 py-4 font-semibold text-sm transition-all hover:bg-white/10"
              style={{ border: "1.5px solid rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.75)", letterSpacing: "0.07em" }}>
              {t("联系我们", "Get in Touch")}
              <span style={{ opacity: 0.45 }}>→</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
