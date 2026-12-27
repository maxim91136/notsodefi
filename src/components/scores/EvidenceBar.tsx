import type { ProjectEvidence, EvidenceKind, Basis } from '@/lib/data/evidence';
import { basisOf } from '@/lib/data/evidence/types';
import type { Lang } from '@/lib/i18n';

export const KIND: Record<EvidenceKind, { en: string; de: string; dot: string }> = {
  measured: { en: 'Measured', de: 'Gemessen', dot: 'bg-[#e8b85a]' },
  documented: { en: 'Documented', de: 'Belegt', dot: 'bg-[#c9d98a]' },
  assessed: { en: 'Assessment', de: 'Einschätzung', dot: 'bg-[#8a6a35]' },
  dated: { en: 'Old figure', de: 'Alte Zahl', dot: 'bg-[#e8a07a]' },
  na: { en: 'Does not apply', de: 'Trifft nicht zu', dot: 'border border-[#8a6a35]' },
  unknown: { en: 'Unknown', de: 'Unbekannt', dot: 'bg-[#b5533c]' },
};

export const BASIS: Record<Basis, { en: string; de: string; dot: string }> = {
  measured: KIND.measured,
  documented: KIND.documented,
  judgement: KIND.assessed,
  na: KIND.na,
  unknown: KIND.unknown,
};

/** How well the score is backed: one mark per criterion, grouped by how the value came about. */
export function EvidenceBar({ evidence, lang }: { evidence: ProjectEvidence; lang: Lang }) {
  const de = lang === 'de';
  const kinds = (Object.keys(BASIS) as Basis[])
    .map((kind) => ({ kind, n: Object.entries(evidence).filter(([id, e]) => basisOf(id, e) === kind).length }))
    .filter((k) => k.n > 0);
  const applies = Object.values(evidence).filter((e) => e.kind !== 'na');
  const known = applies.filter((e) => e.kind !== 'unknown').length;
  return (
    <div className="mt-6 max-w-2xl">
      <p className="mb-2 text-sm font-semibold text-white">{de ? 'Worauf der Score beruht' : 'What the score rests on'}</p>
      <div className="flex gap-1" aria-hidden="true">
        {kinds.flatMap(({ kind, n }) => Array.from({ length: n }, (_, i) => <span key={`${kind}${i}`} className={`h-2 flex-1 rounded-[1px] ${BASIS[kind].dot}`} />))}
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-white/80 [&>li]:!mt-0">
        {kinds.map(({ kind, n }) => (
          <li key={kind} className="flex items-center gap-2">
            <span aria-hidden="true" className={`h-2 w-2 rounded-[1px] ${BASIS[kind].dot}`} />
            {BASIS[kind][lang]} <span className="font-mono text-white">{n}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-sm text-white/70">
        {de ? `${known} von ${applies.length} zutreffenden Kriterien sind bekannt.` : `${known} of ${applies.length} criteria that apply are known.`}
      </p>
    </div>
  );
}
