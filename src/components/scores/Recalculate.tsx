import { Collapse } from '@/components/ui';
import { getAllCriteria } from '@/lib/framework';
import type { ScoreMapping } from '@/lib/framework';
import { localizeCriterion } from '@/lib/i18n/de-framework';
import type { Lang } from '@/lib/i18n';
import { unitOf } from '@/lib/calculator';

const link = 'text-blue-400 hover:text-blue-300 underline';

/** "From value → points" for every criterion, written from the same bands the scores are calculated with. */
export function Recalculate({ lang }: { lang: Lang }) {
  const de = lang === 'de';
  const t = (en: string, d: string) => (de ? d : en);
  const n = (x: number) => x.toLocaleString(de ? 'de-DE' : 'en-US');
  const band = (m: ScoreMapping) => {
    const from = n(m.min);
    const range = Number.isFinite(m.max) ? t(`${from} to below ${n(m.max)}`, `${from} bis unter ${n(m.max)}`) : t(`${from} and more`, `ab ${from}`);
    const [a, b] = Array.isArray(m.score) ? m.score : [m.score, m.score];
    const points = a === b || !Number.isFinite(m.max) ? n(a) : t(`${n(a)} to ${n(b)}`, `${n(a)} bis ${n(b)}`);
    return { range, points };
  };
  return (
    <Collapse title={t('Recalculate every score', 'Jede Note nachrechnen')}>
      <div className="space-y-4 text-white/80">
        <ol className="list-decimal space-y-2 pl-6">
          <li>{t('Each project page shows the value of every criterion with its reason and sources. For judgements the value is a number of points from 0 to 10.', 'Jede Projektseite zeigt je Kriterium den Wert mit Begründung und Quellen. Bei Einschätzungen ist der Wert eine Punktzahl von 0 bis 10.')}</li>
          <li>{t('The tables below turn a value into points. Where a band says "8 to 7", the points move evenly from 8 at its start to 7 at its end. Above the highest band the last number counts.', 'Die Tabellen unten machen aus dem Wert die Punkte. Steht bei einer Stufe „8 bis 7“, gleiten die Punkte gleichmäßig von 8 am Anfang auf 7 am Ende. Oberhalb der höchsten Stufe gilt die letzte Zahl.')}</li>
          <li>{t('Chain, Control and Fairness are each the plain average of their criteria. What is unknown or does not apply is left out. If only bounds are documented, the average of their points counts.', 'Chain, Control und Fairness sind je der einfache Durchschnitt ihrer Kriterien. Was unbekannt ist oder nicht zutrifft, zählt nicht mit. Sind nur Grenzen belegt, gilt das Mittel ihrer Noten.')}</li>
          <li>{t('The total is 0.4 × Chain + 0.4 × Control + 0.2 × Fairness, capped at 1.0 if B5 is below 1. The range comes from the runs described above.', 'Die Gesamtnote ist 0,4 × Chain + 0,4 × Control + 0,2 × Fairness, bei B5 unter 1 höchstens 1,0. Die Spanne entsteht aus den oben beschriebenen Durchläufen.')}</li>
        </ol>
        <p>
          {t('All values, bands and settings in one file: ', 'Alle Werte, Stufen und Einstellungen in einer Datei: ')}
          <a className={link} href="/scores.json">scores.json</a>
          {t('. A short program that recalculates every range from it, without any code of this site: ', '. Ein kurzes Programm, das daraus jede Spanne neu rechnet, ohne Code dieser Seite: ')}
          <a className={link} href="/recompute.mjs" download>recompute.mjs</a>
          {t(' (run it with node recompute.mjs).', ' (Aufruf: node recompute.mjs).')}
        </p>
        <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {getAllCriteria().map((base) => {
            const c = localizeCriterion(base, lang);
            return (
              <table key={c.id} className="w-full self-start text-sm">
                <caption className="pb-1 text-left font-medium text-white">{c.id} {c.name}</caption>
                <thead>
                  <tr className="border-b border-white/20 text-white/60">
                    <th className="py-1 pr-4 text-left font-normal">{t('Value', 'Wert')}{unitOf(c.id, lang) && ` (${unitOf(c.id, lang)})`}</th>
                    <th className="py-1 text-right font-normal">{t('Points', 'Punkte')}</th>
                  </tr>
                </thead>
                <tbody>
                  {[...c.mappings].sort((a, b) => a.min - b.min).map((m) => {
                    const row = band(m);
                    return (
                      <tr key={m.min} className="border-b border-white/10">
                        <td className="py-1 pr-4">{row.range}</td>
                        <td className="py-1 text-right font-mono">{row.points}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            );
          })}
        </div>
      </div>
    </Collapse>
  );
}
