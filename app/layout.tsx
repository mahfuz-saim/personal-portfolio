import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display"
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mahfuz-sain-portfolio.vercel.app"),
  title: "Mahfuz Saim | Full-Stack Developer & Startup Founder",
  description:
    "Portfolio of Mahfuz Saim, a full-stack developer, startup founder, and CSE undergraduate building real-time apps, AI-driven systems, and production-grade software.",
  openGraph: {
    title: "Mahfuz Saim | Full-Stack Developer & Startup Founder",
    description:
      "Building real-time apps, AI-driven systems, and production-grade digital products.",
    url: "https://mahfuz-sain-portfolio.vercel.app",
    siteName: "Mahfuz Saim Portfolio",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahfuz Saim | Full-Stack Developer & Startup Founder",
    description:
      "Building real-time apps, AI-driven systems, and production-grade digital products."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className={`${displayFont.variable} ${bodyFont.variable} font-[var(--font-body)]`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
