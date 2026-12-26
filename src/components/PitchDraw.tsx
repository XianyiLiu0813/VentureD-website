"use client";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

// Lottery reveal shown right after a team's first submission draws its number (re-openable from the status bar).
export default function PitchDraw({ no, total, trackName, color, onClose }: { no: number; total: number; trackName: string; color: string; onClose: () => void }) {
  const { t } = useLanguage();
  const roll = () => Math.floor(Math.random() * Math.max(total, 1)) + 1;
  const [shown, setShown] = useState(roll);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const started = Date.now();
    const timer = setInterval(() => {
      if (Date.now() - started > 1800) {
        clearInterval(timer);
        setShown(no);
        setDone(true);
      } else {
        setShown(roll());
      }
    }, 70);
    return () => clearInterval(timer);
    // roll only depends on total, which is fixed while the reveal is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [no]);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-5 bg-[#0f0e2a]/70 backdrop-blur-sm" onClick={done ? onClose : undefined}>
      <div className="w-full max-w-sm rounded-3xl bg-white overflow-hidden shadow-2xl text-center" onClick={(e) => e.stopPropagation()}>
        <div className="h-2" style={{ background: "linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899, #f97316)" }} />
        <div className="p-8">
          <p className="text-xs font-black tracking-[0.25em] text-indigo-400 uppercase">{done ? t("你们的抽签号", "Your draw") : t("正在抽签…", "Drawing…")}</p>
          <p className="mt-2 text-sm font-bold" style={{ color }}>{trackName}</p>
          <div className={`my-6 font-black transition-transform duration-300 ${done ? "scale-110" : ""}`}
            style={{ fontSize: "5.5rem", lineHeight: 1, color: done ? color : "#c7d2fe", fontVariantNumeric: "tabular-nums" }}>
            {shown}
          </div>
          {done && (
            <>
              <p className="-mt-3 mb-4 text-sm font-bold text-gray-400">{t(`共 ${total} 队参与抽签`, `out of ${total} teams`)}</p>
              <p className="text-sm text-gray-600 leading-relaxed">
                {t("每个赛道按抽签号从小到大依次路演，提交截止后确定最终出场顺序，具体时间以现场通知为准。", "Each track pitches in ascending number order, finalised at the deadline — exact times are announced on-site.")}
              </p>
              <button onClick={onClose} className="mt-6 w-full rounded-full py-3 text-sm font-bold text-white" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
                {t("知道了", "Got it")}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
