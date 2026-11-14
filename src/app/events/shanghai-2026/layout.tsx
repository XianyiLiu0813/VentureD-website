import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "上海 2026",
  description: "VentureD Hackathon Shanghai 2026 — 旗舰赛事第二届落地上海，2026 年 12 月 25–27 日举办。联合上海交通大学计算机学院、上海欧美同学会青年委员会、新加坡国立大学创新创业中心，向全球青年开放。",
  openGraph: {
    title: "VentureD Hackathon Shanghai 2026",
    description: "旗舰赛事第二届落地上海 — 2026 年 12 月 25–27 日。联合 SJTU、上海欧美同学会青年委员会、NUS Enterprise，报名开放中。",
  },
};

export default function ShanghaiLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
