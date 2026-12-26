import Link from 'next/link';
import { fmt1, localePath, type Lang } from '@/lib/i18n';

/**
 * Record of the change on 23 December 2026, in rank order: score before, effect of new measurements,
 * of corrected inputs and of the rules of model 0.3, score after. Computed in this order; fixed on purpose,
 * because today's scores move on with the daily measurements.
 */
const CHANGE: { id: string; name: string; steps: [number, number, number, number, number]; en: string; de: string }[] = [
  { id: 'bitcoin', name: 'Bitcoin', steps: [7.5, -0.1, 0, -0.2, 7.3], en: 'Only one client has a code base of its own.', de: 'Nur ein Client hat eine eigene Codebasis.' },
  { id: 'monero', name: 'Monero', steps: [6.6, 0, 0, -0.1, 6.6], en: 'One client instead of two, balanced by the corrected bands for rule changes.', de: 'Ein Client statt zwei, ausgeglichen durch die berichtigten Stufen für Regeländerungen.' },
  { id: 'litecoin', name: 'Litecoin', steps: [6.3, -0.4, 0, 0.1, 6.1], en: '75% of the nodes run at hosting companies, not 45%.', de: '75\u00a0% der Nodes stehen bei Hosting-Firmen, nicht 45\u00a0%.' },
  { id: 'ethereum', name: 'Ethereum', steps: [5.6, 0.4, 0.3, -0.4, 5.9], en: 'Insiders had been entered with 25% without evidence; documented are about 10%. New stake data and the rule for unknown stake cancel each other out.', de: 'Für Insider standen 25\u00a0% ohne Beleg, belegt sind rund 10\u00a0%. Neue Stake-Daten und die Regel für unbekannten Stake heben sich auf.' },
  { id: 'dogecoin', name: 'Dogecoin', steps: [6.3, -0.1, -0.4, 0.1, 5.9], en: 'The hard fork of 2014 and the owner of the trademark were missing.', de: 'Der Hard Fork von 2014 und die Eigentümerin der Marke fehlten.' },
  { id: 'bitcoincash', name: 'Bitcoin Cash', steps: [6.4, -0.3, 0, -0.5, 5.6], en: 'Blocks without a known pool no longer make the pools look smaller; one client instead of two.', de: 'Blöcke ohne bekannten Pool machen die Pools nicht mehr kleiner; ein Client statt zwei.' },
  { id: 'kaspa', name: 'Kaspa', steps: [6.0, -0.3, 0, -0.7, 5.1], en: 'Two pools find more than half of the blocks; one client is left; no reliable figure for hosting.', de: 'Zwei Pools finden mehr als die Hälfte der Blöcke, ein Client ist übrig, für das Hosting fehlt eine verlässliche Zahl.' },
  { id: 'etc', name: 'Ethereum Classic', steps: [5.8, -0.4, 0.3, -0.5, 5.1], en: 'Two pools find more than half of the blocks; one client instead of two. The corrected scale for rule changes helps.', de: 'Zwei Pools finden mehr als die Hälfte der Blöcke, ein Client statt zwei. Die berichtigte Skala für Regeländerungen hilft.' },
];

const RULES = {
  en: [
    ['Every value with its reason.', 'Each of the 14 criteria shows value, reason, date and source on the project page. The score is calculated from exactly these entries.'],
    ['Pools and staking.', 'A1 is the smallest number of parties with more than 50%. If more than 10% of the blocks or the stake cannot be attributed to anyone, shares refer to the attributed part; the other figure is given next to it.'],
    ['Clients.', 'Only programs with a code base of their own and at least 10% of the nodes or blocks count.'],
    ['Nodes.', 'If more than half of all nodes sit with one single hosting company, they count as one party and are left out of A4 and A5.'],
    ['Treasury.', 'B4 counts only keys that have power over the protocol. Donation and community funds do not count.'],
    ['Votes.', 'Networks without votes by token get N/A in C3 instead of the best score.'],
    ['Second hand.', 'If a figure was not read from the network itself but published by somebody else, the criterion says so and names where it comes from.'],
    ['Gaps.', 'No reliable source means N/A. Figures older than a year or without a date are marked.'],
    ['Daily.', 'A5 now also comes from the daily measurements for Bitcoin, Litecoin, Dogecoin and Bitcoin Cash; A1 and A2 also for Litecoin.'],
  ],
  de: [
    ['Jeder Wert mit Begründung.', 'Jedes der 14 Kriterien zeigt auf der Projektseite Wert, Grund, Datum und Quelle. Der Score wird genau aus diesen Einträgen berechnet.'],
    ['Pools und Staking.', 'A1 ist die kleinste Zahl von Beteiligten mit mehr als 50 %. Lassen sich mehr als 10 % der Blöcke oder des Stakes niemandem zuordnen, beziehen sich die Anteile auf den zugeordneten Teil; die andere Zahl steht daneben.'],
    ['Clients.', 'Gezählt werden nur Programme mit eigener Codebasis und mindestens 10 % der Nodes oder Blöcke.'],
    ['Nodes.', 'Steht mehr als die Hälfte aller Nodes bei einer einzigen Hosting-Firma, gelten sie als ein Beteiligter und bleiben in A4 und A5 außen vor.'],
    ['Kasse.', 'B4 zählt nur Schlüssel, die Macht über das Protokoll haben. Spenden- und Community-Kassen zählen nicht.'],
    ['Stimmen.', 'Netze ohne Abstimmung nach Token bekommen bei C3 „k. A.“ statt der Bestnote.'],
    ['Sekundärquellen.', 'Stammt eine Zahl nicht direkt aus dem Netz, sondern von einer anderen Stelle, steht das beim Kriterium, samt Herkunft.'],
    ['Lücken.', 'Ohne verlässliche Quelle steht „k. A.“. Zahlen, die älter als ein Jahr sind oder kein Datum haben, sind gekennzeichnet.'],
    ['Täglich.', 'A5 kommt jetzt auch für Bitcoin, Litecoin, Dogecoin und Bitcoin Cash aus den täglichen Messungen, bei Litecoin auch A1 und A2.'],
  ],
} as const;

