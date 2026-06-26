import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ad-scout — Competitor Ad Intelligence",
  description:
    "Live demo of ad-scout: an open-source CLI that analyzes competitor Facebook ads using a Haiku → Sonnet Claude pipeline to break down hooks, angles, and offers.",
  openGraph: {
    title: "ad-scout — Competitor Ad Intelligence",
    description:
      "Pick a brand, get an AI-powered breakdown of their competitor ad strategy. Live demo of the ad-scout open-source CLI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0a0a0a] text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
