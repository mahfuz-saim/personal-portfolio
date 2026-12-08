import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";

import "./globals.css";
import { MotionProvider } from "@/components/motion-provider";
import { ThemeProvider, themeInitScript } from "@/components/theme-provider";

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap"
});

const title = "Mahfuz Saim — Full-Stack Engineer & Startup Founder";
const description =
  "Full-stack engineer and founder building real-time, AI-powered products: WebRTC systems, LLM-assisted apps, fintech tooling and production-grade web & mobile software.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mahfuzsaim.vercel.app"),
  title,
  description,
  keywords: [
    "Mahfuz Saim",
    "Full-Stack Developer",
    "Next.js",
    "React Native",
    "Node.js",
    "WebRTC",
    "AI",
    "Bebsapati",
    "DeveloFirm",
    "RUET"
  ],
  authors: [{ name: "Mahfuz Saim", url: "https://github.com/mahfuz-saim" }],
  openGraph: {
    title,
    description,
    url: "https://mahfuzsaim.vercel.app",
    siteName: "Mahfuz Saim",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@mahfuz_saim"
  }
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#090b11" }
  ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <ThemeProvider>
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
