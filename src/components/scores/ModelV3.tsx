import Link from 'next/link';
import { getProjectsByScore } from '@/lib/data';
import { fmt1, localePath, type Lang } from '@/lib/i18n';

/** Published scores of model 0.2 on the day of the change, for comparison. */
const SCORES_V2: Record<string, number> = {
  bitcoin: 7.5, monero: 6.6, bitcoincash: 6.4, litecoin: 6.3, dogecoin: 6.3, kaspa: 6.0, etc: 5.8, ethereum: 5.6,
};

const RULES = {
  en: [
    ['Every value with its reason.', 'Each of the 14 criteria shows value, reason, date and source on the project page. The score is calculated from exactly these entries.'],
    ['Pools and staking.', 'A1 is the smallest number of parties with more than 50%. If more than 10% of the blocks or the stake cannot be attributed to anyone, shares refer to the attributed part; the other figure is given next to it.'],
    ['Clients.', 'Only programs with a code base of their own and at least 10% of the nodes or blocks count.'],
    ['Nodes.', 'If more than half of all nodes sit with one single hosting company, they count as one party and are left out of A4 and A5.'],
    ['Treasury.', 'B4 counts only keys that have power over the protocol. Donation and community funds do not count.'],
    ['Votes.', 'Networks without votes by token get N/A in C3 instead of the best score.'],
    ['Gaps.', 'No reliable source means N/A. Figures older than a year or without a date are marked.'],
    ['Daily.', 'A5 now also comes from the daily measurements for Bitcoin, Litecoin, Dogecoin and Bitcoin Cash.'],
  ],
  de: [
    ['Jeder Wert mit Begründung.', 'Jedes der 14 Kriterien zeigt auf der Projektseite Wert, Grund, Datum und Quelle. Der Score wird genau aus diesen Einträgen berechnet.'],
    ['Pools und Staking.', 'A1 ist die kleinste Zahl von Beteiligten mit mehr als 50 %. Lassen sich mehr als 10 % der Blöcke oder des Stakes niemandem zuordnen, beziehen sich die Anteile auf den zugeordneten Teil; die andere Zahl steht daneben.'],
    ['Clients.', 'Gezählt werden nur Programme mit eigener Codebasis und mindestens 10 % der Nodes oder Blöcke.'],
    ['Nodes.', 'Steht mehr als die Hälfte aller Nodes bei einer einzigen Hosting-Firma, gelten sie als ein Beteiligter und bleiben in A4 und A5 außen vor.'],
    ['Kasse.', 'B4 zählt nur Schlüssel, die Macht über das Protokoll haben. Spenden- und Community-Kassen zählen nicht.'],
    ['Stimmen.', 'Netze ohne Abstimmung nach Token bekommen bei C3 „k. A.“ statt der Bestnote.'],
    ['Lücken.', 'Ohne verlässliche Quelle steht „k. A.“. Zahlen, die älter als ein Jahr sind oder kein Datum haben, sind gekennzeichnet.'],
    ['Täglich.', 'A5 kommt jetzt auch für Bitcoin, Litecoin, Dogecoin und Bitcoin Cash aus den täglichen Messungen.'],
  ],
} as const;

/** Entry for model 0.3 in the list of model versions: rules, corrected mistakes, scores before and after. */
export function ModelV3({ lang }: { lang: Lang }) {
  const de = lang === 'de';
  const ranked = getProjectsByScore();
  return (
    <div className="space-y-4">
      <p>
        <strong>{de ? 'Version 0.3, 23. Dezember 2026.' : 'Version 0.3, 23 December 2026.'}</strong>{' '}
        {de
          ? 'Alle acht Netze neu geprüft, jeder Einzelwert mit Beleg. Die Gewichte und die Formel sind unverändert.'
          : 'All eight networks reviewed again, every single value with evidence. Weights and formula are unchanged.'}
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
      <table className="w-full max-w-md text-sm">
        <caption className="pb-2 text-left text-white/70">
          {de ? 'Dreier-DeFi-Score vor und nach der neuen Prüfung' : 'Dreier DeFi Score before and after the new review'}
        </caption>
        <thead>
          <tr className="border-b border-white/20 text-left">
            <th className="py-2 pr-4">{de ? 'Projekt' : 'Project'}</th>
            <th className="py-2 pr-4 text-right">0.2</th>
            <th className="py-2 text-right">0.3</th>
          </tr>
        </thead>
        <tbody>
          {ranked.map((p) => (
            <tr key={p.id} className="border-b border-white/10">
              <td className="py-2 pr-4">
                <Link href={localePath(lang, `/projects/${p.id}`)} className="hover:text-blue-300">{p.name}</Link>
              </td>
              <td className="py-2 pr-4 text-right font-mono text-white/70">{SCORES_V2[p.id] === undefined ? '–' : fmt1(lang, SCORES_V2[p.id])}</td>
              <td className="py-2 text-right font-mono">{fmt1(lang, p.scores.totalScore)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
