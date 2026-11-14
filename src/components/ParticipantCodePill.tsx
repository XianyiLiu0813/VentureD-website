"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { saveCode, useSavedCode } from "@/lib/participantCode";

export default function ParticipantCodePill() {
  const { t } = useLanguage();
  const code = useSavedCode();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  if (!code) return null;

  return (
    <div ref={ref} className="relative">
      <button onClick={() => { setOpen(!open); setCopied(false); }} aria-expanded={open}
        className="flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-700 hover:border-orange-300 transition-all">
        <span className="hidden sm:inline font-semibold text-orange-400">{t("我的参赛码", "My code")}</span>
        <span className="font-mono tracking-wide">{code}</span>
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-3 w-72 rounded-2xl bg-white p-5 shadow-2xl border border-indigo-100 z-50 text-left">
          <p className="text-xs font-semibold text-gray-400">{t("我的参赛码", "My participant code")}</p>
          <p className="font-black text-2xl text-[#4338ca] tracking-[0.12em] mt-1">{code}</p>
          <p className="text-xs text-gray-500 mt-2 leading-relaxed">
            {t("组队、查看队友微信、提交作品都要用到它。建议截图保存。", "You need it to team up, see teammates' WeChat and submit. Screenshot it.")}
          </p>
          <button onClick={() => { navigator.clipboard.writeText(code); setCopied(true); }}
            className="mt-4 w-full rounded-full py-2.5 text-sm font-bold text-white" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
            {copied ? t("已复制 ✓", "Copied ✓") : t("复制参赛码", "Copy code")}
          </button>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link href="/events/shanghai-2026/team" onClick={() => setOpen(false)} className="rounded-full border border-gray-200 py-2 text-center text-xs font-semibold text-gray-600 hover:border-indigo-300">{t("我的队伍", "My team")}</Link>
            <Link href="/events/shanghai-2026/teammates" onClick={() => setOpen(false)} className="rounded-full border border-gray-200 py-2 text-center text-xs font-semibold text-gray-600 hover:border-indigo-300">{t("找队友", "Teammates")}</Link>
          </div>
          <button onClick={() => { saveCode(""); setOpen(false); }} className="mt-3 w-full text-[11px] text-gray-400 hover:text-gray-600">
            {t("这不是我的码？在这台设备上清除", "Not yours? Clear it from this device")}
          </button>
        </div>
      )}
    </div>
  );
}
