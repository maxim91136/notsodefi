import type { Lang } from '@/lib/i18n';

/** Rules since model 1.2 in plain words, as they stand in model 1.3: head, rule, reason. */
const RULES: { head: [string, string]; rule: [string, string]; why: [string, string] }[] = [
  {
    head: ['Three states.', 'Drei Zustände.'],
    rule: ['A criterion has a value, does not apply (only with a source), or is unknown.', 'Ein Kriterium hat einen Wert, trifft nicht zu (nur mit Quelle) oder ist unbekannt.'],
    why: ['“N/A” used to mix two different things: a lever that does not exist and a gap in the data.', '„k. A.“ vermischte bisher zwei verschiedene Dinge: einen Hebel, den es nicht gibt, und eine Datenlücke.'],
  },
  {
    head: ['Unknown is not counted.', 'Unbekanntes zählt nicht.'],
    rule: ['What is unknown brings no points and costs none. It is shown, and every network says how many of the criteria that apply are known. If only bounds are documented, all of them go into the range and the single score is the average of their points. A lower bound without a documented upper bound is unknown.', 'Was unbekannt ist, bringt keine Punkte und kostet keine. Es steht sichtbar da, und bei jedem Netz steht, wie viele der zutreffenden Kriterien bekannt sind. Sind nur Grenzen belegt, gehen alle in die Spanne ein, und die einzelne Note ist das Mittel ihrer Noten. Eine Untergrenze ohne belegte Obergrenze gilt als unbekannt.'],
    why: ['A gap in the data says nothing about the network, in either direction.', 'Eine Datenlücke sagt nichts über das Netz aus, in keine Richtung.'],
  },
  {
    head: ['A1 and A2 read together.', 'A1 und A2 lesen gemeinsam.'],
    rule: ['Where the sources allow two readings of the shares, each run draws one of them for both criteria.', 'Lassen die Quellen zwei Lesarten der Anteile zu, wird je Durchlauf eine gezogen, und sie gilt für beide Kriterien.'],
    why: ['Both rest on the same distribution, so mixed readings would describe a network that does not exist.', 'Beide beruhen auf derselben Verteilung. Gemischte Lesarten beschrieben ein Netz, das es nicht gibt.'],
  },
  {
    head: ['Parties (A1, A2).', 'Beteiligte (A1, A2).'],
    rule: ['A pool without an operator is not a party.', 'Ein Pool ohne Betreiber ist kein Beteiligter.'],
    why: ['Nobody decides there for the others.', 'Dort entscheidet niemand für die anderen.'],
  },
  {
    head: ['Shared block templates (A1).', 'Gemeinsame Blockvorlagen (A1).'],
    rule: ['Pools that demonstrably use the block templates of another pool count as one party in a second reading.', 'Pools, die nachweislich die Blockvorlagen eines anderen Pools verwenden, zählen in einer zweiten Lesart als ein Beteiligter.'],
    why: ['Whoever writes the template decides what goes into the block.', 'Wer die Vorlage schreibt, bestimmt, was in den Block kommt.'],
  },
  {
    head: ['Nodes (A4, A5).', 'Nodes (A4, A5).'],
    rule: ['Nodes that the cited measurement itself marks as surveillance or fake do not count. All other nodes count; in A5 the largest single hosting company counts at most as much as all others together. The newest measurement counts; a second one from the last two years goes into the range.', 'Nodes, die die zitierte Messung selbst als Überwachungs- oder Scheinknoten ausweist, zählen nicht. Alle anderen zählen; in A5 zählt die größte einzelne Hosting-Firma höchstens so viel wie alle übrigen zusammen. Es gilt die jüngste Messung, eine zweite aus den letzten zwei Jahren geht in die Spanne ein.'],
    why: ['Such nodes do not make a network more independent.', 'Solche Nodes machen ein Netz nicht unabhängiger.'],
  },
  {
    head: ['Three levers (B1).', 'Drei Hebel (B1).'],
    rule: ['Start at 9. Minus 2 for each lever in the hand of the strongest single organisation or closed group: it pays the people who merge code, it leads the roadmap or the decision process, it holds the treasury. Minus 1 if a lever is held or documented only in part.', 'Start bei 9. Minus 2 je Hebel in der Hand der stärksten einzelnen Organisation oder geschlossenen Gruppe: Sie bezahlt die Leute, die Code übernehmen, sie führt Fahrplan oder Entscheidungsweg, sie hält die Kasse. Minus 1, wenn ein Hebel nur teilweise in einer Hand liegt oder nur teilweise belegt ist.'],
    why: ['A count can be checked by others, an overall impression cannot.', 'Eine Zählung können andere nachprüfen, einen Gesamteindruck nicht.'],
  },
  {
    head: ['People who merge (B2).', 'Personen, die Code übernehmen (B2).'],
    rule: ['The people who took code into the main branch of the most used program within twelve months, once by heads and once by effective number (1 divided by the sum of the squared shares). 1 person gives 2, 3 give 4, 7 give 6, 10 or more give 8, with straight lines in between.', 'Die Personen, die in zwölf Monaten Code in den Hauptzweig des meistbenutzten Programms übernommen haben, einmal nach Köpfen und einmal nach wirksamer Zahl (1 geteilt durch die Summe der quadrierten Anteile). 1 Person ergibt 2, 3 ergeben 4, 7 ergeben 6, ab 10 sind es 8, dazwischen gerade Linien.'],
    why: ['Heads alone would hide that one person does nearly everything; fixed steps would let one person more or less decide a whole step.', 'Köpfe allein verdecken, dass eine Person fast alles macht. Bei festen Stufen entschiede eine Person mehr oder weniger über eine ganze Stufe.'],
  },
  {
    head: ['Name and website (B3).', 'Name und Hauptseite (B3).'],
    rule: ['Start at 9. Minus 2 if an organisation has registered the trademark and claims it for the network, minus 1 if one organisation, closed group or unknown operator runs the main website.', 'Start bei 9. Minus 2, wenn eine Organisation die Marke eingetragen hat und für das Netz beansprucht, minus 1, wenn eine Organisation, eine geschlossene Gruppe oder ein unbekannter Betreiber die Hauptseite betreibt.'],
    why: ['Both can be looked up, and neither is counted again in B1.', 'Beides lässt sich nachschlagen, und nichts davon zählt in B1 noch einmal.'],
  },
  {
    head: ['Forced upgrades (B6).', 'Erzwungene Umstiege (B6).'],
    rule: ['Soft forks count for no network. A split in dispute counts for the side that changed its rules.', 'Soft Forks zählen bei keinem Netz. Eine Spaltung im Streit zählt für die Seite, die ihre Regeln geändert hat.'],
    why: ['After a soft fork old programs keep running; whoever keeps the old rules forces nobody to move.', 'Nach einem Soft Fork laufen alte Programme weiter. Wer die alten Regeln behält, zwingt niemanden zum Umstieg.'],
  },
  {
    head: ['Launch (C1).', 'Start (C1).'],
    rule: ['Coins created, allocated or sold to insiders before the public launch. Announcements do not count. Coins the founders demonstrably mined themselves at the start go into the range as a head start.', 'Coins, die vor dem öffentlichen Start erzeugt, zugeteilt oder an Insider verkauft wurden. Ankündigungen zählen nicht. Was die Gründer am Anfang nachweislich selbst geschürft haben, geht als Vorsprung in die Spanne ein.'],
    why: ['What was done counts, not what was said.', 'Es zählt, was getan wurde, nicht, was gesagt wurde.'],
  },
  {
    head: ['Insiders (C2).', 'Insider (C2).'],
    rule: ['What demonstrably went to founders, founding company, team, investors or foundation, by allocation or by their own mining, as a share of today’s supply.', 'Was nachweislich an Gründer, Gründungsfirma, Team, Investoren oder Stiftung ging, durch Zuteilung oder eigenes Schürfen, als Anteil am heutigen Angebot.'],
    why: ['What they still hold today is not known for any of the eight and is not estimated.', 'Was sie heute noch halten, ist bei keinem der acht bekannt und wird nicht geschätzt.'],
  },
];

export function Rules12({ lang }: { lang: Lang }) {
  const i = lang === 'de' ? 1 : 0;
  return (
    <ol className="list-decimal space-y-3 pl-6">
      {RULES.map((r) => (
        <li key={r.head[0]}>
          <strong className="text-white">{r.head[i]}</strong> {r.rule[i]} <span className="text-white/60">{r.why[i]}</span>
        </li>
      ))}
    </ol>
  );
}
