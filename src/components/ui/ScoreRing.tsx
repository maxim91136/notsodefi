import { useId } from 'react';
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

const pt = (a: number, r: number) => {
  const t = (a * Math.PI) / 180;
  return `${(r * Math.sin(t)).toFixed(2)} ${(-r * Math.cos(t)).toFixed(2)}`;
};
const arc = (a0: number, a1: number, r: number, color: string) => (
  <path d={`M ${pt(a0, r)} A ${r} ${r} 0 0 1 ${pt(a1, r)}`} fill="none" stroke={color} strokeWidth={4} />
);

/**
 * Score as an analog gauge (0 to 10, 240 degree sweep) with a hammer-head pointer
 * and a segment-style readout. Zones: orange 0-4, yellow 4-7, teal 7-10.
 */
export function ScoreRing({ score, size = 'md', showLabel = true, label, lang = 'en' }: ScoreRingProps) {
  const { width, fontSize } = sizes[size];
  const id = useId().replace(/:/g, '');
  const value = Math.max(0, Math.min(10, score));
  const angle = -120 + 24 * value;
  const ticks = [-120, -96, -72, -48, -24, 0, 24, 48, 72, 96, 120];

  return (
    <div className="flex flex-col items-center">
      <svg
        width={width}
        height={width}
        viewBox="-42 -42 84 84"
        role="img"
        aria-label={lang === 'de' ? `Wertung ${fmt1(lang, score)} von 10` : `Score ${fmt1(lang, score)} out of 10`}
      >
        <defs>
          <linearGradient id={`${id}c`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F2F5F7" />
            <stop offset=".25" stopColor="#9CA6AE" />
            <stop offset=".55" stopColor="#4D565F" />
            <stop offset=".8" stopColor="#DAE1E6" />
            <stop offset="1" stopColor="#69737D" />
          </linearGradient>
          <radialGradient id={`${id}f`} cx=".5" cy=".45" r=".55">
            <stop offset="0" stopColor="#F7EFE0" />
            <stop offset=".85" stopColor="#EFE3C8" />
            <stop offset="1" stopColor="#D2C09E" />
          </radialGradient>
        </defs>
        <circle r="41" fill={`url(#${id}c)`} />
        <circle r="37" fill="#2B1C30" />
        <circle r="35" fill={`url(#${id}f)`} />
        {arc(-120, -24, 31, '#EE6C2B')}
        {arc(-24, 48, 31, '#F2B544')}
        {arc(48, 120, 31, '#2C8C88')}
        <g stroke="#1A111E" strokeWidth="1.4" strokeLinecap="round">
          {ticks.map((a, i) => (
            <line key={a} x1="0" y1="-33" x2="0" y2={i % 5 === 0 ? -26 : -29} transform={`rotate(${a})`} />
          ))}
        </g>
        <rect x="-13" y="12" width="26" height="10" rx="2" fill="#1A111E" />
        <text x="0" y="19.6" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="600" fontSize="8" fill="#F2B544">
          {fmt1(lang, score)}
        </text>
        <g transform={`rotate(${angle})`}>
          <line x1="0" y1="8" x2="0" y2="-27" stroke="#1A111E" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="-5" y="-30" width="10" height="6" rx="1" fill="#EE6C2B" stroke="#1A111E" strokeWidth="1.2" />
        </g>
        <circle r="4.6" fill={`url(#${id}c)`} stroke="#1A111E" strokeWidth="1" />
        <circle r="1.5" fill="#1A111E" />
      </svg>
      <span className="sr-only">{fmt1(lang, score)} / 10</span>
      {showLabel && label && <span className={`mt-1.5 font-mono ${fontSize} text-white/70`}>{label}</span>}
    </div>
  );
}
