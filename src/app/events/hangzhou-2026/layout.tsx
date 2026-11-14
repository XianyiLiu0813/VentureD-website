import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "杭州 2026",
  description: "VentureD Hackathon 首届赛事圆满落幕于杭州。500+ 名报名者、8 个国家、63 所高校、109 支参赛队伍，历时 48 小时创造属于这一代人的答案。",
  openGraph: {
    title: "VentureD Hackathon 杭州 2026 — 首届回顾",
    description: "500+ 报名 · 8 国 · 63 所高校 · 109 支队伍。首届 VentureD Hackathon 在杭州圆满举办。",
  },
};

export default function HangzhouLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
