import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Affitor — AI Agent Skills for Affiliate Marketers",
  description:
    "A library of battle-tested AI agent skills that research, optimize, track, and write your affiliate campaigns. Run them via API or the live playground.",
  keywords: ["affiliate marketing", "AI agents", "affiliate tools", "affiliate automation"],
  openGraph: {
    title: "Affitor — AI Agent Skills for Affiliate Marketers",
    description: "Run 50+ specialized AI agent skills on your affiliate campaigns.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body className="font-sans bg-zinc-950 text-zinc-50 antialiased">
        {children}
      </body>
    </html>
  );
}
