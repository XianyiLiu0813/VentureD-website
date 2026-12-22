import type { Metadata } from "next";
import { Space_Grotesk, Dancing_Script, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClientProviders from "@/components/ClientProviders";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const BASE_URL = "https://venturedhackathon.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "VentureD Hackathon — Where Ideas Become Real",
    template: "%s | VentureD",
  },
  description: "VentureD is a nonprofit hackathon for the next generation of global builders. 48 hours. Real challenges. 500+ participants from 8 countries and 63 universities. Next stop: Shanghai, Jan 2027.",
  keywords: ["VentureD", "hackathon", "innovation", "AI", "youth", "Shanghai", "startup", "global", "builders", "tech competition"],
  openGraph: {
    type: "website",
    siteName: "VentureD",
    title: "VentureD Hackathon — Where Ideas Become Real",
    description: "A nonprofit hackathon for the next generation of global builders. 500+ participants · 8 countries · 63 universities. Shanghai, Jan 19–21, 2027.",
    url: BASE_URL,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "VentureD Hackathon — Where Ideas Become Real",
    description: "A nonprofit hackathon for the next generation of global builders. 500+ participants · 8 countries · 63 universities. Shanghai, Jan 2027.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${spaceGrotesk.variable} ${dancingScript.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <ClientProviders>
          <Navbar />
          <main className="flex-1 pt-16">
            {children}
          </main>
          <Footer />
        </ClientProviders>
      </body>
    </html>
  );
}
