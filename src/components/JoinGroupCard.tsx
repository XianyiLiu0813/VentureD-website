"use client";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ORGANIZER_WECHAT } from "@/lib/hackathon";

export default function JoinGroupCard() {
  const { t } = useLanguage();
  const [updatedAt, setUpdatedAt] = useState<string | null | undefined>(undefined);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch("/api/group-qr").then((r) => r.json()).then((d) => setUpdatedAt(d.updatedAt)).catch(() => setUpdatedAt(null));
  }, []);

  return (
    <div className="rounded-2xl border border-emerald-100 overflow-hidden text-left" style={{ background: "linear-gradient(135deg, #f0fdf4, #ecfdf5)" }}>
      <div className="p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5">
        {updatedAt && (
          <div className="shrink-0 rounded-xl bg-white p-2 shadow-sm border border-emerald-100">
            <img src={`/api/group-qr/image?v=${encodeURIComponent(updatedAt)}`} alt={t("参赛微信群二维码", "Participant WeChat group QR")} className="w-36 h-36 object-contain" />
          </div>
        )}
        <div className="flex-1 text-center sm:text-left">
          <p className="font-black text-[#0f0e2a]">{t("加入参赛微信群", "Join the participant WeChat group")}</p>
          <p className="text-sm text-gray-600 mt-1 leading-relaxed">
            {updatedAt
              ? t("微信扫码进群，活动通知、组队信息都会在群里发布。", "Scan with WeChat to join — announcements and team-ups happen there.")
              : t("添加工作人员微信，我们会拉你进参赛群。", "Add our organizer on WeChat and we'll add you to the group.")}
          </p>
          <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white border border-emerald-100 pl-4 pr-1.5 py-1.5 text-sm">
            <span className="text-gray-500">{updatedAt ? t("二维码失效？加", "QR expired? Add") : t("添加", "Add")} {ORGANIZER_WECHAT.name}：</span>
            <span className="font-bold text-emerald-700">{ORGANIZER_WECHAT.id}</span>
            <button onClick={() => { navigator.clipboard.writeText(ORGANIZER_WECHAT.id); setCopied(true); }}
              className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-bold text-white hover:bg-emerald-600">
              {copied ? t("已复制", "Copied") : t("复制", "Copy")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
