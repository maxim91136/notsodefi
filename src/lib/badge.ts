/** Small SVG badge ("Dreier DeFi Score | Bitcoin today 5.3–6.3/10") that other sites can embed. */

const CHAR_WIDTH = 6.6; // average width of the 11 px sans-serif text, good enough for a badge
const PAD = 10;

export function badgeColor(score: number): string {
  if (score >= 7) return '#2ea043';
  if (score >= 4) return '#c69026';
  if (score >= 1.5) return '#d4691e';
  return '#d1242f';
}

function esc(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function badgeSvg(name: string, range: { low: number; high: number }): string {
  const score = (range.low + range.high) / 2;
  const label = 'Dreier DeFi Score';
  const value = `${name} today ${range.low.toFixed(1)}–${range.high.toFixed(1)}/10`;
  const lw = Math.round(label.length * CHAR_WIDTH + PAD * 2);
  const vw = Math.round(value.length * CHAR_WIDTH + PAD * 2);
  const w = lw + vw;
  const title = esc(`${label} (NotSoDeFi.com): ${value}`);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="20" role="img" aria-label="${title}">` +
    `<title>${title}</title>` +
    `<clipPath id="r"><rect width="${w}" height="20" rx="3"/></clipPath>` +
    `<g clip-path="url(#r)"><rect width="${lw}" height="20" fill="#24292f"/><rect x="${lw}" width="${vw}" height="20" fill="${badgeColor(score)}"/></g>` +
    `<g fill="#fff" font-family="Verdana,DejaVu Sans,sans-serif" font-size="11" text-anchor="middle">` +
    `<text x="${lw / 2}" y="14">${esc(label)}</text><text x="${lw + vw / 2}" y="14">${esc(value)}</text></g></svg>\n`
  );
}
