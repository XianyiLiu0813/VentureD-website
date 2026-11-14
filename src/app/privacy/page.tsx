"use client";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const CONTACT = "zishenliu@gmail.com";
const EFFECTIVE = "2026-11-14";

export default function PrivacyPage() {
  const { t } = useLanguage();

  const sections: { title: string; body: React.ReactNode }[] = [
    {
      title: t("1. 适用范围", "1. Scope"),
      body: <p>{t(
        "本说明适用于 venturedhackathon.com 及 VentureD Hackathon 2026 上海站的报名、组队、作品提交和合作留言。网站由 VentureD（以下简称「我们」）运营。",
        "This notice covers venturedhackathon.com and registration, team formation, project submission and partnership inquiries for VentureD Hackathon 2026 Shanghai, run by VentureD (\"we\")."
      )}</p>,
    },
    {
      title: t("2. 我们收集哪些信息", "2. What we collect"),
      body: (
        <ul className="list-disc pl-5 space-y-1.5">
          <li>{t("报名：姓名、年龄、手机号、微信号、身份、学校或公司、专业 / 年级 / 职位、战队位置、出发方式、参与方式、技能、自我介绍、想解决的问题、最想解锁的内容。", "Registration: name, age, phone, WeChat ID, status, school or company, major / year / role, crew seat, crew status, attendance, skills, intro, the problem you want to solve, and your goals.")}</li>
          <li>{t("组队：队伍名称、招募需求、队伍成员。", "Teams: team name, what you're looking for, and members.")}</li>
          <li>{t("作品：项目名称、介绍、赛道、封面图、演示文稿，以及你填写的视频、代码、体验链接。", "Projects: name, description, track, cover image, slide deck, and the video / code / demo links you provide.")}</li>
          <li>{t("合作留言：姓名、公司、邮箱或微信、留言内容。", "Partnership inquiries: name, company, email or WeChat, and your message.")}</li>
          <li>{t("技术信息：为了防止恶意刷接口，我们会短期记录请求的 IP 地址计数；网站托管服务商会记录基本访问日志。我们不使用广告或第三方统计工具。", "Technical: to prevent abuse we briefly keep per-IP request counts; our hosting provider keeps basic access logs. We use no advertising or third-party analytics.")}</li>
          <li>{t("你的设备上：参赛码和未保存的作品草稿会保存在你自己浏览器的本地存储里，方便下次使用，不会上传给我们。", "On your device: your participant code and unsaved project drafts are kept in your browser's local storage for convenience; they aren't sent to us.")}</li>
        </ul>
      ),
    },
    {
      title: t("3. 用来做什么", "3. How we use it"),
      body: <p>{t(
        "组织和运营本次活动（审核、联络、拉你进参赛群、发布通知）、帮助组队匹配、作品评审与展示、匿名统计，以及防止滥用。我们不会出售你的个人信息，也不会把它提供给第三方用于营销。",
        "To run the event (review, contact you, add you to the participant group, send updates), help you find teammates, judge and showcase projects, produce anonymous statistics, and prevent abuse. We never sell your personal information or share it for third-party marketing."
      )}</p>,
    },
    {
      title: t("4. 谁能看到", "4. Who can see it"),
      body: (
        <ul className="list-disc pl-5 space-y-1.5">
          <li>{t("VentureD 工作人员：可以看到你提交的全部报名信息。", "VentureD organizers can see everything you submit.")}</li>
          <li>{t("找队友广场（只有你勾选了「出现在找队友广场」才会展示）：姓名只显示为「X 同学」或名字，另外显示战队位置、参与方式、技能、自我介绍和想解决的问题。手机号和年龄永远不会展示。", "Find Teammates board (only if you opt in): your name shown as a first name / surname only, plus seat, attendance, skills, intro and problem. Phone and age are never shown.")}</li>
          <li>{t("微信号：只有你允许时，才对输入了有效参赛码的其他参赛者可见。", "WeChat ID: visible to other registered participants only if you allow it.")}</li>
          <li>{t("队友：同一队伍的成员可以看到彼此的微信号、自我介绍和想解决的问题。", "Teammates see each other's WeChat ID, intro and problem.")}</li>
          <li>{t("评委：会收到作品材料以及队伍成员的姓名和学校，用于评审。", "Judges receive project materials and team members' names and schools.")}</li>
          <li>{t("作品展示页：Demo Day 之后，已提交的作品会公开展示（项目内容、队名、成员的简称）。如需下架请联系我们。", "Project gallery: after Demo Day, submitted projects are public (project content, team name, members' short names). Contact us to have one taken down.")}</li>
        </ul>
      ),
    },
    {
      title: t("5. 存储位置与安全", "5. Where it's stored and how it's protected"),
      body: <p>{t(
        "报名、组队和作品数据存储在 Supabase 位于新加坡的服务器上，网站由 Vercel 托管。这意味着你的信息会存储在中国大陆境外。提交报名即表示你同意这一点。所有传输都经过 HTTPS 加密，数据库和文件存储仅限网站服务器访问，管理后台需要密码并限制错误尝试次数。",
        "Registration, team and project data is stored on Supabase servers in Singapore; the site is hosted on Vercel. Your information is therefore stored outside mainland China, and by registering you agree to this. All traffic is encrypted over HTTPS, the database and file storage are reachable only by our servers, and the admin area is password-protected with attempt limits."
      )}</p>,
    },
    {
      title: t("6. 保存多久", "6. How long we keep it"),
      body: <p>{t(
        "活动结束后 6 个月内，我们会删除或匿名化报名中的联系方式等个人信息。公开展示的作品会继续保留，作为活动成果；如需下架，请随时联系我们。",
        "Within 6 months after the event we delete or anonymize personal details such as contact information. Public projects remain as part of the event record; contact us any time to have yours removed."
      )}</p>,
    },
    {
      title: t("7. 未成年人", "7. Minors"),
      body: <p>{t(
        "未满 18 周岁的参赛者，需要在监护人知情并同意的情况下报名；未满 14 周岁的，请由监护人陪同填写。如果你是监护人，发现孩子在未经同意的情况下提交了信息，请联系我们删除。",
        "Participants under 18 need a parent or guardian's knowledge and consent; under-14s should register together with a guardian. Guardians who find information submitted without consent can ask us to delete it."
      )}</p>,
    },
    {
      title: t("8. 你的权利", "8. Your rights"),
      body: <p>{t(
        "你可以随时查询、更正或要求删除你的个人信息，也可以撤回同意（即退出本次活动）。部分信息可以在「我的队伍」页面自行修改；其他请求请发邮件到 ",
        "You can access, correct or ask us to delete your information, or withdraw consent (leaving the event) at any time. Some details can be edited on the My Team page; for anything else email "
      )}<a href={`mailto:${CONTACT}`} className="text-indigo-600 font-semibold">{CONTACT}</a>{t("，我们会在 15 个工作日内回复。", " and we'll reply within 15 working days.")}</p>,
    },
    {
      title: t("9. 说明的更新", "9. Changes"),
      body: <p>{t("如本说明有更新，我们会在本页面公布并更新生效日期；重大变更会在参赛群通知。", "We'll post updates here with a new effective date, and announce significant changes in the participant group.")}</p>,
    },
  ];

  return (
    <div className="bg-[#faf9ff] min-h-screen px-5 py-16">
      <article className="max-w-2xl mx-auto rounded-3xl bg-white border border-indigo-50 shadow-xl shadow-indigo-100/40 overflow-hidden">
        <div className="h-2" style={{ background: "linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899, #f97316)" }} />
        <div className="p-7 sm:p-11">
          <p className="text-[11px] font-black tracking-[0.25em] text-indigo-400 uppercase">VentureD</p>
          <h1 className="font-black text-3xl text-[#0f0e2a] mt-2">{t("隐私说明", "Privacy Notice")}</h1>
          <p className="text-sm text-gray-400 mt-2">{t(`生效日期：${EFFECTIVE}`, `Effective ${EFFECTIVE}`)}</p>
          <p className="text-[15px] text-gray-600 leading-relaxed mt-6">
            {t("我们只收集办好这次活动所需要的信息，并尽量少公开。下面用直白的话说明我们收集什么、怎么用、谁能看到，以及你可以怎么管理自己的信息。",
              "We collect only what we need to run the event and show as little as possible. Here is, in plain words, what we collect, how we use it, who can see it, and how you stay in control.")}
          </p>
          <div className="mt-8 space-y-7 text-[15px] text-gray-700 leading-[1.85]">
            {sections.map((sec) => (
              <section key={sec.title}>
                <h2 className="font-black text-[#0f0e2a] text-base mb-2">{sec.title}</h2>
                {sec.body}
              </section>
            ))}
          </div>
          <p className="mt-10 text-sm"><Link href="/events/shanghai-2026/register" className="font-bold text-indigo-600">← {t("返回报名", "Back to registration")}</Link></p>
        </div>
      </article>
    </div>
  );
}
