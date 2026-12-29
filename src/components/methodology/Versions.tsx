/** Overview of all versions of the model: what changed, when and why, with the results side by side. */
import Link from 'next/link';
import { nachHeute } from '@/lib/data/modell20';
import { ARCHIVE, slugOf } from '@/lib/archive';
import { fmt1, localePath, type Lang } from '@/lib/i18n';
import { fmtRange } from '@/lib/range-format';
import { link } from './shared';
import { CHANGES_12, CHANGES_13, CHANGES_20 } from './changes';

export function Versions({ lang }: { lang: Lang }) {
  const de = lang === 'de';
  const t = (en: string, d: string) => (de ? d : en);
  const href = (p: string) => localePath(lang, p);
  const of = (v: string) => ARCHIVE.find((a) => a.version === v)!;
  const result = (v: string, id: string) => {
    const p = of(v).projects.find((x) => x.id === id)!;
    return p.range ? fmtRange(lang, p.range) : fmt1(lang, p.total!);
  };
  const entries: { v: string; date: string; what: string[]; why: string; slug?: string }[] = [
    {
      v: '2.0', date: t('29 December 2026', '29. Dezember 2026'),
      what: CHANGES_20.map((c) => `${c[lang][0]} ${c[lang][1]}`),
      why: t('One total score mixed the state today with the start and the history. The ranges of 1.3 and 2.0 cannot be compared directly.', 'Eine Gesamtnote vermischte den heutigen Stand mit Start und Geschichte. Die Spannen aus 1.3 und 2.0 sind nicht direkt vergleichbar.'),
    },
    {
      v: '1.3', date: t('28 December 2026', '28. Dezember 2026'), slug: slugOf('1.3'),
      what: CHANGES_13.map((c) => `${c[lang][0]} ${c[lang][1]}`),
      why: t('A test of 1.2 with counterexamples found two rules that could reward the wrong thing and one that added up what does not belong together.', 'Eine Prüfung von 1.2 mit Gegenbeispielen fand zwei Regeln, die das Falsche belohnen konnten, und eine, die zusammenzählte, was nicht zusammengehört.'),
    },
    {
      v: '1.2', date: t('27 December 2026', '27. Dezember 2026'), slug: slugOf('1.2'),
      what: CHANGES_12.map((c) => `${c[lang][0]} ${c[lang][1]}`),
      why: t('Counting rules instead of overall impressions, and gaps shown as gaps.', 'Zählregeln statt Gesamteindrücke, und Lücken werden als Lücken gezeigt.'),
    },
    {
      v: '1.1', date: t('27 December 2026', '27. Dezember 2026'), slug: slugOf('1.1'),
      what: [
        t('Unknown providers (A1, A2): a second reading on the whole goes into the range.', 'Unbekannte Anbieter (A1, A2): Eine zweite Lesart am Ganzen geht in die Spanne ein.'),
        t('At proof of stake, “more than one third” (A1) goes into the range too.', 'Bei Proof of Stake geht zusätzlich „mehr als ein Drittel“ (A1) in die Spanne ein.'),
        t('B6 counts rule changes by vote like hard forks. This changes no value for any of the eight networks.', 'B6 zählt Regeländerungen per Abstimmung wie Hard Forks. Bei den acht Netzen ändert sich dadurch kein Wert.'),
        t('One input changed: Ethereum A3 is 4 instead of 3, because Besu reaches 10%.', 'Ein Eingangswert hat sich geändert: Ethereum A3 ist 4 statt 3, weil Besu die 10 % erreicht.'),
        t('Formula, weights and tables are unchanged. New page “Who has the keys?”, without a score.', 'Formel, Gewichte und Tabellen sind unverändert. Neue Seite „Wer hat die Schlüssel?“, ohne Note.'),
      ],
      why: t('Two counting questions are open and neither answer is proven, so both belong in the range. 1.1 does not tell the networks apart any better than 1.0.', 'Zwei Zählfragen sind offen und keine Antwort ist belegt, deshalb gehören beide in die Spanne. 1.1 trennt die Netze nicht besser als 1.0.'),
    },
    {
      v: '1.0', date: t('frozen on 26 December 2026', 'eingefroren am 26. Dezember 2026'), slug: slugOf('1.0'),
      what: [
        t('A range per network instead of one number and a place.', 'Eine Spanne je Netz statt einer Zahl und eines Platzes.'),
        t('B5 and B6 ask new questions and are calculated from dated events (before: “Admin Halt Capability” and “Protocol Immutability”). This moved values a lot, for Bitcoin B5 from 10 to 3 and B6 from 0 to 10.', 'B5 und B6 fragen neu und werden aus datierten Ereignissen gerechnet (vorher: „Admin Halt Capability“ und „Protocol Immutability“). Das änderte Werte stark, bei Bitcoin B5 von 10 auf 3 und B6 von 0 auf 10.'),
        t('The launch of a network is not a rule change.', 'Der Start eines Netzes ist keine Regeländerung.'),
        t('Before the freeze on 26 December, the DAO fork no longer counted as an intervention in B6 (it stays among the hard forks): Ethereum moved from 5.0–6.0 to 5.1–6.0.', 'Vor dem Einfrieren am 26. Dezember zählte der DAO-Fork in B6 nicht mehr als Eingriff (er bleibt bei den Hard Forks): Ethereum ging von 5,0–6,0 auf 5,1–6,0.'),
      ],
      why: t('Weights, tables and several judgements could reasonably be set differently. One decimal number hides that.', 'Gewichte, Stufen und mehrere Einschätzungen ließen sich vertretbar auch anders setzen. Eine Kommazahl verdeckt das.'),
    },
    {
      v: '0.3', date: t('23 December 2026', '23. Dezember 2026'), slug: slugOf('0.3'),
      what: [
        t('All eight networks reviewed again, every value with evidence.', 'Alle acht Netze neu geprüft, jeder Wert mit Beleg.'),
        t('Arithmetic mistakes in the tables of B1 to B3 and B6 corrected.', 'Rechenfehler in den Stufen von B1 bis B3 und B6 behoben.'),
        t('New rules: shares on the attributed part where more than 10% are unknown; clients count from 10%; a hosting company with more than half of all nodes is left out; B4 only counts keys with power over the protocol; C3 is N/A without token votes; A5 daily for more networks, A1 and A2 for Litecoin.', 'Neue Regeln: Anteile am zugeordneten Teil, wenn mehr als 10 % unbekannt sind; Clients zählen ab 10 %; eine Hosting-Firma mit mehr als der Hälfte aller Nodes bleibt außen vor; B4 zählt nur Schlüssel mit Macht über das Protokoll; C3 ist ohne Token-Abstimmung „k. A.“; A5 täglich für mehr Netze, A1 und A2 für Litecoin.'),
      ],
      why: t('Values without evidence, mistakes in the tables and unclear counting made some scores wrong or hard to follow.', 'Werte ohne Beleg, Fehler in den Tabellen und unklare Zählweisen machten manche Scores falsch oder schwer nachvollziehbar.'),
    },
    {
      v: '0.2', date: t('10 December 2026', '10. Dezember 2026'), slug: slugOf('0.2'),
      what: [t('A1 and A2 of Bitcoin come from the daily measurements.', 'A1 und A2 bei Bitcoin kommen aus den täglichen Messungen.')],
      why: t('A share entered by hand is out of date within weeks.', 'Ein von Hand eingetragener Anteil ist nach Wochen veraltet.'),
    },
    {
      v: '0.1', date: t('before 10 December 2026', 'vor dem 10. Dezember 2026'),
      what: [t('All 14 criteria rated by hand from public sources. The wording of this version is not kept here.', 'Alle 14 Kriterien von Hand aus öffentlichen Quellen bewertet. Der Wortlaut dieser Version liegt hier nicht vor.')],
      why: t('First version.', 'Erste Fassung.'),
    },
  ];
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-white/80">
      <p className="mb-2 text-sm"><Link className={link} href={href('/methodology')}>← {t('Methodology', 'Methodik')}</Link></p>
      <h1 className="mb-4 text-4xl font-bold text-white">{t('Versions of the model', 'Versionen des Modells')}</h1>
      <p className="mb-8">{t('What changed, when and why. Versions 0.2, 0.3, 1.0, 1.1, 1.2 and 1.3 each have their own page with the wording, tables, values and results of the time.', 'Was sich wann und warum geändert hat. Die Versionen 0.2, 0.3, 1.0, 1.1, 1.2 und 1.3 haben eine eigene Seite mit Wortlaut, Tabellen, Werten und Ergebnissen von damals.')}</p>

      <h2 className="mb-3 text-2xl text-white">{t('Total scores of earlier versions', 'Gesamtnoten früherer Versionen')}</h2>
      <div className="mb-3 overflow-x-auto" tabIndex={0} role="region" aria-label={t('Results of all versions', 'Ergebnisse aller Versionen')}>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/20">
              <th className="py-2 pr-3 text-left">{t('Network', 'Netz')}</th>
              {['1.3', '1.2', '1.1', '1.0', '0.3', '0.2'].map((v) => <th key={v} className="py-2 pr-3 text-right">{v}</th>)}
            </tr>
          </thead>
          <tbody>
            {nachHeute().map((p) => (
              <tr key={p.id} className="border-b border-white/10">
                <td className="py-2 pr-3">{p.name}</td>
                {['1.3', '1.2', '1.1', '1.0', '0.3', '0.2'].map((v) => <td key={v} className="whitespace-nowrap py-2 pr-3 text-right font-mono text-white/60">{result(v, p.id)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mb-10 text-sm text-white/60">{t('0.2 and 0.3 gave one number, 1.0 and later a range. The 1.0 values can also be recalculated from ', '0.2 und 0.3 gaben eine Zahl aus, ab 1.0 eine Spanne. Die Werte von 1.0 lassen sich auch nachrechnen aus ')}<a className={link} href="/scores-1.0.json">scores-1.0.json</a>, {t('those of 1.1 from ', 'die von 1.1 aus ')}<a className={link} href="/scores-1.1.json">scores-1.1.json</a>, {t('those of 1.2 from ', 'die von 1.2 aus ')}<a className={link} href="/scores-1.2.json">scores-1.2.json</a>, {t('those of 1.3 from ', 'die von 1.3 aus ')}<a className={link} href="/scores-1.3.json">scores-1.3.json</a>. {t('2.0 has no total score, its figures are on the methodology page.', '2.0 hat keine Gesamtnote, seine Angaben stehen auf der Methodikseite.')}</p>

      {entries.map((e) => (
        <section key={e.v} className="border-t border-white/15 py-6">
          <h2 className="text-2xl text-white">{e.v} <span className="text-base text-white/60">{e.date}</span></h2>
          <ul className="mt-3 list-disc space-y-1 pl-6">{e.what.map((w) => <li key={w}>{w}</li>)}</ul>
          <p className="mt-3"><strong>{t('Why: ', 'Warum: ')}</strong>{e.why}</p>
          {e.slug && <p className="mt-2"><Link className={link} href={href(`/methodology/${e.slug}`)}>{t(`Read model ${e.v} in full`, `Modell ${e.v} vollständig lesen`)}</Link></p>}
        </section>
      ))}
    </div>
  );
}
