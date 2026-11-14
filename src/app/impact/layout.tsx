import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "影响力",
  description: "VentureD 创新赛事影响力一览：500+ 名参与者，来自 8 个国家、63 所高校，109 支队伍在 48 小时内将想法变为现实。",
  openGraph: {
    title: "影响力 | VentureD",
    description: "500+ 参与者 · 8 国 · 63 所高校 · 109 支队伍。VentureD 创新赛事影响力。",
  },
};

export default function ImpactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
