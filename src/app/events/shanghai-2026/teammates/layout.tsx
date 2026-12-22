import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Find Teammates · Shanghai 2027",
  description: "Find teammates for VentureD Hackathon Shanghai 2027. Teams of 1–3.",
};

export default function TeammatesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
