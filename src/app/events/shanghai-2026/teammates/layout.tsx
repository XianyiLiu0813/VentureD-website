import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Find Teammates · Shanghai 2026",
  description: "Find teammates for VentureD Hackathon Shanghai 2026. Teams of 1–3.",
};

export default function TeammatesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
