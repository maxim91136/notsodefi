import Link from 'next/link';
import { projects } from '@/lib/data/projects';
import { byRange, inputOf } from '@/lib/data/ranges';
import { isBounds } from '@/lib/framework';
import { fmtRange } from '@/lib/range-format';
import { RangeChart } from './RangeChart';
import { Rules12 } from './Rules12';
import { CLEAR, RUNS, SEED, WINDOW_START } from '@/lib/framework/range';
import { fmt1, localePath, type Lang } from '@/lib/i18n';
import { formatDate } from '@/lib/utils/formatting';

/** Final single scores of model 0.3, as they stood on 26 December 2026. They stay readable. */
const OLD: [string, number][] = [
  ['Bitcoin', 7.3], ['Monero', 6.6], ['Litecoin', 6.1], ['Ethereum', 5.9], ['Dogecoin', 5.9], ['Bitcoin Cash', 5.6], ['Kaspa', 5.1], ['Ethereum Classic', 5.1],
];

/** Ranges of model 1.0 and 1.1, as published on 27 December 2026. They stay readable next to 1.2. */
const RANGES_10: Record<string, [number, number]> = {
  bitcoin: [6.3, 7.6], monero: [5.5, 6.6], dogecoin: [5.5, 6.6], litecoin: [5.2, 6.4],
  ethereum: [5.1, 6.0], kaspa: [4.3, 5.6], bitcoincash: [4.3, 5.5], etc: [4.3, 5.4],
};
const RANGES_11: Record<string, [number, number]> = {
  bitcoin: [6.3, 7.6], monero: [5.5, 6.7], dogecoin: [5.5, 6.7], litecoin: [5.2, 6.4],
  ethereum: [5.2, 6.3], kaspa: [4.3, 5.7], bitcoincash: [4.4, 5.7], etc: [4.3, 5.4],
};

const link = 'text-blue-400 hover:text-blue-300 underline';

