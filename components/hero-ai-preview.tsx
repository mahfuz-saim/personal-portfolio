"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { TerminalSquare } from "lucide-react";

import { cn } from "@/lib/utils";

const terminalCommands = [
  {
    command: "whoami",
    output:
      "Mahfuz Saim — full-stack engineer, startup founder and CSE undergrad at RUET. I ship production software with real backend depth and a bias for useful things."
  },
  {
    command: "cat focus.txt",
    output:
      "Real-time systems (WebRTC, WebSocket), AI-assisted products (Gemini, Claude, OpenAI), fintech tooling for SMEs and mobile apps people actually use."
  },
  {
    command: "git log --wins",
    output:
      "★ 1st Runner-Up — SOLVIO AI Hackathon 2025\n★ 1st Place — University Innovation Hub Program (pre-seed funded)\n★ Founder — Bebsapati · DeveloFirm"
  },
  {
    command: "ls ~/stack",
    output:
      "typescript/  next.js/  react-native/  node.js/  hono/  postgresql/  prisma/  mongodb/  webrtc/  electron/  docker/"
  },
  {
    command: "./philosophy.sh",
    output:
      "Own the outcome end-to-end: understand the problem, ship fast, measure, iterate — and make the final thing feel sharp, reliable and intentional."
  }
];

export function HeroAiPreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [typing, setTyping] = useState(true);
  const [autoplay, setAutoplay] = useState(true);
  const timers = useRef<number[]>([]);

  const active = terminalCommands[activeIndex];

  useEffect(() => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
    setTyped("");
    setTyping(true);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setTyped(active.output);
      setTyping(false);
      return;
    }

    let index = 0;
    const tick = () => {
      index += 2;
      setTyped(active.output.slice(0, index));
      if (index < active.output.length) {
        timers.current.push(window.setTimeout(tick, 14));
      } else {
        setTyping(false);
        if (autoplay) {
          timers.current.push(
            window.setTimeout(() => setActiveIndex((current) => (current + 1) % terminalCommands.length), 4200)
          );
        }
      }
    };
    timers.current.push(window.setTimeout(tick, 380));

    return () => {
      timers.current.forEach(window.clearTimeout);
      timers.current = [];
    };
  }, [active, autoplay]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative [perspective:1200px]"
    >
      <div
        aria-hidden
        className="absolute -inset-px rounded-2xl bg-gradient-to-br from-primary/60 via-accent/30 to-secondary/50 opacity-70 blur-xl"
      />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a0d14] text-slate-200 shadow-2xl">
        {/* window chrome */}
        <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
          <div className="flex gap-1.5" aria-hidden>
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <p className="flex flex-1 items-center justify-center gap-2 font-mono text-xs text-slate-400">
            <TerminalSquare className="h-3.5 w-3.5" />
            saim@portfolio: ~
          </p>
          <span className="font-mono text-[10px] text-emerald-400">● live</span>
        </div>

        <div className="relative min-h-[260px] px-5 py-5 font-mono text-[13px] leading-6 md:min-h-[280px]">
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-16 animate-scan bg-gradient-to-b from-transparent via-cyan-400/[0.04] to-transparent" />
          <p>
            <span className="text-emerald-400">saim</span>
            <span className="text-slate-500">@</span>
            <span className="text-cyan-400">portfolio</span>
            <span className="text-slate-500">:~$ </span>
            <span className="text-slate-100">{active.command}</span>
          </p>
          <p className="mt-3 whitespace-pre-line text-slate-300" aria-live="polite">
            {typed}
            <span
              aria-hidden
              className={cn(
                "ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-cyan-400",
                typing ? "opacity-100" : "animate-blink"
              )}
            />
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 border-t border-white/10 bg-white/[0.02] px-4 py-3">
          {terminalCommands.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.command}
                type="button"
                onClick={() => {
                  setAutoplay(false);
                  setActiveIndex(index);
                }}
                aria-pressed={isActive}
                className={cn(
                  "rounded-md border px-2.5 py-1 font-mono text-[11px] transition",
                  isActive
                    ? "border-cyan-400/50 bg-cyan-400/10 text-cyan-300"
                    : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-200"
                )}
              >
                {item.command}
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
