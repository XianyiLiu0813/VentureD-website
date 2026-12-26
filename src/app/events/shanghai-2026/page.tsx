"use client";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ShanghaiSkyline } from "@/components/ShanghaiArt";

export default function Shanghai2026Page() {
  const { t } = useLanguage();

  const orgs = [
    {
      zh: "VentureD Hackathon",
      en: "VentureD Hackathon",
      enFull: "VentureD",
      desc: t(
        "由年轻创造者发起的非营利黑客松，首届杭州站汇聚 8 个国家、63 所高校的 350 名参赛者。",
        "A nonprofit hackathon started by young builders — the first edition in Hangzhou brought together 350 participants from 8 countries and 63 universities."
      ),
      icon: "✦",
      gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
      color: "#6366f1",
    },
    {
      zh: "香港科技大学",
      en: "HKUST",
      enFull: "The Hong Kong University of Science and Technology",
      desc: t(
        "未来空间赛道冠名方，各赛道第一名直通港科大百万奖金创业大赛上海赛区复赛环节。",
        "Future Space track sponsor. Each track winner advances directly to the Shanghai semifinal of the HKUST Million-Dollar Entrepreneurship Competition."
      ),
      icon: "🎓",
      gradient: "linear-gradient(135deg, #8b5cf6, #a855f7)",
      color: "#8b5cf6",
    },
    {
      zh: "香港科技大学上海产教融合中心",
      en: "HKUST Shanghai Center",
      enFull: "HKUST Shanghai Center",
      desc: t(
        "与香港科技大学共同冠名未来空间赛道，支持青年创造者探索 AI 与空间场景的融合创新。",
        "Co-sponsors the Future Space track with HKUST, supporting young builders exploring AI in real spaces."
      ),
      icon: "🏛️",
      gradient: "linear-gradient(135deg, #3b82f6, #6366f1)",
      color: "#3b82f6",
    },
  ];

  const tracks = [
    {
      num: "01", value: "hardware", en: "HARDWARE", zh: t("硬件赛道", "Hardware"), icon: "🔌", color: "#6366f1",
      gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
      tagline: t("开发面向真实需求的 AI 智能硬件", "Build AI hardware for real needs"),
      sponsors: ["TiDB"],
      intro: t("聚焦 AI Agent 与智能硬件，以 TiDB Link 为核心技术平台，开发具有实际应用价值与商业潜力的产品。", "AI Agents meet smart hardware. Build products with real-world value and commercial potential on TiDB Link."),
      task: t("开发可演示的智能硬件原型，至少完成一条有效的 TiDB Link 功能链路：", "Build a demo-ready smart hardware prototype with at least one working TiDB Link pipeline:"),
      chain: [t("硬件输入", "Hardware input"), t("TiDB Link 任务处理", "TiDB Link processing"), t("设备或应用反馈", "Device / app feedback")],
      directionsTitle: t("参考创新方向", "Suggested Directions"),
      directions: [t("AI 随身助理与智能穿戴", "AI companions & wearables"), t("智能家居与生活辅助设备", "Smart home & daily-life devices"), t("智能办公与商业服务终端", "Smart office & service terminals"), t("现有硬件产品的 AI 能力升级", "AI upgrades for existing hardware")],
      resources: [t("TiDB 原厂开发人员现场指导", "On-site guidance from TiDB engineers"), t("赛事期间无限 Token 及平台使用额度", "Unlimited tokens & platform credits during the event"), t("提供硬件套件", "Hardware kits provided"), t("无需提前具备 TiDB Link 使用经验", "No prior TiDB Link experience needed")],
      prizes: [{ label: t("一等奖", "1st"), value: "¥25,000" }, { label: t("二等奖", "2nd"), value: "¥15,000" }, { label: t("三等奖", "3rd"), value: "¥10,000" }],
      extraPrizes: [] as { name: string; value: string }[],
    },
    {
      num: "02", value: "future_space", en: "FUTURE SPACE", zh: t("未来空间赛道", "Future Space"), icon: "🏙️", color: "#8b5cf6",
      gradient: "linear-gradient(135deg, #8b5cf6, #a855f7)",
      tagline: t("重新构想人与空间的智能交互", "Reimagine how people interact with space"),
      sponsors: [t("香港科技大学", "HKUST"), t("香港科技大学上海产教融合中心", "HKUST Shanghai Center"), t("影目科技 INMO", "INMO")],
      intro: t("聚焦 AI 与空间场景的融合创新，重新构想人与空间的互动方式，打造更智能、更高效、更具人文关怀的未来空间。", "AI meets physical space: reimagine how people interact with the spaces around them — smarter, more efficient, more humane."),
      task: t("选择真实空间场景，设计具备智能感知、智能交互或智能运营能力的未来空间方案，展示核心功能及应用价值。选手需基于影目的 INMO Future 进行开发。", "Pick a real space and design a future-space solution with intelligent sensing, interaction or operations — and demo its core value. Build on INMO Future."),
      chain: [] as string[],
      directionsTitle: t("四大开放创新方向", "Four Open Directions"),
      directions: [t("未来学习与协作空间：教室、自习室与跨校协作体验", "Learning & collaboration: classrooms, study rooms, cross-campus collaboration"), t("未来创造与探索空间：创客工坊、开放科研空间与灵感孵化场域", "Making & exploration: maker spaces, open labs, idea incubation"), t("未来生活与居住空间：宿舍、家庭、社区、适老化及无障碍空间", "Living: dorms, homes, communities, elderly-friendly & accessible spaces"), t("未来城市与公共微空间：低碳环保、文化社交、校园公共空间与共享枢纽", "City & public micro-spaces: low-carbon, cultural & social, campus commons, shared hubs")],
      note: t("本赛道不设单一命题限制，鼓励团队跨界创新、自主选题。", "No single fixed prompt — teams are encouraged to cross boundaries and choose their own problem."),
      resources: [] as string[],
      prizes: [] as { label: string; value: string }[],
      extraPrizes: [
        { name: t("港科大上海中心特色营特邀", "HKUST Shanghai Center special camp invitation"), value: t("× 3 名", "× 3") },
        { name: "INMO Future AR 眼镜", value: t("× 1 台", "× 1") },
        { name: t("INMO AI 眼镜", "INMO AI glasses"), value: t("× 2 台", "× 2") },
      ],
    },
    {
      num: "03", value: "healthcare", en: "HEALTHCARE", zh: t("生物医疗赛道", "Healthcare"), icon: "🩺", color: "#10b981",
      gradient: "linear-gradient(135deg, #10b981, #0d9488)",
      tagline: t("用 AI 探索医疗健康创新", "Explore healthcare innovation with AI"),
      sponsors: [t("德适科技", "Diagens"), t("智诊科技", "WiseDiag")],
      intro: t("聚焦 AI 在生物医疗领域的创新应用，依托专业医疗影像模型与医疗垂类大模型，围绕真实医疗健康需求开发创新产品。", "AI for biomedicine: build on professional medical-imaging and medical LLMs to solve real healthcare needs."),
      task: t("选择生物医疗或健康应用场景，使用 iMed-6.0 或 WiseDiagV3 模型，亦可结合两大模型，开发可运行、可演示的创新应用。", "Pick a biomedical or health scenario and build a working, demo-ready app with iMed-6.0 or WiseDiagV3 — or both."),
      chain: [t("场景选择", "Pick a scenario"), t("模型使用", "Use the models"), t("应用开发", "Build the app"), t("运行演示", "Live demo")],
      directionsTitle: t("参考创新方向", "Suggested Directions"),
      directions: [t("AI 医学影像分析与报告解读", "AI medical imaging analysis & report reading"), t("智能导诊与医疗服务", "Smart triage & care services"), t("慢病管理与数字健康", "Chronic disease management & digital health"), t("医疗工作流程与效率优化", "Clinical workflow & efficiency"), t("AI for Science 与医学科研辅助", "AI for Science & medical research support")],
      resources: [t("德适科技 iMed-6.0：医疗影像理解、病灶定位与定量分析、影像报告生成等", "Diagens iMed-6.0: medical image understanding, lesion localization & quantification, report generation"), t("智诊科技 WiseDiagV3：医学语义理解、临床推理、多模态资料分析与医疗智能体开发等", "WiseDiag WiseDiagV3: medical language understanding, clinical reasoning, multimodal analysis, medical agents")],
      prizes: [{ label: t("一等奖", "1st"), value: "¥15,000" }, { label: t("二等奖", "2nd"), value: "¥10,000" }, { label: t("三等奖", "3rd"), value: "¥5,000" }],
      extraPrizes: [] as { name: string; value: string }[],
    },
  ];

  const partnerTiers = [
    { label: t("赛道冠名企业", "Track Sponsors"), items: ["TiDB", t("影目科技 INMO", "INMO"), t("德适科技 Diagens", "Diagens"), t("智诊科技 WiseDiag", "WiseDiag")] },
    { label: t("特别支持单位", "Special Support"), items: [t("漕河泾新兴技术开发区", "Caohejing Hi-Tech Park"), t("智在社", "Zhizai Community"), t("杭州全球青年人才中心上海分中心", "Hangzhou Global Youth Talent Center · Shanghai")] },
    { label: t("承办单位", "Organized by"), items: [t("杭州荣晟文化科技有限公司", "Hangzhou Rongsheng Culture & Technology Co., Ltd.")] },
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
            <span>Shanghai 2027</span>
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
            Shanghai 2027
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-10">
            {[
              { label: t("报名开放中", "Registration Open"), color: "#f97316" },
              { label: "Shanghai, China", color: "rgba(255,255,255,0.4)" },
              { label: t("2027 年 1 月 19–21 日", "Jan 19–21, 2027"), color: "rgba(255,255,255,0.4)" },
            ].map((tag, i) => (
              <span key={i} className="text-xs font-semibold px-3 py-1.5 rounded-full"
                style={{ background: i === 0 ? "rgba(249,115,22,0.12)" : "rgba(255,255,255,0.05)", color: tag.color, border: `1px solid ${i === 0 ? "rgba(249,115,22,0.35)" : "rgba(255,255,255,0.12)"}` }}>
                {tag.label}
              </span>
            ))}
          </div>

          <p className="text-white/40 leading-relaxed max-w-lg mb-10" style={{ fontSize: "0.95rem" }}>
            {t(
              "继首届杭州站的成功举办，VentureD 旗舰赛事第二届落地上海。本届主题 Agent for the Real World，设硬件、未来空间、生物医疗三大赛道，向全球青年创造者开放。",
              "Following the inaugural Hangzhou edition, VentureD's flagship hackathon comes to Shanghai. Theme: Agent for the Real World — Hardware, Future Space and Healthcare tracks, open to young builders worldwide."
            )}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/events/shanghai-2026/register" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold text-white transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", boxShadow: "0 8px 28px rgba(249,115,22,0.35)" }}>
              {t("立即报名", "Register Now")} →
            </Link>
            <Link href="/events/shanghai-2026/teammates" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold transition-all hover:bg-white/10"
              style={{ border: "1.5px solid rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.8)" }}>
              {t("找队友 · 预组队", "Find Teammates · Pre-teaming")} →
            </Link>
          </div>
          <Link href="/events/shanghai-2026/team" className="mt-5 self-start text-sm font-semibold text-white/50 hover:text-white/80 transition-colors">
            {t("已报名？修改报名信息", "Already registered? Edit your info")} →
          </Link>
        </div>
      </section>

      {/* ── CO-ORGANIZERS ── */}
      <section className="py-24 px-6" style={{ background: "linear-gradient(135deg, #f5f3ff 0%, #ede8ff 50%, #f5f0ff 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">{t("联合主办机构", "Co-Organizing Institutions")}</p>
          <h2 className="font-black text-[#0f0e2a] mb-10" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", lineHeight: 1.18 }}>
            {t("联合主办", "Co-Organizers")}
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

          {/* Partner tiers */}
          <div className="mt-8 space-y-4">
            {partnerTiers.map((tier) => (
              <div key={tier.label} className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 rounded-2xl bg-white/80 border border-indigo-100/60 px-6 py-5">
                <p className="text-xs font-black tracking-[0.15em] text-[#6366f1] uppercase sm:w-32 shrink-0">{tier.label}</p>
                <div className="flex flex-wrap gap-2.5">
                  {tier.items.map((name) => (
                    <span key={name} className="rounded-full bg-white border border-gray-100 px-4 py-2 text-sm font-bold text-[#0f0e2a]">{name}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRACKS ── */}
      <section id="tracks" className="py-24 px-6 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-black tracking-[0.25em] text-[#6366f1] uppercase mb-3">{t("三大主题赛道", "Three Tracks")}</p>
          <h2 className="font-black text-[#0f0e2a] mb-4" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", lineHeight: 1.18 }}>
            Agent for the Real World
          </h2>
          <p className="text-gray-500 leading-relaxed mb-12 max-w-2xl" style={{ fontSize: "0.95rem" }}>
            {t("硬件、未来空间、生物医疗三大赛道。各赛道第一名直通港科大百万奖金创业大赛上海赛区复赛环节。", "Hardware, Future Space and Healthcare. Each track winner advances directly to the Shanghai semifinal of the HKUST Million-Dollar Entrepreneurship Competition.")}
          </p>

          <div className="space-y-8">
            {tracks.map((tr) => (
              <div key={tr.num} className="rounded-2xl border border-gray-100 hover:border-indigo-100 hover:shadow-xl transition-all duration-300 bg-white overflow-hidden">
                <div className="h-2" style={{ background: tr.gradient }} />
                <div className="p-7 sm:p-10">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 mb-8">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                        style={{ background: `${tr.color}12`, border: `1.5px solid ${tr.color}25` }}>{tr.icon}</div>
                      <div>
                        <p className="text-xs font-black tracking-[0.2em]" style={{ color: tr.color }}>TRACK {tr.num} · {tr.en}</p>
                        <h3 className="font-black text-[#0f0e2a] mt-1" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", lineHeight: 1.15 }}>{tr.zh}</h3>
                        <p className="text-sm text-gray-500 mt-1">{tr.tagline}</p>
                      </div>
                    </div>
                    <div className="sm:text-right">
                      <p className="text-[10px] font-black tracking-[0.2em] text-gray-400 uppercase mb-2">{t("赛道冠名", "Track Sponsor")}</p>
                      <div className="flex flex-wrap sm:justify-end gap-2">
                        {tr.sponsors.map((s) => (
                          <span key={s} className="rounded-full px-3.5 py-1.5 text-xs font-bold" style={{ background: `${tr.color}10`, color: tr.color, border: `1px solid ${tr.color}30` }}>{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-black text-[#0f0e2a] text-sm mb-2">{t("赛道介绍", "About")}</h4>
                        <p className="text-sm text-gray-500 leading-relaxed">{tr.intro}</p>
                      </div>
                      <div>
                        <h4 className="font-black text-[#0f0e2a] text-sm mb-2">{t("赛道任务", "Task")}</h4>
                        <p className="text-sm text-gray-500 leading-relaxed">{tr.task}</p>
                        {tr.chain.length > 0 && (
                          <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl px-4 py-3 text-xs font-bold" style={{ background: `${tr.color}0d`, color: tr.color }}>
                            {tr.chain.map((step, i) => (
                              <span key={step} className="flex items-center gap-2">{i > 0 && <span>→</span>}{step}</span>
                            ))}
                          </div>
                        )}
                      </div>
                      <div>
                        <h4 className="font-black text-[#0f0e2a] text-sm mb-2">{tr.directionsTitle}</h4>
                        <ul className="space-y-1.5">
                          {tr.directions.map((d) => (
                            <li key={d} className="flex items-start gap-2 text-sm text-gray-600">
                              <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: tr.color }} />{d}
                            </li>
                          ))}
                        </ul>
                        {"note" in tr && tr.note && (
                          <p className="mt-3 rounded-full px-4 py-2 text-xs font-bold inline-block" style={{ background: `${tr.color}0d`, color: tr.color }}>{tr.note}</p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-6">
                      {tr.resources.length > 0 && (
                        <div>
                          <h4 className="font-black text-[#0f0e2a] text-sm mb-2">{t("技术资源", "Resources")}</h4>
                          <ul className="space-y-1.5">
                            {tr.resources.map((r) => (
                              <li key={r} className="flex items-start gap-2 text-sm text-gray-600">
                                <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: tr.color }} />{r}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <div className="rounded-2xl p-6" style={{ background: "linear-gradient(135deg, #f5f3ff, #ede8ff, #f5f0ff)" }}>
                        <h4 className="font-black text-[#0f0e2a] text-sm mb-4">{t("赛道奖项", "Prizes")}</h4>
                        {tr.prizes.length > 0 && (
                          <div className="grid grid-cols-3 gap-3 mb-4">
                            {tr.prizes.map((p) => (
                              <div key={p.label} className="text-center rounded-xl bg-white py-4">
                                <p className="text-xs font-bold text-gray-500">{p.label}</p>
                                <p className="font-black mt-1" style={{ color: tr.color, fontSize: "clamp(1rem, 2.2vw, 1.4rem)" }}>{p.value}</p>
                              </div>
                            ))}
                          </div>
                        )}
                        {tr.extraPrizes.length > 0 && (
                          <div className="space-y-2.5 mb-4">
                            {tr.extraPrizes.map((p) => (
                              <div key={p.name} className="flex items-center justify-between gap-4 rounded-xl bg-white px-4 py-3">
                                <p className="text-sm font-semibold text-gray-700">{p.name}</p>
                                <p className="text-sm font-black shrink-0" style={{ color: tr.color }}>{p.value}</p>
                              </div>
                            ))}
                          </div>
                        )}
                        <p className="rounded-full px-4 py-2.5 text-xs font-bold text-white text-center" style={{ background: "linear-gradient(135deg, #4f46e5, #8b5cf6)" }}>
                          {t("第一名直通港科大百万奖金创业大赛上海赛区复赛环节", "1st place advances to the HKUST Million-Dollar Entrepreneurship Competition Shanghai semifinal")}
                        </p>
                      </div>
                      <Link href={`/events/shanghai-2026/submit?track=${tr.value}`} className="flex items-center justify-center gap-2 rounded-full border-2 px-6 py-3 text-sm font-bold transition-all hover:-translate-y-0.5" style={{ borderColor: `${tr.color}40`, color: tr.color }}>
                        {t(`提交${tr.zh}作品`, `Submit to ${tr.en}`)} →
                      </Link>
                      <p className="text-center text-xs text-gray-400 -mt-3">{t("作品提交于 1 月 19 日开幕后开放", "Opens at kickoff on Jan 19")}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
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
                  t("三大赛道：硬件 · 未来空间 · 生物医疗", "Three tracks: Hardware · Future Space · Healthcare"),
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
