import { PROJECTS } from '@/lib/config/projects';
import { projects } from '@/lib/data/projects';
import { formatDelta } from '@/lib/changes';
import { news } from '@/lib/news';
import { changesByDay, historyDates } from '@/lib/history';

export const dynamic = 'force-static';

const BASE = 'https://notsodefi.com';

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Atom feed of the notable day-to-day changes in the tracked network numbers.
export function GET() {
  const dates = historyDates();
  const latest = [dates[dates.length - 1] ?? '2026-12-06', news[0]?.date ?? ''].sort().pop() as string;
  const newsEntries = news.map(
    (n, i) =>
      `<entry><id>${BASE}/#news-${n.date}-${i}</id><title>${esc(n.title)}</title>` +
      `<updated>${n.date}T12:00:00Z</updated><link href="${BASE}${n.link}"/>` +
      `<summary>${esc(n.summary)}</summary></entry>`,
  );
  const entries = changesByDay().slice(0, 30).map((day) => {
    const lines = day.changes.slice(0, 10).map((c) => {
      const cfg = PROJECTS.find((p) => p.kvKey === c.projectKey);
      const name = projects.find((p) => p.id === cfg?.id)?.name ?? c.projectKey;
      return `<li>${esc(name)}: ${esc(c.label)} ${esc(formatDelta(c))}</li>`;
    });
    return (
      `<entry><id>${BASE}/history#${day.date}</id><title>${esc(`Network changes on ${day.date}`)}</title>` +
      `<updated>${day.date}T12:00:00Z</updated><link href="${BASE}/history"/>` +
      `<content type="html">${esc(`<ul>${lines.join('')}</ul>`)}</content></entry>`
    );
  });
  const xml =
    `<?xml version="1.0" encoding="utf-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom">` +
    `<id>${BASE}/feed.xml</id><title>NotSoDeFi.com: what's new and network changes</title>` +
    `<subtitle>New features and notable day-to-day changes in nodes, mining pool shares and hosting. Educational data, not financial advice.</subtitle>` +
    `<link rel="self" href="${BASE}/feed.xml"/><link href="${BASE}/history"/><updated>${latest}T12:00:00Z</updated>` +
    `<author><name>NotSoDeFi.com</name></author>${newsEntries.join('')}${entries.join('')}</feed>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
}
