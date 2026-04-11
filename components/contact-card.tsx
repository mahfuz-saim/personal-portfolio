import Link from "next/link";
import { Github, Mail, Send } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ContactCard() {
  return (
    <div className="surface surface-glow grid gap-6 overflow-hidden p-5 sm:p-7 md:gap-8 md:grid-cols-[1.1fr_0.9fr] md:p-10">
      <div>
        <span className="eyebrow">Contact</span>
        <h3 className="mt-5 text-3xl font-semibold md:text-4xl">Let&apos;s build something with real-world impact.</h3>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
          I enjoy building production-grade apps, real-time systems, and practical startup software. If you&apos;re hiring, collaborating, or want to discuss an idea, reach out.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="mailto:mahfuzsaim9@gmail.com">
              <Mail className="h-4 w-4" />
              Email Me
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="https://github.com/mahfuz-saim" target="_blank" rel="noreferrer">
              <Github className="h-4 w-4" />
              GitHub
            </Link>
          </Button>
        </div>
      </div>

      <form className="rounded-[24px] border border-white/10 bg-black/10 p-4 sm:p-5">
        <div className="grid gap-4">
          <label className="grid gap-2 text-sm">
            <span>Name</span>
            <input
              type="text"
              placeholder="Your name"
              className="h-11 rounded-2xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-secondary"
            />
          </label>
          <label className="grid gap-2 text-sm">
            <span>Email</span>
            <input
              type="email"
              placeholder="you@example.com"
              className="h-11 rounded-2xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-secondary"
            />
          </label>
          <label className="grid gap-2 text-sm">
            <span>Project</span>
            <textarea
              placeholder="Tell me what you're building or hiring for."
              rows={4}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-secondary resize-none"
            />
          </label>
          <Button asChild className="w-full">
            <Link
              href="mailto:mahfuzsaim9@gmail.com?subject=Portfolio%20Inquiry&body=Hi%20Mahfuz%20Saim%2C%0D%0A%0D%0AI%20would%20like%20to%20connect%20about..."
            >
              <Send className="h-4 w-4" />
              Open Email Draft
            </Link>
          </Button>
        </div>
      </form>
    </div>
  );
}
