/**
 * Earlier versions of the model, kept in full: the wording of the methodology page as it was,
 * the criteria with their bands, and the values and results at the end of each version.
 * Generated once from the Git history (commit in each file); never edited.
 */
import v02 from './model-0.2.json';
import v03 from './model-0.3.json';
import v10 from './model-1.0.json';
import v11 from './model-1.1.json';
import v12 from './model-1.2.json';
import v13 from './model-1.3.json';

export type Lang2 = { en: string; de: string };
export type Block = ['h' | 'p' | 'li', string] | ['table', string[][]];

export interface ArchiveVersion {
  version: string;
  date: string;
  commit: string;
  text: { en: Block[]; de: Block[] };
  criteria: { id: string; name: Lang2; description: Lang2; bands: { label: Lang2; from: number; below: number | null; points: number[] }[] }[];
  projects: {
    id: string;
    name: string;
    range?: { low: number; high: number };
    total?: number;
    chain: number;
    control: number;
    fairness: number;
    criteria: { id: string; value: number | string | null; state?: 'unknown' | 'does-not-apply'; score: number | null; asOf?: string; why?: Lang2; sources?: string[] }[];
  }[];
}

export const ARCHIVE = [v13, v12, v11, v10, v03, v02] as unknown as ArchiveVersion[];

export const slugOf = (version: string) => `v${version.replace('.', '-')}`;
export const bySlug = (slug: string) => ARCHIVE.find((a) => slugOf(a.version) === slug);
