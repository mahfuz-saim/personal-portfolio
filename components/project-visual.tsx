import type { ProjectVisual as VisualKind } from "@/lib/data";

/**
 * Lightweight generative SVG illustrations, one per project theme.
 * Colours come from theme tokens so they adapt to light/dark mode.
 */
export function ProjectVisual({ kind }: { kind: VisualKind }) {
  return (
    <svg viewBox="0 0 400 180" className="h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={`grid-${kind}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" className="stroke-foreground/[0.07]" strokeWidth="1" />
        </pattern>
        <linearGradient id={`fade-${kind}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.35" />
          <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="180" fill={`url(#grid-${kind})`} />
      {renderers[kind]()}
    </svg>
  );
}

const renderers: Record<VisualKind, () => React.ReactNode> = {
  vision: () => (
    <g>
      {/* camera tiles */}
      {[0, 1, 2].map((i) => (
        <rect key={i} x={30 + i * 118} y={28} width={104} height={124} rx={8} className="fill-muted/70 stroke-border" />
      ))}
      {/* people silhouettes */}
      {[70, 196, 300].map((x, i) => (
        <g key={x} className="fill-foreground/25">
          <circle cx={x} cy={78 + i * 4} r={10} />
          <rect x={x - 14} y={92 + i * 4} width={28} height={40} rx={10} />
        </g>
      ))}
      {/* detection boxes */}
      {[
        [52, 62, "person 0.97"],
        [178, 66, "person 0.93"],
        [282, 70, "person 0.88"]
      ].map(([x, y, label], i) => (
        <g key={i}>
          <rect
            x={x as number}
            y={y as number}
            width={38}
            height={76}
            rx={3}
            fill="none"
            className={i === 1 ? "viz-draw stroke-accent" : "viz-draw stroke-primary"}
            strokeWidth={2}
            style={{ animationDelay: `${i * 0.3}s` }}
          />
          <rect x={x as number} y={(y as number) - 14} width={62} height={13} rx={2} className={i === 1 ? "fill-accent" : "fill-primary"} />
          <text x={(x as number) + 4} y={(y as number) - 4} className="fill-background font-mono" fontSize="9">
            {label}
          </text>
        </g>
      ))}
      <circle cx={44} cy={40} r={4} className="fill-red-500">
        <animate attributeName="opacity" values="1;0.2;1" dur="1.4s" repeatCount="indefinite" />
      </circle>
      <text x={52} y={43} className="fill-foreground/60 font-mono" fontSize="9">
        REC · CAM-01
      </text>
    </g>
  ),
  finance: () => (
    <g>
      <path
        d="M20 140 L70 120 L110 128 L150 96 L190 104 L230 70 L270 82 L310 52 L350 60 L380 36 L380 180 L20 180 Z"
        fill={`url(#fade-finance)`}
      />
      <path
        d="M20 140 L70 120 L110 128 L150 96 L190 104 L230 70 L270 82 L310 52 L350 60 L380 36"
        fill="none"
        strokeWidth={2.5}
        strokeLinejoin="round"
        className="viz-draw stroke-primary"
      />
      <path d="M230 70 L270 92 L310 120 L350 112 L380 138" fill="none" strokeDasharray="4 5" strokeWidth={2} className="stroke-accent/70" />
      <line x1={20} x2={380} y1={130} y2={130} className="stroke-red-500/50" strokeDasharray="3 4" />
      <text x={24} y={124} className="fill-red-500/80 font-mono" fontSize="9">
        cash floor
      </text>
      {[
        [26, 24, "cash in hand", "৳ 48,200"],
        [146, 24, "14-day forecast", "+12.4%"]
      ].map(([x, y, label, value]) => (
        <g key={label as string}>
          <rect x={x as number} y={y as number} width={110} height={38} rx={8} className="fill-card stroke-border" />
          <text x={(x as number) + 10} y={(y as number) + 15} className="fill-muted-foreground font-mono" fontSize="8.5">
            {label}
          </text>
          <text x={(x as number) + 10} y={(y as number) + 30} className="fill-foreground font-mono" fontSize="12" fontWeight="600">
            {value}
          </text>
        </g>
      ))}
      <circle cx={380} cy={36} r={4} className="fill-primary" />
      <circle cx={380} cy={36} r={4} className="viz-ring fill-primary/40" />
    </g>
  ),
  learning: () => (
    <g>
      <rect x={30} y={30} width={130} height={120} rx={8} className="fill-card stroke-border" transform="rotate(-4 95 90)" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1={44} x2={44 + 90 - (i % 3) * 18} y1={56 + i * 14} y2={54 + i * 14} className="stroke-foreground/25" strokeWidth={3} strokeLinecap="round" transform="rotate(-4 95 90)" />
      ))}
      <path d="M170 90 C 195 90, 200 90, 225 90" className="viz-draw stroke-primary" strokeWidth={2} fill="none" />
      <polygon points="225,85 234,90 225,95" className="fill-primary" />
      <text x={178} y={80} className="fill-primary font-mono" fontSize="9">
        AI
      </text>
      <rect x={244} y={30} width={130} height={120} rx={8} className="fill-card stroke-primary/50" />
      <text x={256} y={50} className="fill-foreground font-mono" fontSize="10" fontWeight="600">
        Quiz · Physics
      </text>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={256} y={62 + i * 26} width={106} height={18} rx={4} className={i === 1 ? "fill-secondary/20 stroke-secondary" : "fill-muted stroke-border"} />
          <text x={264} y={74 + i * 26} className="fill-foreground/70 font-mono" fontSize="8.5">
            {["A. v = u + at", "B. s = ut + ½at²", "C. F = mv"][i]}
          </text>
        </g>
      ))}
    </g>
  ),
  map: () => (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M0 ${50 + i * 30} C 80 ${30 + i * 30}, 140 ${80 + i * 30}, 220 ${55 + i * 30} S 360 ${40 + i * 30}, 400 ${60 + i * 30}`}
          fill="none"
          className="stroke-foreground/10"
          strokeWidth={1.5}
        />
      ))}
      <path d="M60 140 L140 70 L250 110 L330 50" fill="none" className="viz-draw stroke-primary" strokeWidth={2} strokeDasharray="5 5" />
      {[
        [60, 140, "fill-secondary"],
        [140, 70, "fill-primary"],
        [250, 110, "fill-accent"],
        [330, 50, "fill-red-500"]
      ].map(([x, y, color], i) => (
        <g key={i} style={{ animationDelay: `${i * 0.4}s` }}>
          <circle cx={x as number} cy={y as number} r={8} className={`viz-ring ${color as string} opacity-40`} style={{ animationDelay: `${i * 0.5}s` }} />
          <path
            d={`M${x} ${(y as number) + 2} l-7 -12 a8 8 0 1 1 14 0 z`}
            className={color as string}
          />
          <circle cx={x as number} cy={(y as number) - 12} r={3} className="fill-background" />
        </g>
      ))}
      <rect x={262} y={126} width={120} height={36} rx={8} className="fill-card stroke-border" />
      <text x={272} y={141} className="fill-muted-foreground font-mono" fontSize="8.5">
        nearby resources
      </text>
      <text x={272} y={155} className="fill-foreground font-mono" fontSize="10" fontWeight="600">
        🚑 3 · 🛶 2 · 🩺 5
      </text>
    </g>
  ),
  voice: () => (
    <g>
      <rect x={24} y={30} width={170} height={110} rx={8} className="fill-card stroke-border" />
      <rect x={24} y={30} width={170} height={16} rx={8} className="fill-muted" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={34 + i * 9} cy={38} r={2.5} className="fill-foreground/30" />
      ))}
      <rect x={36} y={58} width={70} height={8} rx={3} className="fill-foreground/15" />
      <rect x={36} y={72} width={140} height={8} rx={3} className="fill-foreground/10" />
      <rect x={36} y={86} width={110} height={8} rx={3} className="fill-foreground/10" />
      <rect x={36} y={104} width={60} height={22} rx={4} className="fill-primary/20 stroke-primary/60" />
      <text x={110} y={156} textAnchor="middle" className="fill-muted-foreground font-mono" fontSize="8.5">
        screen @ 2 fps → gemini
      </text>
      {Array.from({ length: 22 }).map((_, i) => (
        <rect
          key={i}
          x={214 + i * 7.5}
          y={50}
          width={4}
          height={80}
          rx={2}
          className={`viz-bar ${i % 4 === 0 ? "fill-accent" : "fill-primary"}`}
          style={{ animationDelay: `${(i * 0.07) % 1.4}s`, opacity: 0.85 }}
        />
      ))}
    </g>
  ),
  mobile: () => (
    <g>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${110 + i * 110} ${i === 0 ? 18 : 30}) rotate(${i === 0 ? -6 : 6})`}>
          <rect width={84} height={150} rx={14} className="fill-card stroke-border" strokeWidth={1.5} />
          <rect x={30} y={6} width={24} height={5} rx={2.5} className="fill-foreground/20" />
          <rect x={10} y={22} width={64} height={30} rx={6} className={i === 0 ? "fill-primary/25" : "fill-accent/25"} />
          <text x={16} y={34} className="fill-foreground/70 font-mono" fontSize="6.5">
            {i === 0 ? "Today's sales" : "Baki due"}
          </text>
          <text x={16} y={46} className="fill-foreground font-mono" fontSize="9" fontWeight="600">
            {i === 0 ? "৳ 12,450" : "৳ 3,200"}
          </text>
          {[0, 1, 2, 3].map((r) => (
            <g key={r}>
              <circle cx={18} cy={66 + r * 18} r={5} className="fill-foreground/15" />
              <rect x={28} y={63 + r * 18} width={34 - r * 4} height={6} rx={3} className="fill-foreground/15" />
            </g>
          ))}
          <rect x={10} y={134} width={64} height={8} rx={4} className={i === 0 ? "fill-primary" : "fill-accent"} />
        </g>
      ))}
    </g>
  ),
  flow: () => (
    <g>
      {["Part", "Job", "Invoice", "Van"].map((label, i) => (
        <g key={label}>
          <rect x={20 + i * 96} y={70} width={78} height={40} rx={8} className={i === 0 ? "fill-primary/15 stroke-primary" : "fill-card stroke-border"} />
          <text x={59 + i * 96} y={94} textAnchor="middle" className="fill-foreground font-mono" fontSize="11" fontWeight="600">
            {label}
          </text>
          {i < 3 ? (
            <path id={`flow-path-${i}`} d={`M${98 + i * 96} 90 L${116 + i * 96} 90`} className="stroke-primary" strokeWidth={2} markerEnd="" />
          ) : null}
        </g>
      ))}
      <path id="flow-track" d="M59 70 C 59 30, 347 30, 347 70" fill="none" className="stroke-foreground/15" strokeDasharray="4 5" />
      <circle r={5} className="fill-secondary">
        <animateMotion dur="3s" repeatCount="indefinite" path="M59 70 C 59 30, 347 30, 347 70" />
      </circle>
      <text x={200} y={140} textAnchor="middle" className="fill-muted-foreground font-mono" fontSize="9">
        $119 thermostat → WO-19482 → INV-2231 → VAN-12
      </text>
    </g>
  ),
  edu: () => (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={30 + i * 88} y={40} width={76} height={100} rx={8} className="fill-card stroke-border" />
          <rect x={30 + i * 88} y={40} width={76} height={40} rx={8} className={["fill-primary/25", "fill-accent/25", "fill-secondary/25", "fill-primary/15"][i]} />
          <rect x={40 + i * 88} y={90} width={56} height={6} rx={3} className="fill-foreground/20" />
          <rect x={40 + i * 88} y={102} width={40} height={6} rx={3} className="fill-foreground/10" />
          <rect x={40 + i * 88} y={122} width={56} height={5} rx={2.5} className="fill-muted" />
          <rect x={40 + i * 88} y={122} width={[48, 30, 18, 8][i]} height={5} rx={2.5} className="fill-secondary" />
        </g>
      ))}
    </g>
  )
};
