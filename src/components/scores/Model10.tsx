import Link from 'next/link';
import { projects } from '@/lib/data/projects';
import { byRange } from '@/lib/data/ranges';
import { fmtRange } from '@/lib/range-format';
import { RangeChart } from './RangeChart';
import { ALTERNATIVES, CLEAR, RUNS, SEED, WINDOW_START } from '@/lib/framework/range';
import { fmt1, localePath, type Lang } from '@/lib/i18n';
import { formatDate } from '@/lib/utils/formatting';

/** Final single scores of model 0.3, as they stood on 26 December 2026. They stay readable. */
const OLD: [string, number][] = [
  ['Bitcoin', 7.3], ['Monero', 6.6], ['Litecoin', 6.1], ['Ethereum', 5.9], ['Dogecoin', 5.9], ['Bitcoin Cash', 5.6], ['Kaspa', 5.1], ['Ethereum Classic', 5.1],
];

/** Ranges of model 1.0, as published on 27 December 2026. They stay readable next to 1.1. */
const RANGES_10: Record<string, [number, number]> = {
  bitcoin: [6.3, 7.6], monero: [5.5, 6.6], dogecoin: [5.5, 6.6], litecoin: [5.2, 6.4],
  ethereum: [5.1, 6.0], kaspa: [4.3, 5.6], bitcoincash: [4.3, 5.5], etc: [4.3, 5.4],
};

const link = 'text-blue-400 hover:text-blue-300 underline';

