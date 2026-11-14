"use client";
import { useLanguage } from "@/context/LanguageContext";
import { IDENTITIES } from "@/lib/hackathon";
import { IDENTITY_COLORS } from "@/components/Avatar";
import { LightTrails } from "@/components/ShanghaiArt";

export default function ParticipantTicket({ name, identity, code, notchColor = "#ffffff" }: { name: string; identity: string; code: string; notchColor?: string }) {
  const { t } = useLanguage();
  const id = IDENTITIES.find((i) => i.value === identity);
  const color = IDENTITY_COLORS[identity] ?? "#6366f1";

  return (
    <div className="relative w-full max-w-[360px] mx-auto rounded-[28px] overflow-hidden text-left"
      style={{ background: "linear-gradient(165deg, #ffffff 0%, #f3efff 45%, #e3d9ff 100%)", boxShadow: "0 30px 70px rgba(67,56,202,0.25), 0 0 0 1px rgba(99,102,241,0.12)" }}>
      <LightTrails className="absolute -top-6 left-0 w-full h-56 opacity-40 pointer-events-none" />

      <div className="relative px-7 pt-7 pb-6 min-h-[270px]">
        <div className="flex items-center justify-between">
          <img src="/images/logo-transparent.png" alt="VentureD Hackathon" className="h-11 w-auto -ml-1" />
          <span className="text-[10px] font-black tracking-[0.2em] text-indigo-400">SHANGHAI 2026</span>
        </div>
        <p className="mt-9 text-[10px] font-black tracking-[0.3em] text-indigo-300 uppercase">Participant · {t("参赛证", "Badge")}</p>
        <p className="mt-2 font-black text-[#0f0e2a] leading-[1.05] break-words max-w-[200px]" style={{ fontSize: name.length > 8 ? "1.7rem" : "2.4rem" }}>{name}</p>
        <span className="inline-block mt-3 rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: color }}>
          {id ? t(id.zh, id.en) : identity}
        </span>
        <img src="/images/mascot/mascot-celebrate.png" alt="D-Dog" className="absolute right-3 bottom-0 h-40 w-auto drop-shadow-xl pointer-events-none" />
      </div>

      <div className="relative h-0">
        <span className="absolute -left-4 -top-4 w-8 h-8 rounded-full" style={{ background: notchColor }} />
        <span className="absolute -right-4 -top-4 w-8 h-8 rounded-full" style={{ background: notchColor }} />
        <div className="mx-6 border-t-2 border-dashed border-indigo-200" />
      </div>

      <div className="relative px-7 pt-6 pb-7">
        <p className="text-[10px] font-black tracking-[0.25em] text-indigo-300 uppercase">{t("参赛码", "Participant code")}</p>
        <p className="mt-1 font-black text-[#4338ca] tracking-[0.12em]" style={{ fontSize: "2.2rem", fontVariantNumeric: "tabular-nums" }}>{code}</p>
        <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
          <div>
            <p className="text-indigo-300 font-semibold">{t("日期", "Dates")}</p>
            <p className="font-bold text-[#0f0e2a] mt-0.5">2026.12.25 – 27</p>
          </div>
          <div>
            <p className="text-indigo-300 font-semibold">{t("地点", "City")}</p>
            <p className="font-bold text-[#0f0e2a] mt-0.5">{t("上海", "Shanghai")}</p>
          </div>
        </div>
      </div>
      <div className="h-2" style={{ background: "linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899, #f97316)" }} />
    </div>
  );
}
