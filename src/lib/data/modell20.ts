/** Modell 2.0: die vier Spannen je Netz. Einmal beim ersten Zugriff gerechnet. */
import { rechne } from '@/lib/model20/rechnung.mjs';
import { startSpanne } from '@/lib/model20/start.mjs';
import { daten } from './modell20-daten';
import { projects } from './projects';
import { mid } from '@/lib/range-format';
import type { Range } from '@/lib/framework/range';

export type Stand = { heute: Range; start: Range; regelAlle: Range; regelZehn: Range };

let cache: Record<string, Stand> | null = null;
export function stand(): Record<string, Stand> {
  if (cache) return cache;
  const erg = rechne(undefined, daten()) as Record<string, Omit<Stand, 'start'>>;
  return (cache = Object.fromEntries(projects.map((p) => [p.id, { ...erg[p.id], start: startSpanne(p.id) as Range }])));
}

/** Reihenfolge nach der Mitte von „Heute“, dann nach Namen. Eine Lesereihenfolge, keine Rangliste. */
export function nachHeute() {
  const s = stand();
  return projects.map((p) => ({ ...p, stand: s[p.id] })).sort((a, b) => mid(b.stand.heute) - mid(a.stand.heute) || a.name.localeCompare(b.name));
}
