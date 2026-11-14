import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register · Shanghai 2026",
  description: "Register for VentureD Hackathon Shanghai 2026, Dec 25–27.",
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
