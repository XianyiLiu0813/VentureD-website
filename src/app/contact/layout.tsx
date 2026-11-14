import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "合作伙伴",
  description: "与 VentureD 携手共创。无论是高校、企业还是机构，欢迎探索与 VentureD 的合作可能。",
  openGraph: {
    title: "合作伙伴 | VentureD",
    description: "与 VentureD 携手，共同支持全球青年创新赛事。",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
