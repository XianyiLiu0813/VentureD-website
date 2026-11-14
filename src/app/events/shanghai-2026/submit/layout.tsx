import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Submit Project · Shanghai 2026",
  robots: { index: false },
};

export default function SubmitLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
