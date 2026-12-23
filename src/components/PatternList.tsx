import type { ReactNode } from 'react';

const ROW = 'grid gap-x-6 gap-y-1 px-4 py-3.5 sm:grid-cols-[1fr_1.618fr]';

/** Term and pattern side by side; on phones one below the other, so nothing scrolls sideways. */
export function PatternList({
  termHead,
  patternHead,
  items,
}: {
  termHead: string;
  patternHead: string;
  items: { term: ReactNode; pattern: string }[];
}) {
  return (
    <div className="safe overflow-hidden">
      <div aria-hidden="true" className={`${ROW} !hidden border-b border-white/20 font-mono text-xs uppercase tracking-[0.08em] text-[#e8b85a] sm:!grid`}>
        <span>{termHead}</span>
        <span>{patternHead}</span>
      </div>
      <dl className="divide-y divide-white/10">
        {items.map((item) => (
          <div key={item.pattern} className={ROW}>
            <dt className="font-medium text-white">{item.term}</dt>
            <dd className="text-[15px] text-gray-300">{item.pattern}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
