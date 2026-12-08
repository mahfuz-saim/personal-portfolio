"use client";

import { useState } from "react";
import { Check, Copy, Github, Linkedin, Mail, Send } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/data";

const inputClass =
  "w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-4 focus:ring-primary/15";

export function ContactCard() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = `Portfolio inquiry${name ? ` from ${name}` : ""}`;
    const body = `Hi Mahfuz,\n\n${message}\n\n— ${name}${email ? ` (${email})` : ""}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <Reveal className="card gradient-border relative overflow-hidden">
      <div aria-hidden className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div aria-hidden className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />

      <div className="relative grid gap-10 p-6 sm:p-8 md:grid-cols-[1.05fr_0.95fr] md:p-12">
        <div>
          <p className="eyebrow">
            <span className="text-muted-foreground">05</span>
            <span className="h-px w-8 bg-primary/60" aria-hidden />
            Contact
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold leading-[1.1] md:text-5xl">
            Have an idea worth <span className="gradient-text">shipping?</span>
          </h2>
          <p className="mt-5 max-w-md text-pretty text-base leading-7 text-muted-foreground">
            Hiring, collaborating, or need a product built end-to-end? I reply fast and I&apos;m happy to jump on a call.
          </p>

          <button
            type="button"
            onClick={copyEmail}
            className="group mt-8 flex w-full max-w-md items-center justify-between gap-3 rounded-xl border border-border bg-background/60 px-4 py-3.5 text-left transition hover:border-primary/50"
          >
            <span className="flex min-w-0 items-center gap-3">
              <span className="icon-tile h-9 w-9">
                <Mail className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[11px] text-muted-foreground">email</span>
                <span className="block truncate font-mono text-sm">{site.email}</span>
              </span>
            </span>
            <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground group-hover:text-foreground" aria-live="polite">
              {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
              {copied ? "copied" : "copy"}
            </span>
          </button>

          <div className="mt-4 flex flex-wrap gap-3">
            <Button asChild variant="secondary">
              <a href={site.linkedin} target="_blank" rel="noreferrer">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a href={site.github} target="_blank" rel="noreferrer">
                <Github className="h-4 w-4" /> GitHub
              </a>
            </Button>
          </div>
        </div>

        <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border border-border bg-card/80 p-5 backdrop-blur sm:p-6">
          <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
            <span>new_message.ts</span>
            <span className="flex gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
            </span>
          </div>
          <label className="grid gap-1.5 text-sm">
            <span className="font-mono text-xs text-muted-foreground">
              <span className="text-accent">const</span> name =
            </span>
            <input name="name" type="text" required autoComplete="name" placeholder="Your name" className={inputClass} />
          </label>
          <label className="grid gap-1.5 text-sm">
            <span className="font-mono text-xs text-muted-foreground">
              <span className="text-accent">const</span> email =
            </span>
            <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={inputClass} />
          </label>
          <label className="grid gap-1.5 text-sm">
            <span className="font-mono text-xs text-muted-foreground">
              <span className="text-accent">const</span> message =
            </span>
            <textarea
              name="message"
              required
              rows={4}
              placeholder="Tell me what you're building or hiring for…"
              className={`${inputClass} resize-none`}
            />
          </label>
          <Button type="submit" variant="primary" size="lg" className="mt-1 w-full">
            <Send className="h-4 w-4" /> Send message
          </Button>
          <p className="text-center font-mono text-[11px] text-muted-foreground">Opens your email app with the message pre-filled.</p>
        </form>
      </div>
    </Reveal>
  );
}