/** Model 1.2: the result, the rules behind it, what changed against 1.1 and what it does not show. */
export function Model10({ lang }: { lang: Lang }) {
  const de = lang === 'de';
  const t = (en: string, d: string) => (de ? d : en);
  const chain = [...projects].sort((a, b) => b.scores.chainScore - a.scores.chainScore).slice(0, 2);
  const btc = projects.find((p) => p.id === 'bitcoin')!.scores;
  const eth = projects.find((p) => p.id === 'ethereum')!.scores;
  const n = (x: number) => x.toLocaleString(de ? 'de-DE' : 'en-US');
  const readings = (p: (typeof projects)[number]) => {
    const { values, readings: groups = [] } = inputOf(p);
    const grouped = new Set(groups.flatMap((sets) => sets.flatMap((set) => Object.keys(set))));
    const bounds = Object.entries(values).flatMap(([id, v]) => (isBounds(v) && !grouped.has(id) ? [`(${id} = ${v.map(n).join(' / ')})`] : []));
    return [
      ...groups.map((sets) => `(${Object.keys(sets[0]).map((id) => `${id} = ${sets.map((set) => n(set[id])).join(' / ')}`).join(', ')})`),
      ...bounds,
    ];
  };
  return (
    <section aria-labelledby="model10" className="mb-10 space-y-5 text-white/80">
      <div>
        <h2 id="model10" className="text-[clamp(1.9rem,3.2vw,2.8rem)] leading-tight text-white">{t('Model 1.2: a range instead of one number', 'Modell 1.2: eine Spanne statt einer Zahl')}</h2>
      </div>
      <p>
        {t(
          'A single number with a decimal looks more exact than it is. Weights, scales and several judgements could reasonably be set differently. So every network gets the range its score moves in, and no place in a ranking.',
          'Eine einzelne Kommazahl sieht genauer aus, als sie ist. Gewichte, Stufen und mehrere Einschätzungen ließen sich vertretbar auch anders setzen. Deshalb bekommt jedes Netz die Spanne, in der sich sein Score bewegt, und keinen Platz in einer Rangliste.',
        )}
      </p>
      <RangeChart lang={lang} />

      <h3 id="model12" className="scroll-mt-20 pt-2 text-xl text-white">{t('What 1.2 changes against 1.1, and why', 'Was 1.2 gegenüber 1.1 ändert, und warum')}</h3>
      <p>{t('Formula, weights, the bands of the counted values and the calculation of the range are unchanged. All 14 criteria of all eight networks were checked again against the same questions. Two weaknesses came out: some values rested on an overall impression instead of a count, and “N/A” did not say whether a lever is missing or only the source. So the rules became more exact, and all eight networks were rated again by them. What each value rests on is on the project page.', 'Formel, Gewichte, die Stufen der gezählten Werte und die Rechnung der Spanne sind unverändert. Alle 14 Kriterien aller acht Netze wurden noch einmal mit denselben Fragen geprüft. Zwei Schwächen kamen heraus: Einige Werte beruhten auf einem Gesamteindruck statt auf einer Zählung, und „k. A.“ sagte nicht, ob der Hebel fehlt oder nur die Quelle. Deshalb sind die Regeln genauer geworden, und alle acht Netze wurden danach neu bewertet. Worauf jeder Wert beruht, steht auf der Projektseite.')}</p>
      <Rules12 lang={lang} />
      <p>
        {t('Next to the scores, without a score of its own: ', 'Neben den Noten, ohne eigene Note: ')}
        <Link className={link} href={localePath(lang, '/keys')}>{t('Who has the keys?', 'Wer hat die Schlüssel?')}</Link>
        {t(' with the cost of entry.', ' mit den Einstiegskosten.')}
      </p>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={t('Ranges of model 1.0, 1.1 and 1.2', 'Spannen von Modell 1.0, 1.1 und 1.2')}>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/20">
              <th className="py-2 pr-3 text-left">{t('Network', 'Netz')}</th>
              <th className="py-2 pr-3 text-left">1.0</th>
              <th className="py-2 pr-3 text-left">1.1</th>
              <th className="py-2 text-left">1.2</th>
            </tr>
          </thead>
          <tbody>
            {byRange().map((p) => (
              <tr key={p.id} className="border-b border-white/10">
                <td className="py-2 pr-3">{p.name}</td>
                <td className="py-2 pr-3 font-mono whitespace-nowrap text-white/60">{fmtRange(lang, { low: RANGES_10[p.id][0], high: RANGES_10[p.id][1] })}</td>
                <td className="py-2 pr-3 font-mono whitespace-nowrap text-white/60">{fmtRange(lang, { low: RANGES_11[p.id][0], high: RANGES_11[p.id][1] })}</td>
                <td className="py-2 font-mono whitespace-nowrap">{fmtRange(lang, p.range)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-white/65">
        {t('The columns 1.0 and 1.1 show the state of 27 December 2026. All their inputs stay readable and can be recalculated: ', 'Die Spalten 1.0 und 1.1 zeigen den Stand vom 27. Dezember 2026. Alle Eingangswerte bleiben einsehbar und nachrechenbar: ')}
        <a className={link} href="/scores-1.0.json">scores-1.0.json</a>, <a className={link} href="/scores-1.1.json">scores-1.1.json</a>.
      </p>

      <h3 className="pt-2 text-xl text-white">{t('How the range is calculated', 'So wird die Spanne gerechnet')}</h3>
      <p>{t(`The score is calculated ${n(RUNS)} times with a fixed start value (${SEED}), so that a second person gets the same numbers. In every run:`, `Der Score wird ${n(RUNS)}-mal mit festem Startwert (${SEED}) gerechnet, damit ein Zweiter auf dieselben Zahlen kommt. In jedem Durchlauf:`)}</p>
      <ul className="list-disc space-y-1 pl-6">
        <li>{t('Weights: Chain 0.3 to 0.5, Control 0.3 to 0.5, Fairness 0.1 to 0.3, scaled to a sum of 1.', 'Gewichte: Chain 0,3 bis 0,5, Control 0,3 bis 0,5, Fairness 0,1 bis 0,3, auf die Summe 1 gebracht.')}</li>
        <li>{t('Scale: every criterion score s becomes 10 × (s/10)^k, k from 0.7 to 1.4, the same for all networks.', 'Stufen: Jede Kriteriennote s wird zu 10 × (s/10)^k, k von 0,7 bis 1,4, für alle Netze gleich.')}</li>
        <li>{t('Judgements B1, B2, B3: up to 1 point up or down.', 'Einschätzungen B1, B2, B3: bis zu 1 Punkt nach oben oder unten.')}</li>
        <li>
          {t('Second readings. What stands in one bracket belongs together, each run draws one of the values: ', 'Zweite Lesarten. Was in einer Klammer steht, gehört zusammen, je Durchlauf wird einer der Werte gezogen: ')}
          {projects.map((p) => ({ name: p.name, list: readings(p) })).filter((x) => x.list.length).map((x) => `${x.name} ${x.list.join(', ')}`).join('; ')}.
        </li>
        <li>{t(`B5: in half of the runs only events since ${formatDate(WINDOW_START, lang)} count.`, `B5: In der Hälfte der Durchläufe zählen nur Ereignisse seit dem ${formatDate(WINDOW_START, lang)}.`)}</li>
      </ul>
      <p>{t(`The range runs from the 5th to the 95th percentile. A is clearly ahead of B if it scores higher in at least ${CLEAR * 100}% of the runs. Two ranges can overlap and one network can still be clearly ahead, because both move together with the weights.`, `Die Spanne reicht vom 5. bis zum 95. Perzentil. A liegt klar vor B, wenn A in mindestens ${CLEAR * 100} % der Durchläufe höher liegt. Zwei Spannen können sich überlappen und ein Netz trotzdem klar vorn liegen, weil sich beide mit den Gewichten gemeinsam bewegen.`)}</p>
      <p className="text-white/65">{t('Dropped: the first draft also sorted the networks into three groups. The rule was fixed before the first calculation and dropped after its result was seen. It put Litecoin behind although its range almost matched that of Dogecoin, one group higher, and it could not be explained in plain words.', 'Verworfen: Der erste Entwurf sortierte die Netze zusätzlich in drei Gruppen. Die Regel stand vor der ersten Rechnung fest und wurde verworfen, nachdem das Ergebnis zu sehen war. Sie stellte Litecoin nach hinten, obwohl sich seine Spanne fast mit der von Dogecoin eine Gruppe höher deckte, und sie ließ sich nicht verständlich erklären.')}</p>
      <p>
        {t('Code: ', 'Code: ')}
        <a className={link} href="https://github.com/maxim91136/notsodefi/blob/main/src/lib/framework/range.ts" target="_blank" rel="noopener noreferrer">range.ts</a>
        {t(', events behind B5 and B6: ', ', Ereignisse hinter B5 und B6: ')}
        <a className={link} href="https://github.com/maxim91136/notsodefi/blob/main/src/lib/data/evidence/events.ts" target="_blank" rel="noopener noreferrer">events.ts</a>
        {t(', all inputs: ', ', alle Eingangswerte: ')}
        <a className={link} href="/scores.json">scores.json</a>.
      </p>

      <h3 className="pt-2 text-xl text-white">{t('On the chain criteria alone, Bitcoin is not first', 'Nur nach den Chain-Kriterien liegt Bitcoin nicht vorn')}</h3>
      <p>
        {t(
          `The five chain criteria rest on counts and shares of the running network. On these alone ${chain[0].name} (${fmt1(lang, chain[0].scores.chainScore)}) is ahead of ${chain[1].name} (${fmt1(lang, chain[1].scores.chainScore)}). The main reason is A3: Ethereum has several independent client programs, Bitcoin practically one. Bitcoin stays ahead of Ethereum overall through control (${fmt1(lang, btc.controlScore)} to ${fmt1(lang, eth.controlScore)}) and fairness (${fmt1(lang, btc.fairnessScore)} to ${fmt1(lang, eth.fairnessScore)}). Monero, Litecoin, Dogecoin and Bitcoin Cash have the same fairness score as Bitcoin; against them its lead is not due to the launch. Judgements and the weighting of past events play a part in the control score.`,
          `Die fünf Chain-Kriterien beruhen auf Zahlen und Anteilen aus dem laufenden Netz. Allein danach liegt ${chain[0].name} (${fmt1(lang, chain[0].scores.chainScore)}) vor ${chain[1].name} (${fmt1(lang, chain[1].scores.chainScore)}). Hauptgrund ist A3: Ethereum hat mehrere unabhängige Client-Programme, Bitcoin praktisch eines. Insgesamt bleibt Bitcoin vor Ethereum durch Control (${fmt1(lang, btc.controlScore)} zu ${fmt1(lang, eth.controlScore)}) und Fairness (${fmt1(lang, btc.fairnessScore)} zu ${fmt1(lang, eth.fairnessScore)}). Monero, Litecoin, Dogecoin und Bitcoin Cash haben bei Fairness denselben Wert wie Bitcoin; ihnen gegenüber kommt sein Vorsprung nicht vom Start. Beim Control Score spielen Einschätzungen und die Gewichtung früherer Ereignisse mit.`,
        )}
      </p>
      <p>{t('Every value is marked: measured (counts and shares), documented (dated events and allocations with a source) or judgement.', 'Jeder Wert ist gekennzeichnet: gemessen (Zahlen und Anteile), belegt (datierte Ereignisse und Zuteilungen mit Quelle) oder Einschätzung.')}</p>

      <h3 className="pt-2 text-xl text-white">{t('Versions', 'Versionen')}</h3>
      <p>{t('Model 1.0 was frozen on 26 December 2026; models 1.1 and 1.2 have rules of 27 December 2026. The model keeps being developed: rules change only as a new version with a date and a reason, and earlier results stay readable. Measured data keep running and events are added as they happen, so a range can move without any rule changing.', 'Modell 1.0 wurde am 26. Dezember 2026 eingefroren, die Modelle 1.1 und 1.2 haben Regeln vom 27. Dezember 2026. Das Modell wird weiterentwickelt: Regeln ändern sich nur als neue Version mit Datum und Begründung, frühere Ergebnisse bleiben einsehbar. Messdaten laufen weiter, neue Ereignisse kommen dazu. Eine Spanne kann sich also bewegen, ohne dass sich eine Regel ändert.')}</p>
      <p className="text-sm text-white/65">
        {t('Single scores of model 0.3, last state on 26 December 2026: ', 'Einzelnoten von Modell 0.3, letzter Stand am 26. Dezember 2026: ')}
        {OLD.map(([name, v]) => `${name} ${fmt1(lang, v)}`).join(', ')}.
      </p>
    </section>
  );
}
