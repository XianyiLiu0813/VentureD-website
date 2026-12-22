import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects · Shanghai 2027",
  description: "Projects built in 48 hours at VentureD Hackathon Shanghai 2027.",
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
