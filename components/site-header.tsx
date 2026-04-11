import Image from "next/image";
import Link from "next/link";

import { navItems } from "@/lib/data";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-background/75 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <Link href="#top" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-white/50 bg-white p-0.5 shadow-[0_10px_28px_rgba(255,132,0,0.1)]">
            <Image src="/images/logo.png" alt="Mahfuz Saim logo" width={36} height={36} className="h-full w-full scale-110 object-contain" />
          </span>
          <p className="font-[var(--font-display)] text-lg font-semibold tracking-[0.08em] text-foreground">
            Mahfuz Saim
          </p>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-muted-foreground transition hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>

        <Button asChild variant="secondary">
          <Link href="#contact">Let&apos;s Build</Link>
        </Button>
      </div>
    </header>
  );
}
