import Link from 'next/link';
import { localePath, type Lang } from '@/lib/i18n';
import { scorePrompt } from '@/lib/framework/prompt';
import { CopyButton } from './CopyButton';
import { LICENSE_URL } from '@/lib/framework/citation';

/** "Your coin is missing?": points to the calculator and offers a copyable AI prompt. No coin names, no rating. */
export function MissingCoin({ lang = 'en' }: { lang?: Lang }) {
  const de = lang === 'de';
  const t = (en: string, d: string) => (de ? d : en);
  const prompt = scorePrompt(lang);
  return (
    <section aria-labelledby="missing-coin" className="rounded-md border border-white/15 bg-white/[0.03] px-5 py-5">
      <h2 id="missing-coin" className="text-xl sm:text-2xl font-semibold mb-2">{t('Your coin is missing? Score it yourself.', 'Dein Coin fehlt? Rechne ihn selbst.')}</h2>
      <p className="text-white/75 max-w-2xl mb-4">
        {t(
          'The list stays short on purpose. With the calculator you enter the 14 criteria and get the Dreier DeFi Score with the same formula as here.',
          'Die Liste bleibt mit Absicht kurz. Im Rechner gibst du die 14 Kriterien ein und bekommst den Dreier-DeFi-Score mit derselben Formel wie hier.',
        )}
      </p>
      <p className="mb-5">
        <Link href={localePath(lang, '/calculator')} className="inline-block px-5 py-2.5 rounded-md bg-white text-black font-medium font-mono hover:bg-white/90 shadow-[inset_0_-2px_0_rgba(0,0,0,0.18)] transition-colors">
          {t('Open the calculator', 'Zum Rechner')} →
        </Link>
      </p>
      <details className="group">
        <summary className="cursor-pointer text-[#7cf7ff] hover:text-white font-medium">
          {t('No time to research? Let an AI draft it', 'Keine Zeit zum Recherchieren? Lass eine KI vorarbeiten')}
        </summary>
        <div className="mt-3 space-y-3">
          <p className="text-sm text-white/70 max-w-2xl">
            {t(
              'Copy this prompt into an AI assistant of your choice and replace the placeholder with the coin. It asks for honest research with sources and N/A instead of guesses. Check every value in the calculator afterwards and correct it where needed. The result is an AI estimate, not a NotSoDeFi rating.',
              'Kopier diesen Prompt in eine KI deiner Wahl und setz den Coin ein. Er verlangt ehrliche Recherche mit Quellen und „N/A“ statt Raten. Prüf danach jeden Wert im Rechner und korrigier ihn, wo nötig. Das Ergebnis ist eine KI-Schätzung, keine Bewertung von NotSoDeFi.',
            )}
          </p>
          <p className="text-xs text-white/55 max-w-2xl">
            {t('Formula and criteria are licensed ', 'Formel und Kriterien stehen unter ')}
            <a href={LICENSE_URL} target="_blank" rel="noopener noreferrer license" className="underline hover:text-white">CC BY 4.0</a>
            {t('. The prompt asks the AI to put the credit line under its result.', '. Der Prompt lässt die KI die Quellenangabe unter ihr Ergebnis setzen.')}
          </p>
          <div className="rounded-md border border-white/15 bg-black/40">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-3 py-2">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/55">{t('AI prompt', 'KI-Prompt')}</span>
              <CopyButton text={prompt} label={t('Copy prompt', 'Prompt kopieren')} done={t('Copied', 'Kopiert')} />
            </div>
            <pre className="max-h-80 overflow-auto p-3 text-xs leading-relaxed text-white/80 whitespace-pre-wrap">{prompt}</pre>
          </div>
        </div>
      </details>
    </section>
  );
}
