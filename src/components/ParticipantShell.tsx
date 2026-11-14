"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import Countdown from "@/components/Countdown";
import { LightTrails, ShanghaiSkyline } from "@/components/ShanghaiArt";

export { readSavedCode, saveCode } from "@/lib/participantCode";

export const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#0f0e2a] placeholder:text-gray-300 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition";

export default function ParticipantShell({ title, subtitle, wide, children }: { title: string; subtitle?: string; wide?: boolean; children: React.ReactNode }) {
  const { t } = useLanguage();
  const pathname = usePathname();
  const tabs = [
    { href: "/events/shanghai-2026/register", label: t("报名", "Register") },
    { href: "/events/shanghai-2026/teammates", label: t("找队友广场", "Find Teammates") },
    { href: "/events/shanghai-2026/team", label: t("我的队伍", "My Team") },
    { href: "/events/shanghai-2026/submit", label: t("提交作品", "Submit") },
  ];

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(180deg, #f3f0ff 0%, #faf9ff 40%, #ffffff 100%)" }}>
      <section className="relative overflow-hidden" style={{ background: "radial-gradient(120% 90% at 85% -10%, #4c3bd1 0%, #1f1a78 38%, #0c0b26 100%)" }}>
        <LightTrails className="absolute inset-0 w-full h-full pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full blur-3xl opacity-30 pointer-events-none" style={{ background: "radial-gradient(circle, #38bdf8, transparent 70%)" }} />
        <ShanghaiSkyline className="absolute bottom-0 left-0 w-full h-40 text-white/[0.06] pointer-events-none" />

        <div className={`relative ${wide ? "max-w-6xl" : "max-w-3xl"} mx-auto px-5 pt-12 pb-28 text-center`}>
          <Link href="/events/shanghai-2026" className="text-xs font-semibold text-white/45 hover:text-white/80 transition-colors">
            ← VentureD Hackathon · Shanghai 2026
          </Link>
          <h1 className="font-black text-white mt-5" style={{ fontSize: "clamp(2.2rem, 5.5vw, 3.4rem)", lineHeight: 1.1, textShadow: "0 0 40px rgba(139,92,246,0.45)" }}>
            {title}
          </h1>
          {subtitle && <p className="text-white/55 text-sm mt-3">{subtitle}</p>}
          <div className="mt-5"><Countdown /></div>
          <nav className="mt-8 inline-flex flex-wrap justify-center gap-1 rounded-full p-1"
            style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", backdropFilter: "blur(10px)" }}>
            {tabs.map((tab) => {
              const active = pathname === tab.href;
              return (
                <Link key={tab.href} href={tab.href}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${active ? "bg-white text-indigo-700 shadow-lg" : "text-white/70 hover:text-white hover:bg-white/10"}`}>
                  {tab.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      <div className={`relative ${wide ? "max-w-6xl" : "max-w-2xl"} mx-auto px-5 -mt-16 pb-24`}>
        {children}
      </div>
    </div>
  );
}
