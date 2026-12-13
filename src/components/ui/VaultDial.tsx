/**
 * A vault door seen through an X-ray: the "Tresor" motif drawn in the "Röntgen" look.
 * Cyan line art with glow, the locking bolts and gears visible inside, the dial ring turning slowly
 * (CSS class vault-dial, off with prefers-reduced-motion). In the centre one value (score or count)
 * with an optional glowing arc (share of the ring). Decorative; the value is given in the label.
 */
export function VaultDial({
  value,
  caption,
  label,
  arc,
  arcColor = '#7cf7ff',
  bolts = 12,
  hot = 0,
  className = '',
}: {
  value: string;
  caption: string;
  label: string;
  /** 0..1 share of the inner ring to light up; omit for none */
  arc?: number;
  arcColor?: string;
  /** locking bolts around the door */
  bolts?: number;
  /** how many of the bolts are shown red (the "keys" that open it) */
  hot?: number;
  className?: string;
}) {
  const rad = (d: number) => (d * Math.PI) / 180;
  const circ = 2 * Math.PI * 150;
  const C = '#7cf7ff';
  const glow = { filter: 'drop-shadow(0 0 6px rgba(124,247,255,.55))' };
  const ticks = Array.from({ length: 60 }, (_, i) => i);

  return (
    <div role="img" aria-label={label} className={`relative aspect-square w-full [container-type:inline-size] ${className}`}>
      <svg viewBox="0 0 640 640" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="vault-film" cx="50%" cy="45%">
            <stop offset="0" stopColor="#0f1d33" />
            <stop offset="1" stopColor="#05070d" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="320" cy="320" r="318" fill="url(#vault-film)" />
        <g fill="none" stroke={C} style={glow}>
          {/* door frame */}
          <circle cx="320" cy="320" r="300" strokeWidth="2" opacity=".55" />
          <circle cx="320" cy="320" r="286" strokeWidth="1" opacity=".3" strokeDasharray="2 6" />
          <circle cx="320" cy="320" r="244" strokeWidth="2.5" opacity=".8" />
          {/* locking bolts: rods from the door edge inwards */}
          {Array.from({ length: bolts }, (_, i) => {
            const a = rad((i * 360) / bolts - 90);
            const isHot = i < hot;
            const col = isHot ? '#ff3b5c' : C;
            return (
              <g key={i} stroke={col} style={isHot ? { filter: 'drop-shadow(0 0 10px #ff3b5c)' } : undefined}>
                <line x1={320 + Math.cos(a) * 248} y1={320 + Math.sin(a) * 248} x2={320 + Math.cos(a) * 296} y2={320 + Math.sin(a) * 296} strokeWidth={isHot ? 10 : 7} opacity={isHot ? 1 : 0.5} strokeLinecap="round" />
                <circle cx={320 + Math.cos(a) * 296} cy={320 + Math.sin(a) * 296} r={isHot ? 9 : 6} fill={isHot ? '#ff3b5c' : '#05070d'} strokeWidth="2" />
              </g>
            );
          })}
          {/* hidden gears behind the dial */}
          <g opacity=".28" strokeWidth="1.5">
            <circle cx="214" cy="430" r="52" strokeDasharray="6 5" />
            <circle cx="214" cy="430" r="18" />
            <circle cx="438" cy="214" r="40" strokeDasharray="5 5" />
            <circle cx="438" cy="214" r="13" />
            <path d="M214 430 L320 320 L438 214" />
          </g>
        </g>
        {/* dial ring */}
        <g className="vault-dial" fill="none" stroke={C} style={glow}>
          <circle cx="320" cy="320" r="212" strokeWidth="2" opacity=".9" />
          <circle cx="320" cy="320" r="188" strokeWidth="1" opacity=".45" />
          {ticks.map((i) => {
            const a = rad(i * 6);
            const r1 = i % 5 ? 202 : 192;
            return <line key={i} x1={320 + Math.sin(a) * r1} y1={320 - Math.cos(a) * r1} x2={320 + Math.sin(a) * 210} y2={320 - Math.cos(a) * 210} strokeWidth={i % 5 ? 1 : 2.2} opacity={i % 5 ? 0.5 : 0.95} />;
          })}
          <path d="M320 98 l-11 -20 h22z" fill="#ff3b5c" stroke="none" />
        </g>
        <circle cx="320" cy="320" r="164" fill="#05070d" stroke={C} strokeOpacity=".35" strokeWidth="1.5" />
        <circle cx="320" cy="320" r="150" fill="none" stroke="#18233d" strokeWidth="10" />
        {arc !== undefined && (
          <circle
            cx="320" cy="320" r="150" fill="none" stroke={arcColor} strokeWidth="10" strokeLinecap="round"
            strokeDasharray={`${Math.max(0, Math.min(1, arc)) * circ} ${circ}`} transform="rotate(-90 320 320)"
            style={{ filter: `drop-shadow(0 0 10px ${arcColor})` }}
          />
        )}
      </svg>
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <div className="font-[family-name:var(--font-display)] font-bold leading-none tracking-[-0.04em] text-[#e9f1ff] text-[18cqw]">{value}</div>
        <div className="mt-2 font-mono text-[3.4cqw] tracking-[0.2em] text-[#7cf7ff] uppercase">{caption}</div>
      </div>
    </div>
  );
}