/** Model 1.1: the result, the rule behind it, what changed against 1.0 and what it does not show. */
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
        <h2 id="model10" className="text-[clamp(1.9rem,3.2vw,2.8rem)] leading-tight text-white">{t('Model 1.1: a range instead of one number', 'Modell 1.1: eine Spanne statt einer Zahl')}</h2>
      </div>
      <p>
        {t(
          'A single number with a decimal looks more exact than it is. Weights, scales and several judgements could reasonably be set differently. So every network gets the range its score moves in, and no place in a ranking.',
          'Eine einzelne Kommazahl sieht genauer aus, als sie ist. Gewichte, Stufen und mehrere Einschätzungen ließen sich vertretbar auch anders setzen. Deshalb bekommt jedes Netz die Spanne, in der sich sein Score bewegt, und keinen Platz in einer Rangliste.',
        )}
      </p>
      <RangeChart lang={lang} />

      <h3 className="pt-2 text-xl text-white">{t('What changed against 1.0', 'Was sich gegenüber 1.0 geändert hat')}</h3>
      <p>{t('Formula, weights and bands are unchanged. One input has moved, without changing a score: Ethereum A3 is 4 instead of 3, because Besu reaches the 10% from which a client counts. Three rules are new:', 'Formel, Gewichte und Stufen sind unverändert. Ein Eingangswert hat sich bewegt, ohne eine Note zu ändern: Ethereum A3 ist 4 statt 3, weil Besu die 10 % erreicht, ab denen ein Client zählt. Drei Regeln sind neu:')}</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>{t('Unknown providers (A1, A2): where part of the hash power or stake belongs to no known provider, the value still counts the attributed part. A second reading that counts the whole goes into the range. Neither reading is proven. Bitcoin and Litecoin are already measured on the whole.', 'Unbekannte Anbieter (A1, A2): Gehört ein Teil der Rechenleistung oder des Stakes zu keinem bekannten Anbieter, zählt der Wert weiter den zugeordneten Teil. Eine zweite Lesart am Ganzen geht in die Spanne ein. Keine der beiden ist belegt. Bitcoin und Litecoin werden schon am Ganzen gemessen.')}</li>
        <li>{t('Threshold (A1): all networks count “more than half”, the point from which a group can decide which blocks count. At proof of stake “more than one third”, enough to stop finality, goes into the range too.', 'Schwelle (A1): Alle Netze zählen „mehr als die Hälfte“, ab dort kann eine Gruppe bestimmen, welche Blöcke gelten. Bei Proof of Stake geht zusätzlich „mehr als ein Drittel“ in die Spanne ein, damit lässt sich die Bestätigung anhalten.')}</li>
        <li>{t('Rule changes (B6): every change that binds all operators counts, by hard fork or by vote. None of the eight values changes; it matters for coins that are checked with the calculator or the prompt.', 'Regeländerungen (B6): Jede Änderung, die alle Betreiber bindet, zählt, per Hard Fork oder per Abstimmung. Bei den acht ändert sich kein Wert; wichtig ist das für Coins, die mit Rechner oder Prompt geprüft werden.')}</li>
      </ul>
      <p>
        {t('New next to the scores, without a score of its own: ', 'Neu neben den Noten, ohne eigene Note: ')}
        <Link className={link} href={localePath(lang, '/keys')}>{t('Who has the keys?', 'Wer hat die Schlüssel?')}</Link>
        {t(' with the cost of entry.', ' mit den Einstiegskosten.')}
      </p>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={t('Ranges of model 1.0 and 1.1', 'Spannen von Modell 1.0 und 1.1')}>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/20">
              <th className="py-2 pr-3 text-left">{t('Network', 'Netz')}</th>
              <th className="py-2 pr-3 text-left">{t('1.0 (27 Dec 2026)', '1.0 (27.12.2026)')}</th>
              <th className="py-2 text-left">1.1</th>
            </tr>
          </thead>
          <tbody>
            {byRange().map((p) => (
              <tr key={p.id} className="border-b border-white/10">
                <td className="py-2 pr-3">{p.name}</td>
                <td className="py-2 pr-3 font-mono whitespace-nowrap text-white/60">{fmtRange(lang, { low: RANGES_10[p.id][0], high: RANGES_10[p.id][1] })}</td>
                <td className="py-2 font-mono whitespace-nowrap">{fmtRange(lang, p.range)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-white/65">
        {t('All inputs of model 1.0 as published on 27 December 2026 stay readable and can be recalculated: ', 'Alle Eingangswerte von Modell 1.0, Stand 27. Dezember 2026, bleiben einsehbar und nachrechenbar: ')}
        <a className={link} href="/scores-1.0.json">scores-1.0.json</a>.
      </p>
      <p>{t('The result, said openly: 1.1 does not tell the networks apart any better than 1.0. The ranges of networks with unknown providers become a little wider, which shows the uncertainty that was there before. Ethereum’s range moves up by 0.1 to 0.3, because counting the whole stake favours it. Only Bitcoin Cash and Kaspa swap places by the middle of their ranges, and those overlap.', 'Das Ergebnis, offen gesagt: 1.1 trennt die Netze nicht besser als 1.0. Bei Netzen mit unbekannten Anbietern werden die Spannen etwas breiter und zeigen damit die Unsicherheit, die vorher schon da war. Die Spanne von Ethereum rückt um 0,1 bis 0,3 nach oben, weil die Zählung am gesamten Stake ihm nützt. Nur Bitcoin Cash und Kaspa tauschen nach der Spannenmitte die Plätze, und deren Spannen überlappen.')}</p>

      <p>{t('Correction within 1.1, 27 December 2026: Kaspa C2 (insider share) is now N/A instead of 25%, because no source was found for that number. Kaspa’s range changes from 4.3–5.7 to 4.1–5.9. Fairness then rests on C1 alone. By the rule of the calculator that counts as incomplete, so Kaspa’s range is less certain than the others. The rules and all other networks are unchanged.', 'Korrektur innerhalb von 1.1, 27. Dezember 2026: Kaspa C2 (Insideranteil) steht jetzt auf „k. A.“ statt 25 %, weil sich für diese Zahl keine Quelle fand. Die Spanne von Kaspa ändert sich von 4,3–5,7 auf 4,1–5,9. Fairness stützt sich damit nur auf C1. Nach der Regel des Rechners gilt das als unvollständig, die Spanne von Kaspa ist also unsicherer als die der anderen. Die Regeln und alle anderen Netze sind unverändert.')}</p>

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
      <p>{t('Model 1.0 was frozen on 26 December 2026; model 1.1 has the rules of 27 December 2026. Findings are collected, rules change only as a new version with a date and a reason, and earlier results stay readable. Measured data keep running and events are added as they happen, so a range can move without any rule changing.', 'Modell 1.0 wurde am 26. Dezember 2026 eingefroren, Modell 1.1 hat die Regeln vom 27. Dezember 2026. Funde werden gesammelt, Regeln ändern sich nur noch als neue Version mit Datum und Begründung, frühere Ergebnisse bleiben einsehbar. Messdaten laufen weiter, neue Ereignisse kommen dazu. Eine Spanne kann sich also bewegen, ohne dass sich eine Regel ändert.')}</p>
      <p className="text-sm text-white/65">
        {t('Single scores of model 0.3, last state on 26 December 2026: ', 'Einzelnoten von Modell 0.3, letzter Stand am 26. Dezember 2026: ')}
        {OLD.map(([name, v]) => `${name} ${fmt1(lang, v)}`).join(', ')}.
      </p>
    </section>
  );
}
