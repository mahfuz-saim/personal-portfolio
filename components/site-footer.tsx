import { ArrowUp, Facebook, Github, Instagram, Linkedin } from "lucide-react";

import { navItems, site } from "@/lib/data";

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path
      fill="currentColor"
      d="M18.901 1.154h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.636 7.584H.478l8.6-9.83L0 1.154h7.594l5.243 6.932zM17.604 20.634h2.039L6.486 3.25H4.298z"
    />
  </svg>
);

const socials = [
  { label: "GitHub", href: site.github, icon: Github },
  { label: "LinkedIn", href: site.linkedin, icon: Linkedin },
  { label: "X", href: site.x, icon: XIcon },
  { label: "Facebook", href: site.facebook, icon: Facebook },
  { label: "Instagram", href: site.instagram, icon: Instagram }
];

export function SiteFooter() {
  return (
    <footer className="relative mt-10 border-t border-border">
      <div className="container py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-lg font-semibold">Mahfuz Saim</p>
            <p className="mt-1 font-mono text-xs text-muted-foreground">Full-stack engineer · Founder · Building from Bangladesh 🇧🇩</p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-foreground">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition hover:-translate-y-0.5 hover:border-primary/50 hover:text-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Mahfuz Saim. Built with Next.js, Tailwind CSS & Motion.</p>
          <a href="#top" className="inline-flex items-center gap-1.5 transition hover:text-foreground">
            back to top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
