import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "关于",
  description: "VentureD 是一项面向全球青年的公益创新赛事，致力于为各地青年创造跨越边界的创新协作机会。",
  openGraph: {
    title: "关于 VentureD",
    description: "面向全球青年的公益创新赛事。VentureD 的使命与团队。",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
