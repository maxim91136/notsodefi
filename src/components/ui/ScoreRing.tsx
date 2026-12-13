import { fmt1, type Lang } from '@/lib/i18n';

interface ScoreRingProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  label?: string;
  lang?: Lang;
}

const sizes = {
  sm: { width: 72, fontSize: 'text-xs' },
  md: { width: 96, fontSize: 'text-sm' },
  lg: { width: 144, fontSize: 'text-base' },
};

export const scoreGlow = (v: number) => (v >= 7 ? '#7fd99a' : v >= 4 ? '#f0c050' : '#e8664a');

/**
 * Score as a small brass dial with a glowing arc (0 to 10, full circle), design "Tresor".
 * Colour: green from 7, yellow from 4, red below (concentrated control).
 */
export function ScoreRing({ score, size = 'md', showLabel = true, label, lang = 'en' }: ScoreRingProps) {
  const { width, fontSize } = sizes[size];
  const value = Math.max(0, Math.min(10, score));
  const r = 34;
  const circ = 2 * Math.PI * r;
  const col = scoreGlow(value);

  return (
    <div className="flex flex-col items-center">
      <svg
        width={width}
        height={width}
        viewBox="-42 -42 84 84"
        role="img"
        aria-label={`${label ? `${label}: ` : ''}${fmt1(lang, score)} ${lang === 'de' ? 'von' : 'out of'} 10`}
      >
        <circle r="41" fill="#b88235" />
        <circle r="38.5" fill="#120d08" />
        <circle r={r} fill="none" stroke="#2a2014" strokeWidth="6" />
        <g stroke="#6b4c22" strokeWidth="1" strokeLinecap="round">
          {Array.from({ length: 10 }, (_, i) => (
            <line key={i} x1="0" y1="-40" x2="0" y2="-38" transform={`rotate(${i * 36})`} />
          ))}
        </g>
        <circle
          r={r}
          fill="none"
          stroke={col}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${(value / 10) * circ} ${circ}`}
          transform="rotate(-90)"
          style={{ filter: `drop-shadow(0 0 3px ${col})` }}
        />
        <text x="0" y="7.5" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="400" fontSize="23" fill="#f6ead2">
          {fmt1(lang, score)}
        </text>
      </svg>
      <span className="sr-only">{fmt1(lang, score)} / 10</span>
      {showLabel && label && <span className={`mt-1.5 font-mono ${fontSize} text-white/70`}>{label}</span>}
    </div>
  );
}
