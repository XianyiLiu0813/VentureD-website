"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import ParticipantShell from "@/components/ParticipantShell";
import { Avatar } from "@/components/Avatar";
import type { GalleryResponse } from "@/lib/gallery";
import { TRACKS } from "@/lib/hackathon";

export default function ProjectsPage() {
  const { t } = useLanguage();
  const [data, setData] = useState<GalleryResponse | null>(null);
  const [failed, setFailed] = useState(false);
  const [track, setTrack] = useState("");

  useEffect(() => {
    fetch("/api/gallery").then((r) => r.json()).then(setData).catch(() => setFailed(true));
  }, []);

  return (
    <ParticipantShell wide title={t("作品展示", "Projects")} subtitle={t("VentureD Hackathon 上海站 · 48 小时的真实作品", "VentureD Hackathon Shanghai · Built in 48 hours")}>
      {failed && <p className="text-center text-sm text-red-600 py-10">{t("加载失败，请刷新重试", "Couldn't load — please refresh")}</p>}
      {!data && !failed && <p className="text-center text-sm text-gray-400 py-16">{t("加载中…", "Loading…")}</p>}
      {data && !data.open && (
        <div className="rounded-3xl bg-white border border-indigo-50 shadow-2xl shadow-indigo-200/40 py-14 px-6 text-center">
          <img src="/images/mascot/mascot-peace.png" alt="D-Dog" className="h-36 w-auto mx-auto mb-5 drop-shadow-lg" />
          <p className="font-black text-xl text-[#0f0e2a]">{t("作品展示将在 Demo Day 后开放", "Projects go public after Demo Day")}</p>
          <p className="text-sm text-gray-500 mt-2">{t("12 月 27 日见。", "See you on Dec 27.")}</p>
        </div>
      )}
      {data?.open && data.projects.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {[{ value: "", zh: "全部", en: "All", color: "#6366f1" }, ...TRACKS].map((tr) => {
            const n = tr.value ? data.projects.filter((p) => p.track === tr.value).length : data.projects.length;
            const active = track === tr.value;
            return (
              <button key={tr.value} onClick={() => setTrack(tr.value)}
                className={`rounded-full px-5 py-2 text-sm font-bold transition-all ${active ? "text-white shadow-lg" : "bg-white text-gray-600 border border-gray-200 hover:border-indigo-200"}`}
                style={active ? { background: tr.color } : undefined}>
                {t(tr.zh, tr.en)} <span className="opacity-60 text-xs ml-1">{n}</span>
              </button>
            );
          })}
        </div>
      )}
      {data?.open && (
        data.projects.length === 0 ? <p className="text-center text-sm text-gray-400 py-16">{t("还没有公开的作品", "No projects yet")}</p> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.projects.filter((p) => !track || p.track === track).map((p) => (
              <Link key={p.id} href={`/events/shanghai-2026/projects/${p.id}`}
                className="group rounded-2xl bg-white border border-gray-100 overflow-hidden flex flex-col hover:shadow-xl hover:-translate-y-1 hover:border-indigo-100 transition-all duration-300">
                <div className="relative aspect-video bg-gradient-to-br from-indigo-100 via-violet-100 to-pink-100 overflow-hidden">
                  {p.coverUrl
                    ? <img src={p.coverUrl} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    : <span className="absolute inset-0 flex items-center justify-center font-black text-3xl text-indigo-300/80 px-6 text-center">{p.title}</span>}
                  {p.award && (
                    <span className="absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-black text-white shadow-lg" style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}>
                      🏆 {p.award}
                    </span>
                  )}
                </div>
                <div className="p-5 flex flex-col flex-1">
                  {(() => { const tr = TRACKS.find((x) => x.value === p.track); return tr && <span className="self-start mb-2 rounded-full px-2.5 py-0.5 text-[11px] font-bold" style={{ background: `${tr.color}14`, color: tr.color }}>{t(tr.zh, tr.en)}</span>; })()}
                  <p className="font-black text-lg text-[#0f0e2a] leading-tight">{p.title}</p>
                  <p className="text-sm text-gray-500 mt-1.5 leading-relaxed line-clamp-2 flex-1">{p.tagline}</p>
                  <div className="flex items-center gap-2 mt-4">
                    <div className="flex -space-x-2">{p.members.map((m, i) => <Avatar key={i} name={m.name} role={m.role} size={26} />)}</div>
                    <span className="text-xs font-semibold text-gray-400 truncate">{p.teamName}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )
      )}
    </ParticipantShell>
  );
}
