// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/**
 * The explanation of every criterion of model 1.1: what is asked, how it is counted, why, and what stays open.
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
      asks: 'How many independent parties does it take to have more than half of the block production?',
      counted: [
        'At proof of work the parties are mining pools: the fewest pools that together found more than half of the blocks. At proof of stake they are staking providers: the fewest that together hold more than half of the stake.',
        'Part of the blocks or the stake belongs to no known provider. Bitcoin and Litecoin are counted on all blocks. For Monero, Dogecoin, Bitcoin Cash, Kaspa and Ethereum, the value shown counts only blocks or stake with a known provider; a second count over everything goes into the range. Ethereum Classic has one reading, as only 0.4% of its blocks are unknown.',
        'At proof of stake, more than one third is already enough to stop blocks from becoming final. That count goes into the range too (today this concerns Ethereum only).',
      ],
      why: 'Whoever holds more than half can decide which blocks count. The fewer parties that takes, the easier they can agree or be put under pressure.',
      open: 'A pool is not its miners: they can switch at any time. All eight networks fall into the lowest band, so A1 barely tells them apart. Several figures come from third-party pages or small samples; the project page says so.',
    },
    A2: {
      asks: 'How much do the five largest pools or staking providers hold together?',
      counted: [
        'The share of the five largest in the blocks of a period, at proof of stake in the stake.',
        'Unknown providers are handled as in A1: a second count over everything goes into the range.',
      ],
      why: 'A1 only asks for the smallest majority. A2 shows how much is left for everyone else. Both read the same shares but ask two different questions, and both count.',
      open: 'The measuring periods differ: daily over seven days for Bitcoin and Litecoin, single counts with their own date elsewhere. For Monero, one of the five largest is P2Pool, a pool without an operator.',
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
        'Percent of the reachable nodes with an IP address that sit in data centres. Nodes behind Tor hide their location and are left out.',
        'If more than half of all nodes sit with one single company, they count as one party and are left out here and in A5.',
        'Without a reliable measurement the criterion is N/A.',
      ],
      why: 'Nodes at few hosting companies can be switched off by their terms of use or by an order to the company.',
      open: 'The name of the criterion also says “geography”, but countries are not counted here; for Bitcoin the Networks section shows them. Studies differ in method and date. Kaspa and Ethereum Classic have no reliable figure. The studies behind Bitcoin, Litecoin, Dogecoin and Bitcoin Cash date from 2025.',
    },
    A5: {
      asks: 'How many full nodes check the chain themselves?',
      counted: [
        'Publicly reachable full nodes. Bitcoin, Litecoin, Dogecoin and Bitcoin Cash are measured daily.',
        'Nodes set aside under A4 are not counted here either.',
      ],
      why: 'Every full node checks the rules on its own. The more there are, the harder it is to push a change through or to filter payments unnoticed.',
      open: 'Nodes that accept no incoming connections are not seen, so the real number is higher. Sources count differently, and some figures are old (Kaspa: January 2025) or approximate (Ethereum Classic: no dated count was found).',
    },
    B1: {
      asks: 'Does one company or foundation in practice decide the roadmap, who gets hired and what is said in public for the network?',
      counted: [
        'A judgement from 0 to 10 with reason and sources. 10 means no company and no foundation owns or steers the project; the lower the value, the more one body decides.',
        'There is no fixed counting formula for this value.',
      ],
      why: 'Whoever pays the developers and sets the plan can change the direction, without holding a single key.',
      open: 'This is the judgement of one person; no second rater has checked it. Without a counting rule two raters can reach different values.',
    },
    B2: {
      asks: 'Who can add changes to the software that most nodes run, and how many share that right?',
      counted: [
        'A judgement from 0 to 10, based on who has the right to merge and how many programs and teams there are.',
        'There is no fixed number of people for each value.',
      ],
      why: 'Code that few can change is a short path to changing the network, even though node operators still have to install it.',
      open: 'The evidence is uneven: for Bitcoin the people who may merge changes (maintainers) are counted, for Dogecoin a statement from 2022 is used, for Kaspa it is an assessment and not measured.',
    },
    B3: {
      asks: 'Who owns the name, the main website and the official apps, and are there alternatives?',
      counted: ['A judgement from 0 to 10. A brand held by one foundation or company lowers it; many independent wallets and websites raise it.'],
      why: 'Whoever owns the name and the main website can decide what counts as “the” network and what users see.',
      open: 'Trademark ownership differs by country and was not checked everywhere.',
    },
    B4: {
      asks: 'Is there a treasury or an upgrade key with power over the protocol, and how many independent people hold it?',
      counted: [
        'The number of independent people who sign to move the protocol’s money or change its rules. Donation and community funds without that power do not count.',
        'If there is no such key, the criterion is N/A.',
      ],
      why: 'A key that can change contracts or move a treasury is direct control, whatever the number of nodes.',
      open: 'None of the eight networks has such a key today, so B4 currently changes no score. It matters for protocols checked with the calculator.',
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
      ],
      why: 'Every forced change needs somebody who plans it and a majority that follows. Where this happens often, a small group sets the pace.',
      open: 'Changes that old programs can ignore (soft forks) are not counted. Widely agreed changes count like disputed ones. Years are counted up to 26 December 2026.',
    },
    C1: {
      asks: 'What share of the coins was created, allocated or sold before the public start?',
      counted: [
        'Percent of the supply at the start that went to team, investors or foundation. Coins from a public sale open to everyone do not count (Ethereum 2014). A network that copied an existing ledger counts 0 if nothing was added for a team.',
        'One exception rests on a judgement: for Kaspa, a head start in mining was announced before the launch. It counts like a pre-allocation (30%). The second reading of 3% goes into the range.',
      ],
      why: 'Coins handed out before anyone could take part give a head start in money and influence.',
      open: 'The Kaspa value rests on an announcement, not on a measured share, and is disputed for that reason.',
    },
    C2: {
      asks: 'How much of the supply is with insiders (team, investors, foundation)?',
      counted: [
        'Percent of today’s supply, based on what insiders are documented to have received. Where this is uncertain, further readings go into the range (Ethereum, Kaspa).',
        'Coins mined or bought under the same rules as everyone else do not count.',
        'One exception: Kaspa is set at 25%. That is a judgement which includes an assumed advantage of early miners with investor money; documented are at most 3%.',
      ],
      why: 'Large holdings in few insider hands mean influence on price, funding and votes.',
      open: 'What insiders hold today is not measured for any of the eight networks. These values are judgements.',
    },
    C3: {
      asks: 'If coin holders vote: what share of the votes do insiders have?',
      counted: [
        'Percent of the voting power with team, investors and foundation. 100 if one party decides alone.',
        'N/A if there is no vote and nobody can change the rules alone, because every operator has to adopt a change.',
      ],
      why: 'A vote is worth little if insiders have the majority.',
      open: 'None of the eight networks votes by token, so C3 changes no score here.',
    },
  },
  de: {
    A1: {
      asks: 'Wie viele unabhängige Beteiligte braucht es für mehr als die Hälfte der Blockproduktion?',
      counted: [
        'Bei Proof of Work sind die Beteiligten Mining-Pools: die kleinste Zahl von Pools, die zusammen mehr als die Hälfte der Blöcke fanden. Bei Proof of Stake sind es Staking-Anbieter: die kleinste Zahl, die zusammen mehr als die Hälfte des Stakes hält.',
        'Ein Teil der Blöcke oder des Stakes gehört zu keinem bekannten Anbieter. Bitcoin und Litecoin werden an allen Blöcken gezählt. Bei Monero, Dogecoin, Bitcoin Cash, Kaspa und Ethereum zählt der angezeigte Wert nur Blöcke oder Stake mit bekanntem Anbieter; eine zweite Zählung über alles geht in die Spanne ein. Ethereum Classic hat eine Lesart, dort sind nur 0,4 % der Blöcke unbekannt.',
        'Bei Proof of Stake reicht schon mehr als ein Drittel, damit Blöcke nicht mehr endgültig bestätigt werden. Auch diese Zählung geht in die Spanne ein (heute betrifft das nur Ethereum).',
      ],
      why: 'Wer mehr als die Hälfte hält, kann bestimmen, welche Blöcke gelten. Je weniger Beteiligte dafür nötig sind, desto leichter können sie sich absprechen oder unter Druck gesetzt werden.',
      open: 'Ein Pool ist nicht seine Miner: Sie können jederzeit wechseln. Alle acht Netze liegen in der untersten Stufe, A1 unterscheidet sie also kaum. Mehrere Zahlen stammen von fremden Seiten oder aus kleinen Stichproben; das steht auf der Projektseite.',
    },
    A2: {
      asks: 'Wie viel halten die fünf größten Pools oder Staking-Anbieter zusammen?',
      counted: [
        'Der Anteil der fünf größten an den Blöcken eines Zeitraums, bei Proof of Stake am Stake.',
        'Unbekannte Anbieter werden wie bei A1 behandelt: Eine zweite Zählung über alles geht in die Spanne ein.',
      ],
      why: 'A1 fragt nur nach der kleinsten Mehrheit. A2 zeigt, wie viel für alle anderen bleibt. Beide lesen dieselben Anteile, stellen aber zwei verschiedene Fragen, und beide zählen.',
      open: 'Die Messzeiträume sind verschieden: bei Bitcoin und Litecoin täglich über sieben Tage, sonst einzelne Zählungen mit eigenem Stand. Bei Monero ist einer der fünf größten P2Pool, ein Pool ohne Betreiber.',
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
        'Steht mehr als die Hälfte aller Nodes bei einer einzigen Firma, gelten sie als ein Beteiligter und bleiben hier und in A5 außen vor.',
        'Ohne verlässliche Messung steht „k. A.“.',
      ],
      why: 'Nodes bei wenigen Hosting-Firmen lassen sich über deren Nutzungsbedingungen oder eine Anordnung an die Firma abschalten.',
      open: 'Der Name des Kriteriums nennt auch „Standorte“, Länder werden hier aber nicht gezählt; für Bitcoin stehen sie im Bereich „Netze“. Die Studien messen verschieden und zu verschiedenen Zeiten. Für Kaspa und Ethereum Classic gibt es keine verlässliche Zahl. Die Studien zu Bitcoin, Litecoin, Dogecoin und Bitcoin Cash stammen von 2025.',
    },
    A5: {
      asks: 'Wie viele Full Nodes prüfen die Kette selbst?',
      counted: [
        'Öffentlich erreichbare Full Nodes. Bitcoin, Litecoin, Dogecoin und Bitcoin Cash werden täglich gemessen.',
        'Die bei A4 ausgenommenen Nodes zählen auch hier nicht.',
      ],
      why: 'Jeder Full Node prüft die Regeln selbst. Je mehr es sind, desto schwerer lässt sich eine Änderung durchdrücken oder eine Zahlung unbemerkt ausfiltern.',
      open: 'Nodes ohne eingehende Verbindungen sieht man nicht, die wahre Zahl liegt also höher. Die Quellen zählen verschieden, manche Zahlen sind alt (Kaspa: Januar 2025) oder nur ungefähr (Ethereum Classic: keine Zählung mit Datum gefunden).',
    },
    B1: {
      asks: 'Bestimmt in der Praxis eine Firma oder Stiftung den Fahrplan, die Einstellung von Personal und das öffentliche Auftreten des Netzes?',
      counted: [
        'Eine Einschätzung von 0 bis 10 mit Begründung und Quelle. 10 heißt: Keine Firma und keine Stiftung besitzt oder steuert das Projekt. Je niedriger der Wert, desto mehr entscheidet eine einzelne Stelle.',
        'Eine feste Rechenvorschrift gibt es für diesen Wert nicht.',
      ],
      why: 'Wer die Entwickler bezahlt und den Plan vorgibt, kann die Richtung ändern, auch ohne einen einzigen Schlüssel.',
      open: 'Das ist die Einschätzung einer Person, ein zweiter Bewerter hat sie nicht geprüft. Ohne Zählregel können zwei Bewerter zu verschiedenen Werten kommen.',
    },
    B2: {
      asks: 'Wer darf Änderungen in die Software einbauen, die die meisten Nodes benutzen, und auf wie viele verteilt sich dieses Recht?',
      counted: [
        'Eine Einschätzung von 0 bis 10 danach, wer das Recht zum Übernehmen hat und wie viele Programme und Teams es gibt.',
        'Eine feste Personenzahl je Wert gibt es nicht.',
      ],
      why: 'Code, den nur wenige ändern können, ist ein kurzer Weg, das Netz zu ändern, auch wenn die Node-Betreiber ihn noch installieren müssen.',
      open: 'Die Belege sind ungleich: Bei Bitcoin sind die Personen gezählt, die Änderungen einbauen dürfen (Maintainer), bei Dogecoin dient eine Aussage von 2022, bei Kaspa ist es eine Einschätzung und keine Messung.',
    },
    B3: {
      asks: 'Wem gehören Name, wichtigste Webseite und offizielle Apps, und gibt es Alternativen?',
      counted: ['Eine Einschätzung von 0 bis 10. Eine Marke bei einer Stiftung oder Firma senkt den Wert, viele unabhängige Wallets und Webseiten heben ihn.'],
      why: 'Wer Name und wichtigste Webseite besitzt, kann mitbestimmen, was als „das“ Netz gilt und was Nutzer sehen.',
      open: 'Markenrechte sind von Land zu Land verschieden und wurden nicht überall geprüft.',
    },
    B4: {
      asks: 'Gibt es eine Kasse oder einen Upgrade-Schlüssel mit Macht über das Protokoll, und wie viele unabhängige Personen halten ihn?',
      counted: [
        'Die Zahl der unabhängigen Personen, die unterschreiben, um Geld des Protokolls zu bewegen oder seine Regeln zu ändern. Spenden- und Community-Kassen ohne diese Macht zählen nicht.',
        'Gibt es keinen solchen Schlüssel, steht „k. A.“.',
      ],
      why: 'Ein Schlüssel, der Verträge ändern oder eine Kasse bewegen kann, ist direkte Kontrolle, egal wie viele Nodes es gibt.',
      open: 'Keines der acht Netze hat heute einen solchen Schlüssel, B4 ändert deshalb derzeit keine Note. Wichtig wird es bei Protokollen, die mit dem Rechner geprüft werden.',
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
      ],
      why: 'Jede erzwungene Änderung braucht jemanden, der sie plant, und eine Mehrheit, die folgt. Wo das oft geschieht, gibt eine kleine Gruppe den Takt vor.',
      open: 'Änderungen, die alte Programme ignorieren können (Soft Forks), werden nicht gezählt. Breit beschlossene Änderungen zählen wie umstrittene. Die Jahre zählen bis zum 26. Dezember 2026.',
    },
    C1: {
      asks: 'Welcher Anteil der Coins wurde vor dem öffentlichen Start erzeugt, zugeteilt oder verkauft?',
      counted: [
        'Prozent der Menge beim Start, die an Team, Geldgeber, Stiftung gingen. Coins aus einem öffentlichen Verkauf, an dem alle teilnehmen konnten, zählen nicht (Ethereum 2014). Ein Netz, das ein bestehendes Kontobuch übernahm, zählt 0, wenn nichts für ein Team dazukam.',
        'Eine Ausnahme beruht auf einer Einschätzung: Bei Kaspa war vor dem Start ein Vorsprung beim Mining angekündigt. Er zählt wie eine Vorab-Zuteilung (30 %). Die zweite Lesart von 3 % geht in die Spanne ein.',
      ],
      why: 'Coins, die vergeben werden, bevor alle mitmachen können, sind ein Vorsprung an Geld und Einfluss.',
      open: 'Der Wert für Kaspa beruht auf einer Ankündigung, nicht auf einem gemessenen Anteil, und ist deshalb strittig.',
    },
    C2: {
      asks: 'Wie viel der Menge liegt bei Insidern (Team, Geldgeber, Stiftung)?',
      counted: [
        'Prozent der heutigen Menge, nach dem, was Insider belegt erhalten haben. Wo das unsicher ist, gehen weitere Lesarten in die Spanne ein (Ethereum, Kaspa).',
        'Coins, die nach denselben Regeln wie bei allen geschürft oder gekauft wurden, zählen nicht.',
        'Eine Ausnahme: Kaspa steht bei 25 %. Das ist eine Einschätzung, die einen angenommenen Vorteil früher Miner mit Investorengeld einbezieht; belegt sind höchstens 3 %.',
      ],
      why: 'Große Bestände bei wenigen Insidern bedeuten Einfluss auf Kurs, Finanzierung und Abstimmungen.',
      open: 'Was Insider heute halten, ist bei keinem der acht Netze gemessen. Die Werte sind Einschätzungen.',
    },
    C3: {
      asks: 'Falls Coin-Besitzer abstimmen: Welchen Anteil der Stimmen haben Insider?',
      counted: [
        'Prozent der Stimmen bei Team, Geldgebern und Stiftung. 100, wenn eine Stelle allein entscheidet.',
        '„k. A.“, wenn es keine Abstimmung gibt und niemand die Regeln allein ändern kann, weil jeder Betreiber eine Änderung übernehmen muss.',
      ],
      why: 'Eine Abstimmung ist wenig wert, wenn die Insider die Mehrheit haben.',
      open: 'Keines der acht Netze stimmt nach Token ab, C3 ändert hier deshalb keine Note.',
    },
  },
};
