"use client";

import { useEffect, useState } from "react";
import { MoonStar, SunMedium } from "lucide-react";

type Theme = "dark" | "light";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("portfolio-theme") as Theme | null;
    // const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const activeTheme = storedTheme ?? "dark";

    setTheme(activeTheme);
    document.documentElement.classList.toggle("dark", activeTheme === "dark");
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) {
      return;
    }

    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("portfolio-theme", theme);
  }, [mounted, theme]);

  return (
    <>
      {children}
      {/* Theme changing option - commented out to use dark theme by default */}
      {/* <button
        type="button"
        aria-label="Toggle theme"
        aria-pressed={theme === "light"}
        onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
        className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-card/80 text-sm font-semibold text-foreground shadow-glow backdrop-blur md:bottom-8 md:right-8"
      >
        {theme === "dark" ? <SunMedium className="h-5 w-5" /> : <MoonStar className="h-5 w-5" />}
      </button> */}
    </>
  );
}
