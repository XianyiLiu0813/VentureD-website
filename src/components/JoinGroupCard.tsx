"use client";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { GROUP_SIGNUP_URL, ORGANIZER_WECHAT } from "@/lib/hackathon";

// Entry to the participant WeChat group goes through the sign-up link inside
// the official account article; `required` is used right after registering.
export default function JoinGroupCard({ required = false }: { required?: boolean }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  return (
    <div className={`rounded-2xl border overflow-hidden text-left ${required ? "border-emerald-300 ring-2 ring-emerald-200" : "border-emerald-100"}`}
      style={{ background: "linear-gradient(135deg, #f0fdf4, #ecfdf5)" }}>
      <div className="p-5 sm:p-6">
        {required && (
          <span className="inline-block mb-3 rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-black tracking-wide text-white">
            {t("最后一步 · 必做", "Last step · Required")}
          </span>
        )}
        <p className="font-black text-[#0f0e2a]">{t("填写公众号报名链接，进入选手群", "Fill in the sign-up link to join the participant group")}</p>
        <p className="text-sm text-gray-600 mt-1 leading-relaxed">
          {t(
            "打开 VentureD 公众号文章，填写文中的报名链接，即可进入选手群。活动通知、组队信息都会在群里发布。",
            "Open the VentureD WeChat article and fill in the sign-up link inside it to join the participant group, where all announcements and team-ups happen."
          )}
        </p>
        <a href={GROUP_SIGNUP_URL} target="_blank" rel="noopener noreferrer"
          className="mt-4 flex sm:inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-600 px-6 py-3 text-sm font-bold text-white transition-colors">
          {t("打开公众号文章，填写报名链接", "Open the article & sign up")} →
        </a>
        <div className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-full bg-white border border-emerald-100 pl-4 pr-1.5 py-1.5 text-sm">
          <span className="text-gray-500">{t("打不开或有问题？加", "Trouble? Add")} {ORGANIZER_WECHAT.name}：</span>
          <span className="font-bold text-emerald-700">{ORGANIZER_WECHAT.id}</span>
          <button onClick={() => { navigator.clipboard.writeText(ORGANIZER_WECHAT.id); setCopied(true); }}
            className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-bold text-white hover:bg-emerald-600">
            {copied ? t("已复制", "Copied") : t("复制", "Copy")}
          </button>
        </div>
      </div>
    </div>
  );
}
