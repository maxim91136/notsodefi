import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getProjectById, projects } from '@/lib/data';
import { stand } from '@/lib/data/modell20';
import { fmtRange } from '@/lib/range-format';

// Own share card per project (1200x630): name, “Today” in the dial and the three figures, drawn from the published numbers.
// No third-party images or logos. Built once at export time.
export const dynamic = 'force-static';
export const alt = 'Dreier DeFi Score on NotSoDeFi.com';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

const INK = '#f6ead2';
const MUTED = 'rgba(246,234,210,0.62)';
const GOLD = '#e8b85a';
const glow = (v: number) => (v >= 7 ? '#7fd99a' : v >= 4 ? '#f0c050' : '#e8664a');

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = getProjectById(id);
  const dir = join(process.cwd(), 'node_modules/@fontsource/inter/files');
  const [regular, bold] = await Promise.all([
    readFile(join(dir, 'inter-latin-400-normal.woff')),
    readFile(join(dir, 'inter-latin-800-normal.woff')),
  ]);
  const s = p ? stand()[p.id] : undefined;
  const range = s?.heute;
  const parts = s
    ? [
        ['Today', fmtRange('en', s.heute)],
        ['Launch', fmtRange('en', s.start)],
        ['Rule fidelity', fmtRange('en', s.regelAlle)],
      ]
    : [];
  const circ = 2 * Math.PI * 150;
  const col = range ? glow((range!.low + range!.high) / 2) : GOLD;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '56px 72px',
          background: 'radial-gradient(ellipse at 75% 0%, #3a2814 0%, #0d0a07 60%)',
          color: INK,
          fontFamily: 'Inter',
          border: '14px solid #1a130c',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
          <div style={{ display: 'flex', fontSize: 28, color: MUTED }}>
            <span style={{ color: INK, fontWeight: 800 }}>NotSo</span>
            <span style={{ color: GOLD, fontWeight: 800 }}>DeFi</span>
            <span>.com · Dreier DeFi Score</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 84, fontWeight: 800, letterSpacing: -2 }}>{p?.name ?? 'NotSoDeFi.com'}</div>
            <div style={{ display: 'flex', fontSize: 30, color: MUTED, marginTop: 6 }}>{p ? `${p.symbol} · last criterion review ${p.lastUpdated}` : ''}</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 32 }}>
            {parts.map(([label, v]) => (
              <div key={label} style={{ display: 'flex' }}>
                <span style={{ color: MUTED, width: 230 }}>{label}</span>
                <span style={{ color: GOLD, fontWeight: 800 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', position: 'relative', width: 420, height: 420 }}>
          <svg width="420" height="420" viewBox="0 0 640 640">
            <defs>
              <radialGradient id="b" cx="40%" cy="30%">
                <stop offset="0" stopColor="#f5d48d" />
                <stop offset=".55" stopColor="#b88235" />
                <stop offset="1" stopColor="#4b3011" />
              </radialGradient>
            </defs>
            <circle cx="320" cy="320" r="310" fill="url(#b)" />
            <circle cx="320" cy="320" r="290" fill="#1a130c" />
            {Array.from({ length: 12 }, (_, i) => {
              const an = (i * 30 * Math.PI) / 180;
              return <circle key={i} cx={320 + Math.sin(an) * 262} cy={320 - Math.cos(an) * 262} r="12" fill="url(#b)" />;
            })}
            <circle cx="320" cy="320" r="212" fill="none" stroke="#c99a4e" strokeWidth="26" />
            <circle cx="320" cy="320" r="168" fill="#120d08" />
            <circle cx="320" cy="320" r="150" fill="none" stroke="#2a2014" strokeWidth="16" />
            {s && (
              <circle
                cx="320" cy="320" r="150" fill="none" stroke={col} strokeWidth="16" strokeLinecap="round"
                strokeDasharray={`${((range!.low + range!.high) / 20) * circ} ${circ}`} transform="rotate(-90 320 320)"
              />
            )}
          </svg>
          <div style={{ position: 'absolute', left: 0, top: 0, width: 420, height: 420, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ display: 'flex', fontSize: 46, fontWeight: 800 }}>{range ? `${range.low.toFixed(1)}–${range.high.toFixed(1)}` : '?'}</div>
            <div style={{ display: 'flex', fontSize: 22, color: MUTED, letterSpacing: 3 }}>/ 10</div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Inter', data: regular, weight: 400, style: 'normal' },
        { name: 'Inter', data: bold, weight: 800, style: 'normal' },
      ],
    },
  );
}
