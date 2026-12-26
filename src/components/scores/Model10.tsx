import { projects } from '@/lib/data/projects';
import { RangeChart } from './RangeChart';
import { ALTERNATIVES, CLEAR, RUNS, SEED, WINDOW_START } from '@/lib/framework/range';
import { fmt1, type Lang } from '@/lib/i18n';
import { formatDate } from '@/lib/utils/formatting';

/** Final single scores of model 0.3, as they stood on 26 December 2026. They stay readable. */
const OLD: [string, number][] = [
  ['Bitcoin', 7.3], ['Monero', 6.6], ['Litecoin', 6.1], ['Ethereum', 5.9], ['Dogecoin', 5.9], ['Bitcoin Cash', 5.6], ['Kaspa', 5.1], ['Ethereum Classic', 5.1],
];

const link = 'text-blue-400 hover:text-blue-300 underline';

/** Model 1.0: the result, the rule behind it and what it does not show. */
export function Model10({ lang }: { lang: Lang }) {
  const de = lang === 'de';
  const t = (en: string, d: string) => (de ? d : en);
  const chain = [...projects].sort((a, b) => b.scores.chainScore - a.scores.chainScore).slice(0, 2);
  const btc = projects.find((p) => p.id === 'bitcoin')!.scores;
  const eth = projects.find((p) => p.id === 'ethereum')!.scores;
  const n = (x: number) => x.toLocaleString(de ? 'de-DE' : 'en-US');
  return (
    <section aria-labelledby="model10" className="mb-10 space-y-5 text-white/80">
      <div>
        <h2 id="model10" className="text-[clamp(1.9rem,3.2vw,2.8rem)] leading-tight text-white">{t('Model 1.0: a range instead of one number', 'Modell 1.0: eine Spanne statt einer Zahl')}</h2>
      </div>
      <p>
        {t(
          'A single number with a decimal looks more exact than it is. Weights, scales and several judgements could reasonably be set differently. So every network gets the range its score moves in, and no place in a ranking.',
          'Eine einzelne Kommazahl sieht genauer aus, als sie ist. Gewichte, Stufen und mehrere Einschätzungen ließen sich vertretbar auch anders setzen. Deshalb bekommt jedes Netz die Spanne, in der sich sein Score bewegt, und keinen Platz in einer Rangliste.',
        )}
      </p>
      <RangeChart lang={lang} />

      <h3 className="pt-2 text-xl text-white">{t('How the range is calculated', 'So wird die Spanne gerechnet')}</h3>
      <p>{t(`The score is calculated ${n(RUNS)} times with a fixed start value (${SEED}), so that a second person gets the same numbers. In every run:`, `Der Score wird ${n(RUNS)}-mal mit festem Startwert (${SEED}) gerechnet, damit ein Zweiter auf dieselben Zahlen kommt. In jedem Durchlauf:`)}</p>
      <ul className="list-disc space-y-1 pl-6">
        <li>{t('Weights: Chain 0.3 to 0.5, Control 0.3 to 0.5, Fairness 0.1 to 0.3, scaled to a sum of 1.', 'Gewichte: Chain 0,3 bis 0,5, Control 0,3 bis 0,5, Fairness 0,1 bis 0,3, auf die Summe 1 gebracht.')}</li>
        <li>{t('Scale: every criterion score s becomes 10 × (s/10)^k, k from 0.7 to 1.4, the same for all networks.', 'Stufen: Jede Kriteriennote s wird zu 10 × (s/10)^k, k von 0,7 bis 1,4, für alle Netze gleich.')}</li>
        <li>{t('Judgements B1, B2, B3: up to 1 point up or down.', 'Einschätzungen B1, B2, B3: bis zu 1 Punkt nach oben oder unten.')}</li>
        <li>
          {t('Disputed inputs: ', 'Strittige Werte: ')}
          {Object.entries(ALTERNATIVES).map(([id, c]) => `${projects.find((p) => p.id === id)!.name} ${Object.entries(c).map(([k, v]) => `${k} = ${v.map(n).join(t(' or ', ' oder '))}`).join(', ')}`).join('; ')}.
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

      <h3 className="pt-2 text-xl text-white">{t('Freezing', 'Einfrieren')}</h3>
      <p>{t('Model 1.0 has been frozen since 26 December 2026. Findings are collected, rules change only as a new version (next: 1.1) with a date and a reason, and earlier results stay readable. Measured data keep running and events are added as they happen, so a range can move without any rule changing.', 'Modell 1.0 ist seit dem 26. Dezember 2026 eingefroren. Funde werden gesammelt, Regeln ändern sich nur noch als neue Version (als Nächstes 1.1) mit Datum und Begründung, frühere Ergebnisse bleiben einsehbar. Messdaten laufen weiter, neue Ereignisse kommen dazu. Eine Spanne kann sich also bewegen, ohne dass sich eine Regel ändert.')}</p>
      <p className="text-sm text-white/65">
        {t('Single scores of model 0.3, last state on 26 December 2026: ', 'Einzelnoten von Modell 0.3, letzter Stand am 26. Dezember 2026: ')}
        {OLD.map(([name, v]) => `${name} ${fmt1(lang, v)}`).join(', ')}.
      </p>
    </section>
  );
}
