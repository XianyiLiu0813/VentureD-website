"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import ParticipantShell from "@/components/ParticipantShell";
import { Avatar } from "@/components/Avatar";
import { ROLES, TRACKS } from "@/lib/hackathon";
import type { GalleryProject, GalleryResponse } from "@/lib/gallery";

export default function ProjectPage() {
  const { t } = useLanguage();
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<GalleryResponse | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch("/api/gallery").then((r) => r.json()).then(setData).catch(() => setFailed(true));
  }, []);

  const project: GalleryProject | undefined = data?.projects.find((p) => p.id === id);
  const links = project ? [
    { href: project.videoUrl, label: t("观看 Demo 视频", "Watch demo video"), primary: true },
    { href: project.deckUrl, label: t("查看演示文稿", "View slide deck") },
    { href: project.demoUrl, label: t("在线体验", "Try it live") },
    { href: project.repoUrl, label: t("代码仓库", "Code repository") },
  ].filter((l) => l.href) : [];

  return (
    <ParticipantShell wide title={project?.title ?? t("作品展示", "Projects")} subtitle={project?.teamName}>
      <div className="max-w-3xl mx-auto">
        {failed && <p className="text-center text-sm text-red-600 py-10">{t("加载失败，请刷新重试", "Couldn't load — please refresh")}</p>}
        {!data && !failed && <p className="text-center text-sm text-gray-400 py-16">{t("加载中…", "Loading…")}</p>}
        {data && !project && (
          <div className="rounded-3xl bg-white border border-indigo-50 shadow-2xl shadow-indigo-200/40 p-10 text-center">
            <p className="text-sm text-gray-500 mb-5">{data.open ? t("没有找到这个作品", "Project not found") : t("作品展示将在 Demo Day 后开放", "Projects go public after Demo Day")}</p>
            <Link href="/events/shanghai-2026/projects" className="text-sm font-bold text-indigo-600">← {t("所有作品", "All projects")}</Link>
          </div>
        )}
        {project && (
          <article className="rounded-3xl bg-white border border-indigo-50 overflow-hidden shadow-2xl shadow-indigo-200/40">
            {project.coverUrl
              ? <img src={project.coverUrl} alt="" className="w-full aspect-video object-cover" />
              : <div className="h-2" style={{ background: "linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899, #f97316)" }} />}
            <div className="p-6 sm:p-10">
              {(() => { const tr = TRACKS.find((x) => x.value === project.track); return tr && <span className="inline-block mb-4 mr-2 rounded-full px-3.5 py-1.5 text-xs font-bold" style={{ background: `${tr.color}14`, color: tr.color }}>{t(tr.zh, tr.en)}</span>; })()}
              {project.award && (
                <span className="inline-block mb-4 rounded-full px-3.5 py-1.5 text-xs font-black text-white" style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}>🏆 {project.award}</span>
              )}
              <p className="text-lg text-gray-700 leading-relaxed">{project.tagline}</p>

              {links.length > 0 && (
                <div className="flex flex-wrap gap-3 mt-6">
                  {links.map((l) => (
                    <a key={l.label} href={l.href!} target="_blank" rel="noreferrer"
                      className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all ${l.primary ? "text-white hover:opacity-90" : "border border-indigo-200 text-indigo-600 hover:bg-indigo-50"}`}
                      style={l.primary ? { background: "linear-gradient(135deg, #f97316, #ea580c)" } : undefined}>
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              )}

              <div className="mt-8 pt-8 border-t border-gray-100">
                <p className="text-[11px] font-black tracking-[0.25em] text-indigo-400 uppercase mb-3">{t("项目介绍", "About the project")}</p>
                <p className="text-[15px] text-gray-700 leading-[1.85] whitespace-pre-wrap">{project.description}</p>
              </div>

              {project.builtWith && (
                <div className="mt-8">
                  <p className="text-[11px] font-black tracking-[0.25em] text-indigo-400 uppercase mb-3">{t("用到的技术", "Built with")}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.builtWith.split(/[,，、]/).map((x) => x.trim()).filter(Boolean).map((x) => (
                      <span key={x} className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">{x}</span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8">
                <p className="text-[11px] font-black tracking-[0.25em] text-indigo-400 uppercase mb-3">{t("团队", "Team")} · {project.teamName}</p>
                <div className="flex flex-wrap gap-4">
                  {project.members.map((m, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <Avatar name={m.name} role={m.role} size={36} />
                      <div>
                        <p className="text-sm font-bold text-[#0f0e2a]">{m.name}</p>
                        <p className="text-[11px] text-gray-400">{ROLES.find((r) => r.value === m.role)?.name ?? ""}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        )}
        <p className="text-center mt-6">
          <Link href="/events/shanghai-2026/projects" className="text-sm font-bold text-indigo-600 hover:text-indigo-800">← {t("所有作品", "All projects")}</Link>
        </p>
      </div>
    </ParticipantShell>
  );
}
