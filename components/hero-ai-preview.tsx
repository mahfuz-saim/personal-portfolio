"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Github, Linkedin, Sparkles } from "lucide-react";

const terminalCommands = [
  {
    command: "whoami",
    output:
      "Full stack developer, startup founder, and CSE undergraduate building production-grade software with strong backend depth and a bias for shipping useful things."
  },
  {
    command: "focus",
    output:
      "Real-time apps, AI-assisted products, scalable APIs, mobile experiences, and software that solves practical business problems."
  },
  {
    command: "wins",
    output:
      "1st Runner-Up at SOLVIO AI Hackathon 2025, 1st Place in the University Innovation Hub Program, and ongoing startup execution through Bebsapati and DeveloFirm."
  },
  {
    command: "stack",
    output:
      "React, Next.js, React Native, Node.js, Python, TypeScript, PostgreSQL, WebRTC, and product-oriented frontend systems."
  },
  {
    command: "mode",
    output:
      "I like owning outcomes end-to-end: product thinking, implementation, iteration, and making the final result feel sharp, reliable, and intentional."
  }
];

export function HeroAiPreview() {
  const [activeCommand, setActiveCommand] = useState(terminalCommands[0]);
  const [visibleCommand, setVisibleCommand] = useState(terminalCommands[0]);
  const [typedOutput, setTypedOutput] = useState("");
  const [showCommand, setShowCommand] = useState(true);
  const [isTyping, setIsTyping] = useState(true);
  const timeoutsRef = useRef<number[]>([]);

  useEffect(() => {
    timeoutsRef.current.forEach((timeout) => window.clearTimeout(timeout));
    timeoutsRef.current = [];

    setVisibleCommand(activeCommand);
    setTypedOutput("");
    setShowCommand(true);
    setIsTyping(true);

    const startTypingTimeout = window.setTimeout(() => {
      let index = 0;

      const typeNext = () => {
        index += 1;
        setTypedOutput(activeCommand.output.slice(0, index));

        if (index < activeCommand.output.length) {
          const nextTimeout = window.setTimeout(typeNext, 16);
          timeoutsRef.current.push(nextTimeout);
        } else {
          setIsTyping(false);
        }
      };

      typeNext();
    }, 320);

    timeoutsRef.current.push(startTypingTimeout);

    return () => {
      timeoutsRef.current.forEach((timeout) => window.clearTimeout(timeout));
      timeoutsRef.current = [];
    };
  }, [activeCommand]);

  return (
    <div className="relative animate-float">
      <div className="absolute -left-6 top-14 h-36 w-36 rounded-full border border-accent/25 bg-accent/10 blur-2xl" />
      <div className="absolute -right-4 bottom-10 h-28 w-28 rounded-full border border-white/10 bg-white/10 blur-2xl" />

      <div className="surface surface-glow p-4">
        <div className="rounded-[1.5rem] border border-white/10 bg-[#0b1118] p-5">
          <div className="mb-4 flex items-center justify-between gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-accent" />
              Terminal
            </div>
          </div>

          <div
            className="min-h-[220px] rounded-[1.4rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] px-5 py-5 font-mono transition duration-300"
          >
            {showCommand ? (
              <p className="text-sm text-slate-300">
                <span className="text-accent">$ </span>
                {visibleCommand.command}
              </p>
            ) : null}

            <div className="mt-6">
              <p className="min-h-[96px] text-lg leading-8 text-slate-100 md:text-[1.15rem]">
                {typedOutput}
                {isTyping ? (
                  <span className="ml-1 inline-block h-5 w-2 animate-pulse rounded-sm bg-accent/90 align-middle" />
                ) : null}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {terminalCommands.map((item) => {
              const isActive = item.command === activeCommand.command;

              return (
                <button
                  key={item.command}
                  type="button"
                  onClick={() => setActiveCommand(item)}
                  className={[
                    "rounded-full border px-3 py-1.5 font-mono text-xs transition",
                    isActive
                      ? "border-accent/40 bg-accent/10 text-accent"
                      : "border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:bg-white/10"
                  ].join(" ")}
                >
                  {item.command}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Link
            href="https://github.com/mahfuz-saim"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm transition hover:bg-white/10"
          >
            GitHub <Github size={16} />
          </Link>
          <Link
            href="https://www.linkedin.com/in/mahfuz-saim/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-2xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-accent transition hover:bg-accent/15"
          >
            LinkedIn <Linkedin size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
