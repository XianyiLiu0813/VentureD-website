import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "活动",
  description: "VentureD 旗舰赛事与合作伙伴活动一览。首届 VentureD Hackathon 已在杭州圆满举办，第二届即将落地上海（2027 年 1 月 19–21 日）。",
  openGraph: {
    title: "活动 | VentureD",
    description: "VentureD 旗舰赛事与合作伙伴活动一览。上海 2027 年 1 月即将举办。",
  },
};

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
