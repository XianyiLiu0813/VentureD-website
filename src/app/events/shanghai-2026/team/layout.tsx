import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Team · Shanghai 2026",
  robots: { index: false },
};

export default function TeamLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
