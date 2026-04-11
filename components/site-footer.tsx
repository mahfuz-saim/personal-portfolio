import Link from "next/link";
import { Facebook, Github, Instagram, Linkedin } from "lucide-react";

const iconClassName =
  "flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-accent/40 hover:bg-white/10 hover:text-foreground";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="container flex flex-col gap-3 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>Mahfuz Saim - All rights reserved &copy; {new Date().getFullYear()}</p>
        <div className="flex items-center gap-3">
          <Link
            href="https://www.linkedin.com/in/mahfuz-saim/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className={iconClassName}
          >
            <Linkedin className="h-4 w-4" />
          </Link>
          <Link
            href="https://github.com/mahfuz-saim"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className={iconClassName}
          >
            <Github className="h-4 w-4" />
          </Link>
          <Link
            href="https://www.facebook.com/mahfuzsaim9/"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className={iconClassName}
          >
            <Facebook className="h-4 w-4" />
          </Link>
          <Link
            href="https://x.com/mahfuz_saim"
            target="_blank"
            rel="noreferrer"
            aria-label="X"
            className={iconClassName}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
              <path d="M18.901 1.154h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.636 7.584H.478l8.6-9.83L0 1.154h7.594l5.243 6.932zM17.604 20.634h2.039L6.486 3.25H4.298z" />
            </svg>
          </Link>
          <Link
            href="https://instagram.com/mahfuz_saim"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className={iconClassName}
          >
            <Instagram className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
