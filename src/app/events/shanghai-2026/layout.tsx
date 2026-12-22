import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "上海 2027",
  description: "VentureD Hackathon Shanghai 2027 — 旗舰赛事第二届落地上海，2027 年 1 月 19–21 日举办。主题 Agent for the Real World，VentureD 与香港科技大学、香港科技大学上海产教融合中心联合主办，设硬件、未来空间、生物医疗三大赛道。",
  openGraph: {
    title: "VentureD Hackathon Shanghai 2027",
    description: "旗舰赛事第二届落地上海 — 2027 年 1 月 19–21 日。Agent for the Real World · 硬件 / 未来空间 / 生物医疗三大赛道，报名开放中。",
  },
};

export default function ShanghaiLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
