import type { VisualLanguageKind } from '../../data/services';

interface VisualAccentCardProps {
  kind: VisualLanguageKind;
  title: string;
  code: string;
}

/**
 * Lightweight CSS 3D perspective architectural schematic card reusing
 * the red cylinder, brass valve, and hydrant visual language without WebGL overhead.
 */
export function VisualAccentCard({ kind, title, code }: VisualAccentCardProps) {
  return (
    <div className="perspective-stage">
      <div className="perspective-card border border-hairline bg-surface p-4 sm:p-5">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2.5 sm:mb-4">
          <span className="font-mono text-[11px] font-medium tracking-wider text-ink-muted uppercase">
            {code} · Technical Profile
          </span>
          <span className="h-2 w-2 shrink-0 bg-accent" aria-hidden="true" />
        </div>

        <div className="flex flex-col items-start gap-3.5 sm:flex-row sm:items-center sm:gap-5">
          <div className="flex h-18 w-16 shrink-0 items-center justify-center border border-hairline bg-canvas p-2 sm:h-24 sm:w-20">
            {kind === 'extinguisher' && (
              <svg viewBox="0 0 64 80" className="h-full w-full" aria-hidden="true">
                <path d="M18 28 C18 20, 24 18, 28 18 L36 18 C40 18, 46 20, 46 28 L46 68 L18 68 Z" fill="#A61C1C" />
                <rect x="27" y="10" width="10" height="8" fill="#BFA052" />
                <path d="M31 10 L48 5" stroke="#191B1E" strokeWidth="3" strokeLinecap="round" />
                <path d="M27 14 C14 14, 11 28, 11 54" fill="none" stroke="#191B1E" strokeWidth="3.5" strokeLinecap="round" />
                <rect x="22" y="34" width="20" height="22" fill="#F7F5F0" />
                <circle cx="35" cy="14" r="4" fill="#F7F5F0" stroke="#191B1E" strokeWidth="1.2" />
              </svg>
            )}
            {kind === 'hydrant' && (
              <svg viewBox="0 0 64 80" className="h-full w-full" aria-hidden="true">
                <rect x="22" y="20" width="20" height="44" fill="#A61C1C" />
                <path d="M20 20 C20 10, 44 10, 44 20 Z" fill="#881515" />
                <rect x="13" y="29" width="9" height="10" fill="#BFA052" />
                <rect x="42" y="29" width="9" height="10" fill="#BFA052" />
                <rect x="17" y="64" width="30" height="7" fill="#191B1E" />
                <circle cx="32" cy="40" r="6" fill="#F7F5F0" stroke="#191B1E" strokeWidth="1.5" />
              </svg>
            )}
            {kind === 'system' && (
              <svg viewBox="0 0 64 80" className="h-full w-full" aria-hidden="true">
                <rect x="10" y="14" width="44" height="6" fill="#A61C1C" />
                <rect x="28" y="20" width="8" height="10" fill="#BFA052" />
                <path d="M20 34 L44 34 L40 42 L24 42 Z" fill="#191B1E" />
                <line x1="32" y1="42" x2="32" y2="54" stroke="#A61C1C" strokeWidth="2.5" />
                <path d="M16 58 Q32 48 48 58" fill="none" stroke="#464A52" strokeWidth="2" strokeDasharray="3 3" />
              </svg>
            )}
            {kind === 'compliance' && (
              <svg viewBox="0 0 64 80" className="h-full w-full" aria-hidden="true">
                <rect x="14" y="10" width="36" height="58" fill="#FDFCF9" stroke="#191B1E" strokeWidth="2" />
                <rect x="20" y="18" width="24" height="5" fill="#A61C1C" />
                <line x1="20" y1="32" x2="44" y2="32" stroke="#464A52" strokeWidth="2" />
                <line x1="20" y1="41" x2="44" y2="41" stroke="#464A52" strokeWidth="2" />
                <circle cx="38" cy="55" r="7" fill="none" stroke="#A61C1C" strokeWidth="2.5" />
              </svg>
            )}
            {kind === 'commissioning' && (
              <svg viewBox="0 0 64 80" className="h-full w-full" aria-hidden="true">
                <rect x="12" y="26" width="22" height="34" fill="#A61C1C" />
                <rect x="34" y="34" width="18" height="26" fill="#191B1E" />
                <path d="M23 26 L23 14 L43 14 L43 34" fill="none" stroke="#A61C1C" strokeWidth="4" />
                <circle cx="23" cy="40" r="5" fill="#F7F5F0" />
              </svg>
            )}
          </div>
          <div className="min-w-0">
            <p className="font-display text-base font-semibold text-charcoal">{title}</p>
            <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
              Engineered to statutory inspection norms with documented testing and maintainable components.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

