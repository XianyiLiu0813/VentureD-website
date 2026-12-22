import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Team · Shanghai 2027",
  robots: { index: false },
};

export default function TeamLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
