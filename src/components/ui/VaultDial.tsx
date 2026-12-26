import { useId } from 'react';

/**
 * A brass vault door, the central motif of the "Tresor" design: every project is a vault.
 * Brass frame with locking bolts, a dial ring that turns slowly (CSS class vault-dial, only when `turning`,
 * off with prefers-reduced-motion), a dark core with an optional glowing arc (score share of the ring)
 * and one value in the centre. Decorative; the value is given in the label.
 */
export function VaultDial({
  value,
  caption,
  label,
  arc,
  arcTo,
  arcColor = '#7fd99a',
  turning = false,
  detail = 'full',
  className = '',
}: {
  value: string;
  caption?: string;
  label: string;
  /** 0..1 share of the inner ring to light up; omit for none */
  arc?: number;
  /** end of a range: the ring from arc to arcTo is lit faintly */
  arcTo?: number;
  arcColor?: string;
  /** dial ring turns slowly (use for one big vault per page) */
  turning?: boolean;
  /** "small" drops fine ticks for small sizes */
  detail?: 'full' | 'small';
  className?: string;
}) {
  const id = useId().replace(/:/g, '');
  const rad = (d: number) => (d * Math.PI) / 180;
  const circ = 2 * Math.PI * 150;
  const n = detail === 'full' ? 100 : 60;
  const ticks = Array.from({ length: n }, (_, i) => i);
  const bolts = Array.from({ length: 12 }, (_, i) => i);
  const shadow = detail === 'full' ? 'drop-shadow(0 30px 60px rgba(0,0,0,.6))' : 'drop-shadow(0 10px 20px rgba(0,0,0,.6))';

  return (
    <div role="img" aria-label={label} className={`relative aspect-square w-full [container-type:inline-size] ${className}`}>
      <svg viewBox="0 0 640 640" className="h-full w-full" aria-hidden="true" style={{ filter: shadow }}>
        <defs>
          <radialGradient id={`${id}b`} cx="40%" cy="30%">
            <stop offset="0" stopColor="#f5d48d" />
            <stop offset=".55" stopColor="#b88235" />
            <stop offset="1" stopColor="#4b3011" />
          </radialGradient>
          <radialGradient id={`${id}d`} cx="50%" cy="40%">
            <stop offset="0" stopColor="#2a2016" />
            <stop offset="1" stopColor="#0f0b07" />
          </radialGradient>
          <linearGradient id={`${id}r`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fbe3a8" />
            <stop offset="1" stopColor="#7d5418" />
          </linearGradient>
        </defs>
        <circle cx="320" cy="320" r="310" fill={`url(#${id}b)`} />
        <circle cx="320" cy="320" r="290" fill="#1a130c" />
        {bolts.map((i) => {
          const a = rad(i * 30);
          return <circle key={i} cx={320 + Math.sin(a) * 262} cy={320 - Math.cos(a) * 262} r="12" fill={`url(#${id}b)`} stroke="#2b1c0b" strokeWidth="2" />;
        })}
        <circle cx="320" cy="320" r="232" fill={`url(#${id}d)`} stroke="#6b4c22" strokeWidth="3" />
        <g className={turning ? 'vault-dial' : undefined}>
          <circle cx="320" cy="320" r="212" fill="none" stroke={`url(#${id}r)`} strokeWidth="26" />
          {ticks.map((i) => {
            const a = rad((i * 360) / n);
            const major = i % (n / 10) === 0;
            const r1 = major ? 194 : 204;
            return (
              <line
                key={i}
                x1={320 + Math.sin(a) * r1}
                y1={320 - Math.cos(a) * r1}
                x2={320 + Math.sin(a) * 220}
                y2={320 - Math.cos(a) * 220}
                stroke="#3a2610"
                strokeWidth={major ? 3.5 : 1.5}
              />
            );
          })}
          <path d="M320 92 l-12 -22 h24z" fill="#d9472b" />
        </g>
        <circle cx="320" cy="320" r="168" fill="#120d08" stroke="#3b2c19" strokeWidth="2" />
        {arc !== undefined && (
          <>
            <circle cx="320" cy="320" r="150" fill="none" stroke="#2a2014" strokeWidth="16" />
            {arcTo !== undefined && (
              <circle
                cx="320" cy="320" r="150" fill="none" stroke={arcColor} strokeWidth="16" opacity="0.38"
                strokeDasharray={`${Math.max(0, Math.min(1, arcTo)) * circ} ${circ}`} transform="rotate(-90 320 320)"
              />
            )}
            <circle
              cx="320" cy="320" r="150" fill="none" stroke={arcColor} strokeWidth="16" strokeLinecap="round"
              strokeDasharray={`${Math.max(0, Math.min(1, arc)) * circ} ${circ}`} transform="rotate(-90 320 320)"
              style={{ filter: `drop-shadow(0 0 10px ${arcColor})` }}
            />
          </>
        )}
      </svg>
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <div className={`font-display leading-none tracking-[-0.02em] text-[#f6ead2] ${value.length > 4 ? 'text-[13cqw] whitespace-nowrap' : 'text-[23cqw]'}`}>{value}</div>
        {caption && <div className="mt-[1.5cqw] font-mono text-[max(3cqw,9px)] tracking-[0.06em] sm:tracking-[0.18em] text-[#b9a684] uppercase whitespace-nowrap">{caption}</div>}
      </div>
    </div>
  );
}
