import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register · Shanghai 2027",
  description: "Register for VentureD Hackathon Shanghai 2027, Jan 19–21.",
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
