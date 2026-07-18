import { cn } from "@/lib/utils";

/**
 * Motif graphique signature du site : une frise de losanges
 * et de points inspirée des tissus "wax" (pagne) portés lors
 * des cérémonies à Kinshasa, redessinée en fin trait doré.
 * Sert de fil conducteur visuel entre toutes les sections.
 */
export function WaxDivider({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 24"
      fill="none"
      className={cn("h-4 w-40 text-[var(--color-or)]", className)}
      aria-hidden="true"
    >
      <line x1="0" y1="12" x2="140" y2="12" stroke="currentColor" strokeWidth="1" />
      <line x1="260" y1="12" x2="400" y2="12" stroke="currentColor" strokeWidth="1" />
      {Array.from({ length: 5 }).map((_, i) => {
        const cx = 160 + i * 20;
        return (
          <g key={i}>
            <path
              d={`M${cx} 4 L${cx + 8} 12 L${cx} 20 L${cx - 8} 12 Z`}
              stroke="currentColor"
              strokeWidth="1"
              fill={i === 2 ? "currentColor" : "none"}
            />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Texture de fond en pleine largeur — même vocabulaire graphique
 * que WaxDivider mais tramé en motif répété, très basse opacité.
 * Prévu pour être posé en position absolute derrière une section.
 */
export function WaxBackdrop({ className }: { className?: string }) {
  const patternId = "wax-motif";
  return (
    <svg
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={patternId}
          x="0"
          y="0"
          width="64"
          height="64"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M32 4 L52 32 L32 60 L12 32 Z"
            stroke="var(--color-or)"
            strokeWidth="0.75"
            fill="none"
          />
          <circle cx="32" cy="32" r="2.5" fill="var(--color-or)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
