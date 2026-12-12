import { citation, LICENSE_URL } from '@/lib/framework/citation';
import type { Lang } from '@/lib/i18n';
import { CopyButton } from './CopyButton';

/** "Using the score? Credit it like this": the CC BY 4.0 attribution with a copy button. */
export function Cite({ lang = 'en' }: { lang?: Lang }) {
  const de = lang === 'de';
  const line = citation(lang);
  return (
    <div className="rounded-md border border-white/15 px-4 py-3 text-sm">
      <p className="text-white/70 mb-2">
        {de ? 'Formel und Kriterien stehen unter ' : 'Formula and criteria are licensed '}
        <a href={LICENSE_URL} target="_blank" rel="noopener noreferrer license" className="underline hover:text-white">CC BY 4.0</a>
        {de ? '. Wer sie nutzt, nennt die Quelle so:' : '. If you use them, credit the source like this:'}
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <code className="flex-1 min-w-[14rem] font-mono text-xs text-white/85 break-words">{line}</code>
        <CopyButton text={line} label={de ? 'Quellenangabe kopieren' : 'Copy citation'} done={de ? 'Kopiert' : 'Copied'} />
      </div>
    </div>
  );
}