/** Entry for model 0.3 in the list of model versions: rules, corrected mistakes, scores before and after. */
export function ModelV3({ lang }: { lang: Lang }) {
  const de = lang === 'de';
  const delta = (n: number) => (n === 0 ? '0' : `${n > 0 ? '+' : '\u2212'}${fmt1(lang, Math.abs(n))}`);
  const heads = de ? ['0.2', 'Daten', 'Fehler', 'Modell', '0.3'] : ['0.2', 'Data', 'Mistakes', 'Model', '0.3'];
  return (
    <div className="space-y-4">
      <p>
        <strong>{de ? 'Version 0.3, 23. Dezember 2026.' : 'Version 0.3, 23 December 2026.'}</strong>{' '}
        {de
          ? 'Alle acht Netze neu geprüft, jeder Einzelwert mit Beleg. Die Gewichte sind unverändert, in den Stufen von B1 bis B3 und B6 wurden Rechenfehler behoben.'
          : 'All eight networks reviewed again, every single value with evidence. The weights are unchanged; arithmetic mistakes in the bands of B1 to B3 and B6 were corrected.'}
      </p>
      <ul className="list-disc space-y-1 pl-6">
        {RULES[lang].map(([head, text]) => (
          <li key={head}><strong>{head}</strong> {text}</li>
        ))}
      </ul>
      <p>
        <strong>{de ? 'Behobene Fehler.' : 'Corrected mistakes.'}</strong>{' '}
        {de
          ? 'Bei B6 stieg die Note innerhalb einer Stufe mit der Zahl der Änderungen, statt zu fallen. Bei B1 bis B3 war die 10 nicht erreichbar. Bei Ethereum Classic stand B6 auf der falschen Skala. Bei Dogecoin fehlten der Hard Fork von 2014 und die Eigentümerin der Marke. Bei Kaspa und Ethereum Classic zählte eine Kasse mit, die keine Macht über das Protokoll hat.'
          : 'In B6 the score rose with the number of changes within a band instead of falling. In B1 to B3 a 10 could not be reached. For Ethereum Classic, B6 was on the wrong scale. For Dogecoin, the hard fork of 2014 and the owner of the trademark were missing. For Kaspa and Ethereum Classic, a treasury without power over the protocol was counted.'}
      </p>
      <table className="w-full max-w-2xl text-sm">
        <caption className="pb-3 text-left text-white/70">
          {de
            ? 'Dreier-DeFi-Score vor und nach der Prüfung. Dazwischen steht, wie viele Punkte neue Messwerte, behobene Fehler und die Regeln des Modells 0.3 ausmachen (gerundet).'
            : 'Dreier DeFi Score before and after the review. In between: how many points come from new measurements, corrected mistakes and the rules of model 0.3 (rounded).'}
        </caption>
        <thead>
          <tr className="border-b border-white/20">
            {heads.map((h) => <th key={h} scope="col" className="w-1/5 px-1 py-2 text-right font-medium text-white/80">{h}</th>)}
          </tr>
        </thead>
        {CHANGE.map((c) => (
          <tbody key={c.id} className="border-b border-white/10">
            <tr>
              <th scope="rowgroup" colSpan={5} className="px-1 pt-3 text-left !font-normal text-white/75">
                <Link href={localePath(lang, `/projects/${c.id}`)} className="!font-semibold text-white hover:text-blue-300">{c.name}</Link>
                {'. '}{c[lang]}
              </th>
            </tr>
            <tr>
              {c.steps.map((n, i) => (
                <td key={heads[i]} className={`px-1 pb-3 pt-1 text-right font-mono ${i === 4 ? 'font-bold text-white' : 'text-white/75'}`}>
                  {i === 0 || i === 4 ? fmt1(lang, n) : delta(n)}
                </td>
              ))}
            </tr>
          </tbody>
        ))}
      </table>
      <p>
        {de
          ? 'Ethereum und Dogecoin lagen am 23. Dezember praktisch gleichauf: 5,93 zu 5,92 Punkte. Ihre Reihenfolge konnte sich mit jeder neuen Messung drehen.'
          : 'Ethereum and Dogecoin were practically level on 23 December: 5.93 to 5.92 points. Their order could turn with every new measurement.'}
      </p>
    </div>
  );
}
