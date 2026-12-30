// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/**
 * The explanation of every criterion of model 1.2: what is asked, how it is counted, why, and what stays open.
 * Bands, values and examples are not written here; the page takes them from the code and the data.
 */
export interface CriterionText {
  asks: string;
  counted: string[];
  why: string;
  open: string;
}

export const CRITERIA_TEXT: Record<'en' | 'de', Record<string, CriterionText>> = {
  en: {
    A1: {
      asks: 'How many separately counted pool names or providers does it take to have more than half of the block production?',
      counted: [
        'With proof of work the parties are mining pools: the fewest pools that together found more than half of the blocks. With proof of stake they are staking providers: the fewest that together hold more than half of the stake.',
        'A pool without an operator, where the miners share blocks among themselves (P2Pool), is not a party: nobody decides there for the others. It counts as part of the blocks with no known party.',
        'Where part of the blocks or the stake belongs to no known party, the shares can be read on the known part only or on the whole. If both readings are open, both go into the range, each run with the same one for A1 and A2.',
        'At proof of stake, more than one third is already enough to stop blocks from becoming final. That count goes into the range too.',
        'Pools that demonstrably use the block templates of another pool count with it as one party in a second reading.',
      ],
      why: 'Whoever holds more than half can decide which blocks count. The fewer parties that takes, the easier they can agree or be put under pressure.',
      open: 'A pool is not its miners: they can switch at any time. A1 counts pool names; who owns a pool or writes its templates is often not visible. Several figures come from third-party pages or small samples; the project page says so.',
    },
    A2: {
      asks: 'How much do the five largest pools or staking providers hold together?',
      counted: [
        'The share of the five largest in the blocks of a period, at proof of stake in the stake.',
        'Who is a party and how the unknown part is read is the same as in A1. In the range, A1 and A2 are always drawn together.',
      ],
      why: 'A1 only asks for the smallest majority. A2 shows how much is left for everyone else. Both read the same shares but ask two different questions, and both count.',
      open: 'The measuring periods differ: daily over seven days for Bitcoin and Litecoin, single counts with their own date elsewhere.',
    },
    A3: {
      asks: 'How many programs with a code base of their own run the network?',
      counted: [
        'A full-node program counts if it has its own code and at least 10% of the nodes or blocks.',
        'A variant built on the same code is not a second program (Bitcoin Knots builds on Bitcoin Core).',
        'At Ethereum the execution programs are counted.',
      ],
      why: 'If everyone runs one program, one bug or one team reaches the whole network.',
      open: 'The points do not ask whether one program still dominates: Ethereum has four programs from 10%, although the largest has more than half. Seven of the eight networks have exactly one program.',
    },
    A4: {
      asks: 'What share of the reachable nodes runs at hosting companies?',
      counted: [
        'Percent of the reachable nodes with an IP address that sit in data centers. Nodes behind Tor hide their location and are left out.',
        'Nodes that the cited measurement itself marks as surveillance or fake do not count. The newest measurement counts; a second one with another value from the last two years goes into the range.',
        'All other nodes count, also those at one very large hosting company. Leaving them out would raise the points the more a network depends on one company.',
        'Without a reliable measurement the criterion is unknown.',
      ],
      why: 'Nodes at few hosting companies can be switched off by their terms of use or by an order to the company.',
      open: 'The name of the criterion also says “geography”, but countries are not counted here; for Bitcoin the Networks section shows them. Studies differ in method and date.',
    },
    A5: {
      asks: 'How many full nodes check the chain themselves?',
      counted: [
        'Publicly reachable full nodes. Bitcoin, Litecoin, Dogecoin and Bitcoin Cash are measured daily.',
        'Nodes marked as surveillance or fake do not count.',
        'The nodes at the largest single hosting company count at most as many as all other nodes together. Where the largest hosting company is not known, nothing is cut. Today this changes no value of the eight networks.',
      ],
      why: 'Every full node checks the rules on its own. The more there are, the harder it is to push a change through or to filter payments unnoticed.',
      open: 'Nodes that accept no incoming connections are not seen, so the real number is higher. Sources count differently, and some figures are old or approximate; the date is on the project page.',
    },
    B1: {
      asks: 'How many levers over the network does one organisation or closed group hold?',
      counted: [
        'Three levers: it pays the people who merge code into the most used program; it leads the roadmap or the decision process; it holds the treasury of the project.',
        'What counts is the strongest single organisation or closed group. Levers of separate groups are not added up unless a link between them is documented.',
        'Start at 9, because someone is always involved, human or AI: someone pays, plans or keeps the money. Minus 2 for each lever in one hand. Minus 1 if it is held only in part (for example it pays at least a third of these people, or leads the roadmap but not the decision process) or only partly documented. A treasury that several parties hold together with several keys counts only in part.',
        'Counting levers goes no lower than 3. Below 3 only if one organisation can demonstrably change or enforce the rules of the network alone.',
        'Trademark and website count only in B3, who merges code only in B2.',
      ],
      why: 'Whoever pays the developers, sets the plan or holds the money can change the direction, without holding a single key. A count of levers can be checked by others; an overall impression cannot.',
      open: 'What counts as a lever and whether it is documented is still decided by one person. No second rater has checked it.',
    },
    B2: {
      asks: 'How many people merge code into the program that most nodes run?',
      counted: [
        'Counted are the people who merged code into the main branch of the most used program within twelve months, from the public history of the code. Only numbers are used, no names.',
        'Counted twice. By heads: the number of people. By shares: the effective number, 1 divided by the sum of the squared shares. If one person does nearly everything, it is close to 1.',
        'Each number gives a value: 1 person 2, 3 people 4, 7 people 6, 10 or more 8, with straight lines in between. The value shown is the average of both; in the range each run takes one of the two.',
        'Where the public history does not show who merged, a sample is read from the single changes. The entry then says so and how large the sample is.',
        'Further programs count only in A3, who pays the people only in B1.',
      ],
      why: 'Code that few can change is a short path to changing the network, even though node operators still have to install it. Heads alone would hide that one person does nearly everything.',
      open: 'A sample shows at least how many people merge, not all of them. Pressing the merge button is not the same as deciding: review happens before it and is not counted. Who has the right to merge but did not use it in those twelve months is not counted either.',
    },
    B3: {
      asks: 'Who owns the name and the main website of the network?',
      counted: [
        'Start at 9. Minus 2 if an organisation has registered the trademark and claims it for the network. Minus 1 if one organisation, closed group or unknown operator runs the main website. An unidentified operator counts, because it is an observed fact that nobody can be named.',
        'Counting goes no lower than 6. Below 6 only if the name and all essential ways of access belong to one organisation.',
      ],
      why: 'Whoever owns the name and the main website can decide what counts as “the” network and what users see. Both can be looked up.',
      open: 'Trademark ownership differs by country and was not checked everywhere. Wallets and other websites are not counted.',
    },
    B4: {
      asks: 'Is there a treasury or an upgrade key with power over the protocol, and how many independent people hold it?',
      counted: [
        'The number of independent people who sign to move the protocol’s money or change its rules. Donation and community funds without that power do not count.',
        'If a source shows that there is no such key, the criterion does not apply. If nothing was found but no source rules it out, it is unknown. Neither is counted.',
      ],
      why: 'A key that can change contracts or move a treasury is direct control, whatever the number of nodes.',
      open: 'For the eight networks no such key was found, so B4 currently changes no score. It matters for protocols checked with the calculator.',
    },
    B5: {
      asks: 'Have people deliberately frozen or moved balances, reversed valid payments, stopped the running chain or discarded it, and can a single party do so?',
      counted: [
        'The value follows from a list of dated events with sources, kept by hand. The lowest case found counts.',
        '10: no documented intervention.',
        '6: a small circle, but only coins from a bug or an attack, or without documented loss for honest users, or a restart that keeps all balances; or a hard fork everyone had to follow moved balances that were valid under the code.',
        '3: a small circle reversed valid payments or deliberately stopped the whole running chain.',
        '0: one single party can halt or freeze. Then the total is capped at 1.0.',
        'Attacks from outside do not count.',
      ],
      why: 'A past intervention shows that intervening is possible.',
      open: 'Old events weigh the same as new ones; in half of the range runs only the last ten years count. “Not found” rests on English sources only. Some cases are borderline and marked as such.',
    },
    B6: {
      asks: 'How often did everyone have to switch to new rules?',
      counted: [
        'Two numbers, each turned into points and averaged.',
        'First: interventions since launch, that is, a change in how blocks are agreed on or mined, a changed money schedule or a new burn, or a split in a dispute. One incident counts once.',
        'Second: planned rule changes that bind all operators, by hard fork or by vote, per five years.',
        'Points for n changes: below 1 gives 10. From 1 to below 2: 8 − (n − 1). From 2 to below 4: 6 − (n − 2). From 4 on: 3 − (n − 4) / 3, but at least 1.',
        'Frozen or moved balances are not counted as an intervention here; they count in B5. A hard fork still counts in the second number, also when it was an intervention or moved balances. The launch of a network is not a rule change, even if it began as a split.',
        'Soft forks count for no network. A split in dispute counts for the side that changed its rules.',
      ],
      why: 'Every forced change needs somebody who plans it and a majority that follows. Where this happens often, a small group sets the pace.',
      open: 'Soft forks are not counted, although they change rules too. Widely agreed changes count like disputed ones. Years are counted up to 26 December 2026.',
    },
    C1: {
      asks: 'What share of the coins was created, allocated or sold to insiders before the public start?',
      counted: [
        'Percent of the supply at the start that went to team, investors or foundation. Coins from a public sale open to everyone do not count (Ethereum 2014). A network that copied an existing ledger inherits its start (Ethereum Classic from Ethereum); anything added for a team comes on top.',
        'Only what was done counts. Announcements do not count.',
        'What founders or the founding company demonstrably mined themselves at the start goes into the range as a head start. Where how much that was is documented only in bounds (Bitcoin, and Bitcoin Cash, which inherited its balances), half of the runs count it in C1 with the same number as in C2, the other half count 0.',
      ],
      why: 'Coins handed out before anyone could take part give a head start in money and influence. What was done counts, not what was said.',
      open: 'Who mined the first blocks is often not known with certainty. C1 looks back at the start; it does not show what became of those coins.',
    },
    C2: {
      asks: 'How much of today’s supply demonstrably went to insiders?',
      counted: [
        'What went to founders, founding company, team, investors or foundation, by allocation or by their own mining, as a percent of today’s supply.',
        'If only bounds are documented, all of them go into the range with the same chance, and the points shown are the average of the points for each bound. A lower bound without a documented upper bound is unknown.',
        'Coins bought on the market or mined later under the same rules as everyone else do not count.',
      ],
      why: 'Large holdings in few insider hands mean influence on price, funding and votes.',
      open: 'C2 looks back as well: it counts what went to insiders, not what they hold today. What insiders still hold is not known for any of the eight networks and is not estimated. The name “Token Concentration” suggests more than the criterion measures.',
    },
    C3: {
      asks: 'If coin holders vote: what share of the votes do insiders have?',
      counted: [
        'Percent of the voting power with team, investors and foundation. 100 if one party decides alone.',
        'Does not apply if a source shows that there is no vote and nobody can change the rules alone, because every operator has to adopt a change. Without a source it is unknown. Neither is counted.',
      ],
      why: 'A vote is worth little if insiders have the majority.',
      open: 'No vote by token was found for any of the eight networks, so C3 changes no score here.',
    },
  },
  de: {
    A1: {
      asks: 'Wie viele getrennt gezählte Poolnamen oder Anbieter braucht es für mehr als die Hälfte der Blockproduktion?',
      counted: [
        'Bei Proof of Work sind die Beteiligten Mining-Pools: die kleinste Zahl von Pools, die zusammen mehr als die Hälfte der Blöcke fanden. Bei Proof of Stake sind es Staking-Anbieter: die kleinste Zahl, die zusammen mehr als die Hälfte des Stakes hält.',
        'Ein Pool ohne Betreiber, in dem die Miner sich die Blöcke untereinander teilen (P2Pool), ist kein Beteiligter: Dort entscheidet niemand für die anderen. Er zählt zum Teil ohne bekannten Beteiligten.',
        'Gehört ein Teil der Blöcke oder des Stakes zu keinem bekannten Beteiligten, lassen sich die Anteile nur am bekannten Teil oder am Ganzen lesen. Sind beide Lesarten offen, gehen beide in die Spanne ein, je Durchlauf dieselbe für A1 und A2.',
        'Bei Proof of Stake reicht schon mehr als ein Drittel, damit Blöcke nicht mehr endgültig bestätigt werden. Auch diese Zählung geht in die Spanne ein.',
        'Pools, die nachweislich die Blockvorlagen eines anderen Pools verwenden, zählen in einer zweiten Lesart mit ihm als ein Beteiligter.',
      ],
      why: 'Wer mehr als die Hälfte hält, kann bestimmen, welche Blöcke gelten. Je weniger Beteiligte dafür nötig sind, desto leichter können sie sich absprechen oder unter Druck gesetzt werden.',
      open: 'Ein Pool ist nicht seine Miner: Sie können jederzeit wechseln. A1 zählt Poolnamen; wem ein Pool gehört oder wer seine Vorlagen schreibt, ist oft nicht zu sehen. Mehrere Zahlen stammen von fremden Seiten oder aus kleinen Stichproben; das steht auf der Projektseite.',
    },
    A2: {
      asks: 'Wie viel halten die fünf größten Pools oder Staking-Anbieter zusammen?',
      counted: [
        'Der Anteil der fünf größten an den Blöcken eines Zeitraums, bei Proof of Stake am Stake.',
        'Wer ein Beteiligter ist und wie der unbekannte Teil gelesen wird, gilt wie bei A1. In der Spanne werden A1 und A2 immer gemeinsam gezogen.',
      ],
      why: 'A1 fragt nur nach der kleinsten Mehrheit. A2 zeigt, wie viel für alle anderen bleibt. Beide lesen dieselben Anteile, stellen aber zwei verschiedene Fragen, und beide zählen.',
      open: 'Die Messzeiträume sind verschieden: bei Bitcoin und Litecoin täglich über sieben Tage, sonst einzelne Zählungen mit eigenem Stand.',
    },
    A3: {
      asks: 'Wie viele Programme mit eigener Codebasis betreiben das Netz?',
      counted: [
        'Ein Full-Node-Programm zählt, wenn es eigenen Code hat und mindestens 10 % der Nodes oder Blöcke.',
        'Eine Variante auf demselben Code ist kein zweites Programm (Bitcoin Knots baut auf Bitcoin Core auf).',
        'Bei Ethereum werden die Ausführungsprogramme gezählt.',
      ],
      why: 'Wenn alle dasselbe Programm benutzen, trifft ein Fehler oder ein Team das ganze Netz.',
      open: 'Die Punkte fragen nicht, ob ein Programm trotzdem überwiegt: Ethereum hat vier Programme ab 10 %, obwohl das größte mehr als die Hälfte hat. Sieben der acht Netze haben genau ein Programm.',
    },
    A4: {
      asks: 'Welcher Anteil der erreichbaren Nodes läuft bei Hosting-Firmen?',
      counted: [
        'Prozent der erreichbaren Nodes mit IP-Adresse, die in Rechenzentren stehen. Nodes hinter Tor verbergen ihren Standort und fehlen.',
        'Nodes, die die zitierte Messung selbst als Überwachungs- oder Scheinknoten ausweist, zählen nicht. Es gilt die jüngste Messung; eine zweite mit anderem Wert aus den letzten zwei Jahren geht in die Spanne ein.',
        'Alle anderen Nodes zählen, auch die bei einer sehr großen Hosting-Firma. Blieben sie außen vor, gäbe es umso mehr Punkte, je stärker ein Netz an einer Firma hängt.',
        'Ohne verlässliche Messung ist das Kriterium unbekannt.',
      ],
      why: 'Nodes bei wenigen Hosting-Firmen lassen sich über deren Nutzungsbedingungen oder eine Anordnung an die Firma abschalten.',
      open: 'Der Name des Kriteriums nennt auch „Standorte“, Länder werden hier aber nicht gezählt; für Bitcoin stehen sie im Bereich „Netze“. Die Studien messen verschieden und zu verschiedenen Zeiten.',
    },
    A5: {
      asks: 'Wie viele Full Nodes prüfen die Kette selbst?',
      counted: [
        'Öffentlich erreichbare Full Nodes. Bitcoin, Litecoin, Dogecoin und Bitcoin Cash werden täglich gemessen.',
        'Als Überwachungs- oder Scheinknoten ausgewiesene Nodes zählen nicht.',
        'Die Nodes bei der größten einzelnen Hosting-Firma zählen höchstens so viel wie alle übrigen Nodes zusammen. Ist die größte Hosting-Firma nicht bekannt, wird nichts gekürzt. Heute ändert das bei den acht Netzen keinen Wert.',
      ],
      why: 'Jeder Full Node prüft die Regeln selbst. Je mehr es sind, desto schwerer lässt sich eine Änderung durchdrücken oder eine Zahlung unbemerkt ausfiltern.',
      open: 'Nodes ohne eingehende Verbindungen sieht man nicht, die wahre Zahl liegt also höher. Die Quellen zählen verschieden, manche Zahlen sind alt oder nur ungefähr; der Stand steht auf der Projektseite.',
    },
    B1: {
      asks: 'Wie viele Hebel über das Netz hält eine einzelne Organisation oder geschlossene Gruppe?',
      counted: [
        'Drei Hebel: Sie bezahlt die Leute, die im meistbenutzten Programm Code übernehmen; sie führt den Fahrplan oder den Entscheidungsweg; sie hält die Kasse des Projekts.',
        'Es zählt die stärkste einzelne Organisation oder geschlossene Gruppe. Hebel getrennter Gruppen werden nicht zusammengezählt, solange keine Verbindung zwischen ihnen belegt ist.',
        'Start bei 9, weil immer jemand beteiligt ist, ob Mensch oder KI: Jemand bezahlt, plant oder verwaltet das Geld. Minus 2 je Hebel in einer Hand. Minus 1, wenn er nur teilweise in einer Hand liegt (zum Beispiel bezahlt sie mindestens ein Drittel dieser Leute, oder führt den Fahrplan, aber nicht den Entscheidungsweg) oder nur teilweise belegt ist. Eine Kasse, die mehrere gemeinsam mit mehreren Schlüsseln halten, zählt nur zum Teil.',
        'Durch die Hebel allein sinkt der Wert höchstens auf 3. Darunter geht es nur, wenn eine Organisation die Regeln des Netzes nachweislich allein ändern oder durchsetzen kann.',
        'Marke und Webseite zählen nur in B3, wer Code übernimmt nur in B2.',
      ],
      why: 'Wer die Entwickler bezahlt, den Plan vorgibt oder das Geld hält, kann die Richtung ändern, auch ohne einen einzigen Schlüssel. Eine Zählung von Hebeln können andere nachprüfen, einen Gesamteindruck nicht.',
      open: 'Was als Hebel zählt und ob er belegt ist, entscheidet weiterhin eine Person. Ein zweiter Bewerter hat das nicht geprüft.',
    },
    B2: {
      asks: 'Wie viele Personen übernehmen Code in das Programm, das die meisten Nodes benutzen?',
      counted: [
        'Gezählt werden die Personen, die in zwölf Monaten Code in den Hauptzweig des meistbenutzten Programms übernommen haben, aus der öffentlichen Geschichte des Codes. Verwendet werden nur Zahlen, keine Namen.',
        'Zweimal gezählt. Nach Köpfen: die Zahl der Personen. Nach Anteilen: die wirksame Zahl, 1 geteilt durch die Summe der quadrierten Anteile. Macht eine Person fast alles, liegt sie nahe 1.',
        'Jede Zahl ergibt einen Wert: 1 Person 2, 3 Personen 4, 7 Personen 6, ab 10 sind es 8, dazwischen gerade Linien. Angezeigt wird das Mittel aus beiden; in der Spanne nimmt jeder Durchlauf eine der zwei.',
        'Zeigt die öffentliche Geschichte nicht, wer übernommen hat, wird eine Stichprobe aus den einzelnen Änderungen gelesen. Der Eintrag sagt das dann und nennt die Größe der Stichprobe.',
        'Weitere Programme zählen nur in A3, wer die Personen bezahlt nur in B1.',
      ],
      why: 'Code, den nur wenige ändern können, ist ein kurzer Weg, das Netz zu ändern, auch wenn die Node-Betreiber ihn noch installieren müssen. Die reine Kopfzahl verdeckt, wenn eine Person fast alles macht.',
      open: 'Eine Stichprobe zeigt, wie viele mindestens übernehmen, nicht alle. Den Knopf zum Übernehmen zu drücken ist nicht dasselbe wie zu entscheiden: Die Prüfung davor wird nicht gezählt. Wer das Recht hat, es in den zwölf Monaten aber nicht nutzte, zählt auch nicht.',
    },
    B3: {
      asks: 'Wem gehören Name und wichtigste Webseite des Netzes?',
      counted: [
        'Start bei 9. Minus 2, wenn eine Organisation die Marke eingetragen hat und für das Netz beansprucht. Minus 1, wenn eine Organisation, eine geschlossene Gruppe oder ein unbekannter Betreiber die Hauptseite betreibt. Ein nicht erkennbarer Betreiber zählt, weil es eine Beobachtung ist, dass sich niemand benennen lässt.',
        'Durch diese Zählung sinkt der Wert höchstens auf 6. Darunter geht es nur, wenn Name und alle wesentlichen Zugänge einer Organisation gehören.',
      ],
      why: 'Wer Name und wichtigste Webseite besitzt, kann mitbestimmen, was als „das“ Netz gilt und was Nutzer sehen. Beides lässt sich nachschlagen.',
      open: 'Markenrechte sind von Land zu Land verschieden und wurden nicht überall geprüft. Wallets und weitere Webseiten werden nicht gezählt.',
    },
    B4: {
      asks: 'Gibt es eine Kasse oder einen Upgrade-Schlüssel mit Macht über das Protokoll, und wie viele unabhängige Personen halten ihn?',
      counted: [
        'Die Zahl der unabhängigen Personen, die unterschreiben, um Geld des Protokolls zu bewegen oder seine Regeln zu ändern. Spenden- und Community-Kassen ohne diese Macht zählen nicht.',
        'Zeigt eine Quelle, dass es keinen solchen Schlüssel gibt, trifft das Kriterium nicht zu. Wurde nichts gefunden, ohne dass eine Quelle ihn ausschließt, ist es unbekannt. Beides zählt nicht mit.',
      ],
      why: 'Ein Schlüssel, der Verträge ändern oder eine Kasse bewegen kann, ist direkte Kontrolle, egal wie viele Nodes es gibt.',
      open: 'Bei den acht Netzen wurde kein solcher Schlüssel gefunden, B4 ändert deshalb derzeit keine Note. Wichtig wird es bei Protokollen, die mit dem Rechner geprüft werden.',
    },
    B5: {
      asks: 'Wurden Guthaben bewusst eingefroren oder verschoben, gültige Zahlungen rückgängig gemacht, die laufende Kette angehalten oder verworfen, und kann eine einzelne Stelle das?',
      counted: [
        'Der Wert folgt aus einer von Hand gepflegten Liste datierter Ereignisse mit Quelle. Der niedrigste gefundene Fall zählt.',
        '10: kein belegter Eingriff.',
        '6: ein kleiner Kreis, aber nur Coins aus einem Fehler oder Angriff, oder ohne belegten Verlust für ehrliche Nutzer, oder ein Neustart, der alle Guthaben behält; oder ein Hard Fork, dem alle folgen mussten, verschob Guthaben, die nach dem Code gültig waren.',
        '3: Ein kleiner Kreis machte gültige Zahlungen rückgängig oder hielt bewusst die ganze laufende Kette an.',
        '0: Eine einzelne Stelle kann anhalten oder einfrieren. Dann ist die Gesamtnote auf 1,0 begrenzt.',
        'Angriffe von außen zählen nicht.',
      ],
      why: 'Ein früherer Eingriff zeigt, dass ein Eingriff möglich ist.',
      open: 'Alte Ereignisse wiegen so viel wie neue; in der Hälfte der Spannen-Durchläufe zählen nur die letzten zehn Jahre. „Nichts gefunden“ beruht nur auf englischen Quellen. Manche Fälle sind Grenzfälle und so gekennzeichnet.',
    },
    B6: {
      asks: 'Wie oft mussten alle auf neue Regeln umsteigen?',
      counted: [
        'Zwei Zahlen, jede in Punkte umgerechnet und gemittelt.',
        'Erstens: Eingriffe seit dem Start, also ein geändertes Verfahren, sich über Blöcke zu einigen oder sie zu schürfen, ein geänderter Ausgabeplan oder eine neue Verbrennung, oder eine Spaltung im Streit. Ein Vorfall zählt einmal.',
        'Zweitens: geplante Regeländerungen, die alle Betreiber binden, per Hard Fork oder Abstimmung, je fünf Jahre.',
        'Punkte für n Änderungen: unter 1 gibt es 10. Von 1 bis unter 2: 8 − (n − 1). Von 2 bis unter 4: 6 − (n − 2). Ab 4: 3 − (n − 4) / 3, mindestens aber 1.',
        'Eingefrorene oder verschobene Guthaben zählen hier nicht als Eingriff, sie zählen in B5. Ein Hard Fork zählt trotzdem in der zweiten Zahl mit, auch wenn er ein Eingriff war oder Guthaben verschob. Der Start eines Netzes ist keine Regeländerung, auch wenn er als Abspaltung begann.',
        'Soft Forks zählen bei keinem Netz. Eine Spaltung im Streit zählt für die Seite, die ihre Regeln geändert hat.',
      ],
      why: 'Jede erzwungene Änderung braucht jemanden, der sie plant, und eine Mehrheit, die folgt. Wo das oft geschieht, gibt eine kleine Gruppe den Takt vor.',
      open: 'Soft Forks werden nicht gezählt, obwohl auch sie Regeln ändern. Breit beschlossene Änderungen zählen wie umstrittene. Die Jahre zählen bis zum 26. Dezember 2026.',
    },
    C1: {
      asks: 'Welcher Anteil der Coins wurde vor dem öffentlichen Start erzeugt, zugeteilt oder an Insider verkauft?',
      counted: [
        'Prozent der Menge beim Start, die an Team, Geldgeber oder Stiftung gingen. Coins aus einem öffentlichen Verkauf, an dem alle teilnehmen konnten, zählen nicht (Ethereum 2014). Ein Netz, das ein bestehendes Kontobuch übernahm, erbt dessen Start (Ethereum Classic von Ethereum); was für ein Team dazukam, zählt zusätzlich.',
        'Es zählt nur, was getan wurde. Ankündigungen zählen nicht.',
        'Was Gründer oder Gründungsfirma am Anfang nachweislich selbst geschürft haben, geht als Vorsprung in die Spanne ein. Ist nur in Grenzen belegt, wie viel das war (Bitcoin, und Bitcoin Cash, das dessen Guthaben erbte), zählt die Hälfte der Durchläufe es in C1 mit derselben Zahl wie in C2, die andere Hälfte 0.',
      ],
      why: 'Coins, die vergeben werden, bevor alle mitmachen können, sind ein Vorsprung an Geld und Einfluss. Es zählt, was getan wurde, nicht, was gesagt wurde.',
      open: 'Wer die ersten Blöcke geschürft hat, ist oft nicht sicher bekannt. C1 blickt auf den Start zurück; es zeigt nicht, was aus diesen Coins wurde.',
    },
    C2: {
      asks: 'Wie viel der heutigen Menge ging nachweislich an Insider?',
      counted: [
        'Was an Gründer, Gründungsfirma, Team, Geldgeber oder Stiftung ging, durch Zuteilung oder eigenes Schürfen, in Prozent der heutigen Menge.',
        'Sind nur Grenzen belegt, gehen alle mit gleicher Wahrscheinlichkeit in die Spanne ein, und die angezeigten Punkte sind das Mittel der Punkte aller Grenzen. Eine Untergrenze ohne belegte Obergrenze gilt als unbekannt.',
        'Am Markt gekaufte oder später nach denselben Regeln wie bei allen geschürfte Coins zählen nicht.',
      ],
      why: 'Große Bestände bei wenigen Insidern bedeuten Einfluss auf Kurs, Finanzierung und Abstimmungen.',
      open: 'Auch C2 blickt zurück: Es zählt, was an Insider ging, nicht, was sie heute halten. Was Insider noch halten, ist bei keinem der acht Netze bekannt und wird nicht geschätzt. Der Name „Token Concentration“ verspricht mehr, als das Kriterium misst.',
    },
    C3: {
      asks: 'Falls Coin-Besitzer abstimmen: Welchen Anteil der Stimmen haben Insider?',
      counted: [
        'Prozent der Stimmen bei Team, Geldgebern und Stiftung. 100, wenn eine Stelle allein entscheidet.',
        'Trifft nicht zu, wenn eine Quelle zeigt, dass es keine Abstimmung gibt und niemand die Regeln allein ändern kann, weil jeder Betreiber eine Änderung übernehmen muss. Ohne Quelle ist es unbekannt. Beides zählt nicht mit.',
      ],
      why: 'Eine Abstimmung ist wenig wert, wenn die Insider die Mehrheit haben.',
      open: 'Bei keinem der acht Netze wurde eine Abstimmung nach Token gefunden, C3 ändert hier deshalb keine Note.',
    },
  },
};
