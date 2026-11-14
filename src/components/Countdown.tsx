"use client";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { EVENT_START, SUBMISSION_DEADLINE } from "@/lib/hackathon";

export default function Countdown() {
  const { t } = useLanguage();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(id);
  }, []);

  let label: React.ReactNode;
  let live = false;
  if (now < EVENT_START.getTime()) {
    const days = Math.ceil((EVENT_START.getTime() - now) / 86_400_000);
    label = <>{t("距开幕还有", "Kickoff in")} <b className="text-white text-base" style={{ fontVariantNumeric: "tabular-nums" }}>{days}</b> {t("天", days === 1 ? "day" : "days")}</>;
  } else if (now < SUBMISSION_DEADLINE.getTime()) {
    live = true;
    const mins = Math.floor((SUBMISSION_DEADLINE.getTime() - now) / 60_000);
    const h = Math.floor(mins / 60);
    label = <>{t("距作品提交截止", "Submissions close in")} <b className="text-white" style={{ fontVariantNumeric: "tabular-nums" }}>{h}{t(" 小时 ", "h ")}{mins % 60}{t(" 分", "m")}</b></>;
  } else {
    label = t("作品提交已截止", "Submissions closed");
  }

  return (
    <span suppressHydrationWarning className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-white/70"
      style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.14)", backdropFilter: "blur(8px)" }}>
      <span className={`w-1.5 h-1.5 rounded-full ${live ? "bg-red-400" : "bg-orange-400"} animate-pulse`} />
      {label}
    </span>
  );
}
