import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getProjectById, projects } from '@/lib/data';

// Own share card per project (1200x630): name, total score and the three scores, drawn from the published numbers.
// No third-party images or logos. Built once at export time.
export const dynamic = 'force-static';
export const alt = 'Decentralization score on NotSoDeFi.com';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

const INK = '#f7f0dc';
const MUTED = 'rgba(247,240,220,0.62)';

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = getProjectById(id);
  const font = await readFile(
    join(process.cwd(), 'node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff'),
  );
  const s = p?.scores;
  const parts = s
    ? [
        ['Chain', s.chainScore],
        ['Control', s.controlScore],
        ['Fairness', s.fairnessScore],
      ]
    : [];
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 64,
          background: '#150d19',
          color: INK,
          fontFamily: 'Plex',
          border: '14px solid #2b1c30',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 28, color: MUTED }}>
          <div style={{ display: 'flex' }}>NotSoDeFi.com · decentralization score</div>
          <div style={{ display: 'flex' }}>{p ? `scores reviewed ${p.lastUpdated}` : ''}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 72 }}>{p?.name ?? 'NotSoDeFi.com'}</div>
          <div style={{ display: 'flex', alignItems: 'baseline', marginTop: 8 }}>
            <div style={{ display: 'flex', fontSize: 170, color: '#6fd6cf' }}>{s ? s.totalScore.toFixed(1) : ''}</div>
            <div style={{ display: 'flex', fontSize: 56, color: MUTED, marginLeft: 16 }}>{s ? '/ 10' : ''}</div>
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 34 }}>
          <div style={{ display: 'flex', gap: 48 }}>
            {parts.map(([label, v]) => (
              <div key={label as string} style={{ display: 'flex' }}>
                <span style={{ color: MUTED, marginRight: 12 }}>{label}</span>
                <span>{(v as number).toFixed(1)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Plex', data: font, weight: 600, style: 'normal' }] },
  );
}
