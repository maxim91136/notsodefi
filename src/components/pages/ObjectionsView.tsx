/** Objections to the approach and to model 2.0: the answer first, then what stays open. Every objection has its own link. */
import Link from 'next/link';
import { localePath, type Lang } from '@/lib/i18n';
import { CopyLink } from '@/components/ui/CopyLink';
import { RUNS } from '@/lib/framework/range';

/** Pairs of networks whose order in “Today” holds in at least 95% of the runs, under every block attribution. */
export const CLEAR_PAIRS = 14;

/** The ids are addresses that get shared: never rename one. */
interface Objection {
  id: string;
  q: string;
  a: React.ReactNode;
  open: string;
}

const link = 'text-blue-400 hover:text-blue-300 underline underline-offset-4';

export function ObjectionsView({ lang }: { lang: Lang }) {
  const de = lang === 'de';
  const t = (en: string, d: string) => (de ? d : en);
  const href = (p: string) => localePath(lang, p);
  const num = (x: number) => x.toLocaleString(de ? 'de-DE' : 'en-US');
  const ext = (url: string, label: string) => (
    <a className={link} href={url} target="_blank" rel="noopener noreferrer">{label}</a>
  );
  const own = (path: string, label: string) => <Link className={link} href={href(path)}>{label}</Link>;

  const approach: Objection[] = [
    {
      id: 'one-quantity',
      q: t('“Your temperature comparison does not work: decentralization is not just one thing.”', '„Euer Temperatur-Vergleich hinkt: Dezentralisierung ist nicht nur eine Sache.“'),
      a: (
        <>
          <p>{t('There is no total score. Three figures stand side by side, “Today”, “Launch” and “Rule fidelity”, and every criterion stays visible one by one.', 'Eine Gesamtnote gibt es nicht. Drei Angaben stehen nebeneinander, „Heute“, „Start“ und „Regeltreue“, und jedes Kriterium bleibt einzeln sichtbar.')}</p>
          <p>
            {t('Within one figure, a published formula combines the criteria, much as the “feels like” temperature combines air temperature and humidity into one number (', 'Innerhalb einer Angabe verbindet eine veröffentlichte Formel die Kriterien, so wie die gefühlte Temperatur Lufttemperatur und Luftfeuchte zu einer Zahl verbindet (')}
            {ext('https://www.weather.gov/ama/heatindex', t('US National Weather Service', 'US-Wetterdienst'))}
            {t(').', ').')}
          </p>
        </>
      ),
      open: t('Decentralization is not a single quantity. How its parts are combined is a choice, here as with the “feels like” temperature.', 'Dezentralisierung ist keine einzelne Größe. Wie die Teile verbunden werden, ist eine Festlegung, hier wie bei der gefühlten Temperatur.'),
    },
    {
      id: 'measure-only',
      q: t('“Measure all you like, but you have no business grading it.”', '„Messen ja, aber benoten dürft ihr das nicht.“'),
      a: <p>{t('A coefficient is a score too. Even for the Nakamoto coefficient somebody sets the threshold: more than one third or more than half. With the same data, that choice changes the number. A score states its judgement, so it can be checked and corrected.', 'Ein Koeffizient ist auch ein Score. Schon beim Nakamoto-Koeffizienten legt jemand die Schwelle fest: mehr als ein Drittel oder mehr als die Hälfte. Bei gleichen Daten ändert diese Wahl die Zahl. Ein Score nennt seine Wertung, deshalb lässt er sich prüfen und korrigieren.')}</p>,
      open: t('A score can be attacked, because it claims something.', 'Ein Score ist angreifbar, weil er etwas behauptet.'),
    },
    {
      id: 'weights',
      q: t('“The weights are arbitrary. You mix the criteria as you like.”', '„Die Gewichte sind willkürlich. Ihr mischt die Kriterien, wie es euch passt.“'),
      a: (
        <>
          <p>{t(`The result does not hang on one set of weights. “Today” is calculated ${num(RUNS)} times with other weights (chain and power 0.3 to 0.5 each), other scales and shifted judgements. “Rule fidelity” is calculated as often with other scales, B5 and B6 always counting equally. Both are shown as ranges. “Launch” is not drawn.`, `Das Ergebnis hängt nicht an einem einzigen Satz Gewichte. „Heute“ wird ${num(RUNS)}-mal mit anderen Gewichten (Kette und Macht je 0,3 bis 0,5), anderen Stufen und verschobenen Einschätzungen gerechnet. „Regeltreue“ wird ebenso oft mit anderen Stufen gerechnet, B5 und B6 zählen dabei immer gleich viel. Beides wird als Spanne gezeigt. Beim „Start“ wird nichts zufällig verändert.`)}</p>
          <p>
            {t('Anyone who wants to weigh “Today”, “Launch” and “Rule fidelity” against each other can do that in the ', 'Wer „Heute“, „Start“ und „Regeltreue“ gegeneinander gewichten will, stellt das im ')}
            {own('/finder', 'Finder')}
            {t('.', ' selbst ein.')}
          </p>
        </>
      ),
      open: t('The weights are still a choice. Within each group the criteria count equally; that cannot be changed on the site, only in the open code.', 'Die Gewichte bleiben eine Festlegung. Innerhalb jeder Gruppe zählen die Kriterien gleich viel; das lässt sich nicht auf der Seite ändern, nur im offenen Code.'),
    },
    {
      id: 'precision',
      q: t('“Your numbers pretend to be more exact than they are.”', '„Eure Zahlen wirken genauer, als sie sind.“'),
      a: <p>{t('That is why there is no single number here: every network gets a range and no place in a ranking.', 'Deshalb steht hier keine einzelne Zahl: Jedes Netz bekommt eine Spanne und keinen Platz in einer Rangliste.')}</p>,
      open: t('For a single number with a decimal the objection is right. The range, too, is the result of a model, not a reading from nature.', 'Für eine einzelne Kommazahl stimmt der Einwand. Auch die Spanne ist das Ergebnis eines Modells, kein Messwert aus der Natur.'),
    },
  ];

  const model: Objection[] = [
    {
      id: 'overlap',
      q: t('“The ranges overlap. So the model says nothing.”', '„Die Spannen überlappen sich. Dann sagt das Modell nichts.“'),
      a: <p>{t(`Overlapping ranges only say that the results reach into each other, not that the networks are equally decentralized. Compared run by run, ${CLEAR_PAIRS} of 28 pairs keep the same order in “Today” in at least 95% of the runs, under every reading of who mined the blocks. The other ${28 - CLEAR_PAIRS} do not.`, `Überlappende Spannen sagen nur, dass sich die Ergebnisse teilweise decken, nicht dass die Netze gleich dezentral sind. Vergleicht man Durchlauf für Durchlauf, bleibt bei „Heute“ für ${CLEAR_PAIRS} von 28 Paaren die Reihenfolge in mindestens 95 % der Durchläufe gleich, in jeder Lesart der Blockzuordnung. Für die übrigen ${28 - CLEAR_PAIRS} nicht.`)}</p>,
      open: t('Where two networks cannot be told apart, the model gives no order for them.', 'Wo sich zwei Netze nicht trennen lassen, liefert das Modell für sie keine Reihenfolge.'),
    },
    {
      id: 'ten',
      q: t('“No network can reach a 10. Then the scale is wrong.”', '„Eine 10 kann kein Netz erreichen. Dann stimmt die Skala nicht.“'),
      a: (
        <p>
          {t('The 10 is the upper end of the scale, much as absolute zero is the lower end of temperature. “Today” and “Launch” stay below it, because someone always makes the start, human or AI: someone writes the code, merges it and starts the network. “Launch” allows at most 9. “Rule fidelity” can reach 10, because it asks what has demonstrably happened: Bitcoin does when only interventions of the last ten years count. ', 'Die 10 ist das obere Ende der Skala, so wie der absolute Nullpunkt das untere Ende der Temperatur ist. „Heute“ und „Start“ bleiben darunter, weil immer jemand den Anfang macht, ob Mensch oder KI: Jemand schreibt den Code, übernimmt ihn und startet das Netz. „Start“ erlaubt höchstens 9. „Regeltreue“ kann 10 erreichen, weil sie fragt, was nachweislich passiert ist: Bitcoin schafft das, wenn nur Eingriffe der letzten zehn Jahre zählen. ')}
          {own('/methodology', t('How this is calculated', 'So ist das gerechnet'))}
        </p>
      ),
      open: t('Where the limits lie is a setting of the model.', 'Wo die Grenzen liegen, ist eine Festlegung des Modells.'),
    },
    {
      id: 'selection',
      q: t('“Whoever picks the criteria picks the result.”', '„Wer die Kriterien auswählt, bestimmt das Ergebnis.“'),
      a: (
        <p>
          {t('The criteria and the reason for each are on the ', 'Die Kriterien und ihre Begründung stehen offen in der ')}
          {own('/methodology', t('methodology page', 'Methodik'))}
          {t('. Anyone can try how much a single one matters: load a network’s values and change one in the ', '. Wie stark ein einzelnes Kriterium wirkt, kann jeder ausprobieren: die Werte eines Netzes laden und einen davon ändern, im ')}
          {own('/calculator', t('calculator', 'Rechner'))}
          {t('.', '.')}
        </p>
      ),
      open: t(`The ${num(RUNS)} runs vary weights, scales and judgements, not the choice of criteria. Which criteria belong to which figure stays a setting.`, `Die ${num(RUNS)} Durchläufe verändern Gewichte, Stufen und Einschätzungen, nicht die Auswahl der Kriterien. Welche Kriterien zu welcher Angabe gehören, bleibt eine Festlegung.`),
    },
    {
      id: 'one-program',
      q: t('“A second program is a risk, not a gain. Why does A3 reward it?”', '„Ein zweites Programm ist ein Risiko, kein Gewinn. Warum belohnt A3 das?“'),
      a: (
        <p>
          {t('Satoshi Nakamoto held that view: ', 'Diese Sicht hatte auch Satoshi Nakamoto: ')}
          {ext('https://satoshi.nakamotoinstitute.org/posts/bitcointalk/126/', t('on 17 June 2010 they wrote that a second compatible implementation would never be a good idea', 'Am 17. Juni 2010 schrieb Nakamoto, eine zweite kompatible Umsetzung sei nie eine gute Idee'))}
          {t('. The risk is real: if two programs disagree on whether a block is valid, the chain can split. A3 weighs the other risk: with a single program, one bug or one change can reach almost the whole network at once. A3 is one of the nine criteria of “Today”.', '. Das Risiko ist echt: Bewerten zwei Programme die Gültigkeit eines Blocks unterschiedlich, kann sich die Chain spalten. A3 gewichtet das andere Risiko: Bei nur einem Programm kann ein Fehler oder eine Änderung fast das ganze Netz auf einmal treffen. A3 ist eines von neun Kriterien für „Heute“.')}
        </p>
      ),
      open: t('Which of the two risks weighs more is a setting of the model, not a measurement.', 'Welches der beiden Risiken schwerer wiegt, ist eine Festlegung des Modells, kein Messwert.'),
    },
    {
      id: 'eight',
      q: t('“Only eight networks. Who picked them?”', '„Nur acht Netze. Wer hat die ausgesucht?“'),
      a: (
        <p>
          {t('We did, by the risk of being sued. Anyone who grades crypto projects in public can be hit with lawsuits, including unfounded ones. A small project cannot survive that. That is why there are eight here. Anyone can check any other coin with the same rules in the ', 'Wir selbst, und zwar nach Klagerisiko. Wer Krypto-Projekte öffentlich benotet, kann mit Klagen überzogen werden, auch mit unberechtigten. Ein kleines Projekt hält das nicht durch. Deshalb stehen hier acht. Jeden anderen Coin kann man mit denselben Regeln selbst prüfen, im ')}
          {own('/calculator', t('calculator', 'Rechner'))}.
        </p>
      ),
      open: t('The eight do not stand for the whole market. There was no published rule for the selection.', 'Die acht stehen nicht für den ganzen Markt. Für die Auswahl gab es keine veröffentlichte Regel.'),
    },
    {
      id: 'one-rater',
      q: t('“Some of your grades are just one person’s opinion.”', '„Ein Teil eurer Noten ist nur die Meinung einer Person.“'),
      a: (
        <p>
          {t('This means the criteria on control (B1 to B3) and the questions about the launch. B1 to B3 are counted by fixed rules: three levers, people who merge, name and website. At the launch only what is documented counts; where early self-mining was not measured, the estimate for Bitcoin is used and marked. Every value is published with its reasoning and sources, so anyone can contradict it with evidence: ', 'Gemeint sind die Kriterien zur Kontrolle (B1 bis B3) und die Fragen zum Start. B1 bis B3 werden nach festen Regeln gezählt: drei Hebel, Personen, die Code übernehmen, Name und Hauptseite. Beim Start zählt nur Belegtes; wo frühes eigenes Schürfen nicht gemessen ist, gilt die Schätzung für Bitcoin und ist als solche markiert. Jeder Wert steht mit Begründung und Quellen offen, jeder kann ihm mit Beleg widersprechen: ')}
          {ext('https://github.com/maxim91136/notsodefi/issues', t('open an issue', 'Issue öffnen'))}
          {t('. In the range calculation B1 to B3 are moved by up to 1 point.', '. In der Spannenrechnung werden B1 bis B3 um bis zu 1 Punkt verschoben.')}
        </p>
      ),
      open: t('One person applied the rules. Whether a lever is held in full or only in part stays a judgement, and B2 counts who pressed the merge button, not who decided. No second rater has checked the values yet.', 'Angewendet hat die Regeln eine Person. Ob ein Hebel ganz oder nur teilweise in einer Hand liegt, bleibt ein Urteil, und B2 zählt, wer den Knopf zum Übernehmen drückte, nicht, wer entschied. Ein zweiter Bewerter hat die Werte noch nicht geprüft.'),
    },
    {
      id: 'not-uncertainty',
      q: t('“You decided yourselves how wide the range is.”', '„Wie breit die Spanne ist, habt ihr doch selbst festgelegt.“'),
      a: (
        <p>
          {t('Yes, by published rules: weights from 0.3 to 0.5, judgements moved by up to 1 point, disputed inputs in every documented reading. The range shows where the result lands under these assumptions. Anyone who prefers other limits can recalculate with the open code: ', 'Ja, nach veröffentlichten Regeln: Gewichte von 0,3 bis 0,5, Einschätzungen um bis zu 1 Punkt verschoben, strittige Werte in jeder belegten Lesart. Die Spanne zeigt, wo das Ergebnis mit diesen Annahmen landet. Wer andere Grenzen will, rechnet mit dem offenen Code nach: ')}
          <a className={link} href="/recompute.mjs" download>recompute.mjs</a>.
        </p>
      ),
      open: t('Other limits give another width. And if a starting value is wrong, the range does not necessarily notice.', 'Andere Grenzen geben eine andere Breite. Und ist ein Ausgangswert falsch, fällt das an der Spanne nicht unbedingt auf.'),
    },
    {
      id: 'missing',
      q: t('“Whoever discloses nothing looks better.”', '„Wer nichts offenlegt, steht besser da.“'),
      a: <p>{t('No. What is unknown counts as the worst value, so a gap costs points. It is shown too: the project page marks the value as unknown. “Today” is only calculated if at least three values on the chain and two on power are documented.', 'Nein. Was unbekannt ist, zählt wie der schlechteste Wert, eine Lücke kostet also Punkte. Sie wird auch gezeigt: Die Projektseite kennzeichnet den Wert als unbekannt. „Heute“ wird nur gerechnet, wenn mindestens drei Werte zur Kette und zwei zur Macht belegt sind.')}</p>,
      open: t('A gap can also be the fault of the research and not of the network. At present A4 is unknown for Kaspa and Ethereum Classic.', 'Eine Lücke kann auch an der Recherche liegen und nicht am Netz. Derzeit ist A4 bei Kaspa und Ethereum Classic unbekannt.'),
    },
    {
      id: 'a1-a2',
      q: t('“You count the same thing twice: how much power a few big ones hold.”', '„Ihr zählt dieselbe Sache zweimal: wie viel Macht bei wenigen Großen liegt.“'),
      a: <p>{t('This is about criteria A1 and A2. They ask two different questions: how many does it take for more than half, and how much do the five largest hold together. Where the sources allow two readings of the shares, both criteria always use the same one.', 'Gemeint sind die Kriterien A1 und A2. Sie stellen zwei verschiedene Fragen: Wie viele braucht es für mehr als die Hälfte, und wie viel halten die fünf größten zusammen. Lassen die Quellen zwei Lesarten der Anteile zu, nutzen beide Kriterien immer dieselbe.')}</p>,
      open: t('Both rest on the same shares. By the value shown, all eight networks currently fall into the lowest band of A1, and A1 counts names of pools: who stands behind a name is not always known.', 'Beide beruhen auf denselben Anteilen. Mit den angezeigten Werten landen bei A1 derzeit alle acht Netze in der untersten Stufe, und A1 zählt Poolnamen: Wer dahintersteht, ist nicht immer bekannt.'),
    },
    {
      id: 'rule-changes',
      q: t('“Just because a network changes its rules, nobody controls it.”', '„Nur weil ein Netz seine Regeln ändert, kontrolliert es noch lange keiner.“'),
      a: <p>{t('The rating does not claim that. “Rule fidelity” asks whether the rules stayed as they were: B5 looks at interventions, B6 counts documented, dated interventions and planned rule changes. Who has power over code and keys is rated separately, in “Today”.', 'Das behauptet die Bewertung auch nicht. „Regeltreue“ fragt, ob die Regeln so geblieben sind: B5 schaut auf Eingriffe, B6 zählt belegte, datierte Eingriffe und geplante Regeländerungen. Wer Macht über Code und Schlüssel hat, wird getrennt bewertet, in „Heute“.')}</p>,
      open: t('Widely agreed changes count too, while soft forks count for no network. B6 does not measure separately whether somebody could force a change against the will of the operators.', 'Auch breit beschlossene Änderungen zählen, Soft Forks dagegen bei keinem Netz. Ob jemand eine Änderung gegen den Willen der Betreiber durchsetzen könnte, misst B6 nicht gesondert.'),
    },
    {
      id: 'fairness-start',
      q: t('“Your Launch looks at the past. What counts is who holds the coins today.”', '„Euer Start schaut zurück. Es zählt, wer die Coins heute hält.“'),
      a: (
        <>
          <p>{t('That describes correctly what is measured. “Launch” looks at the beginning: what was reserved for insiders, what they mined early themselves, and whether the launch was open. It does not measure what insiders hold today. That is why it stands on its own and is not mixed into “Today”.', 'Das beschreibt richtig, was gemessen wird. „Start“ blickt auf den Anfang: was für Insider reserviert war, was sie früh selbst geschürft haben und ob der Start offen war. Was Insider heute halten, misst er nicht. Deshalb steht er für sich und wird nicht mit „Heute“ vermischt.')}</p>
          <p>
            {t('The launch is shown because it can decide years later who controls a network. One documented case is Steem: according to a study, coins mined before the public start, about 20% of the supply, had been declared non-voting. After the company holding them was sold, all 20 top block producers were replaced within an hour on 2 March 2020, and a fork that excluded those coins followed (', 'Der Start wird gezeigt, weil er noch Jahre später darüber entscheiden kann, wer ein Netz kontrolliert. Ein belegter Fall ist Steem: Laut einer Studie waren vorab geschürfte Coins, rund 20 % der Menge, als nicht stimmberechtigt erklärt worden. Nach dem Verkauf der Firma, die sie hielt, wurden am 2. März 2020 binnen einer Stunde alle 20 obersten Blockproduzenten ersetzt, und es folgte eine Abspaltung ohne diese Coins (')}
            {ext('https://arxiv.org/abs/2407.17825', t('Li et al. 2024', 'Li u. a. 2024'))}
            {t(').', ').')}
          </p>
          <p>
            {t('Studies across many projects point the other way. Among 52 token protocols the insider share at launch said nothing about concentration today (r = 0.09), while the number of insider wallets among today’s largest holders did (rho = 0.44) (', 'Studien über viele Projekte weisen in die andere Richtung. Bei 52 Token-Protokollen sagte der Insider-Anteil beim Start nichts über die heutige Konzentration (r = 0,09), die Zahl der Insider-Wallets unter den heute größten Haltern dagegen schon (rho = 0,44) (')}
            {ext('https://www.frontiersin.org/journals/blockchain/articles/10.3389/fbloc.2026.1853465/full', 'Zukowski 2026')}
            {t('). For governance tokens of DeFi protocols, another study finds that the way tokens are handed out changes long-term decentralization little (', '). Für Governance-Token von DeFi-Protokollen findet eine weitere Studie, dass die Art der Verteilung die Dezentralisierung auf lange Sicht wenig ändert (')}
            {ext('https://arxiv.org/abs/2506.02324', t('Ju et al. 2025', 'Ju u. a. 2025'))}
            {t(').', ').')}
          </p>
        </>
      ),
      open: t('Single cases show that the start can matter, not that it usually does. A figure for what insiders hold today is missing.', 'Einzelfälle zeigen, dass der Start entscheiden kann, nicht, dass er es meist tut. Eine Angabe dafür, was Insider heute halten, fehlt.'),
    },
    {
      id: 'pow-pos',
      q: t('“You are comparing apples with oranges: mining and staking are two different worlds.”', '„Ihr vergleicht Äpfel mit Birnen: Mining und Staking sind zwei verschiedene Welten.“'),
      a: <p>{t('This is not apples against oranges. Both are asked the same question: how many would have to team up to control the network? Only the place to look differs, mining pools at proof of work, deposited coins (stake) at proof of stake. Every network is marked with its kind. At Ethereum a second threshold goes into the range (more than one third).', 'Das sind nicht Äpfel und Birnen. Beide bekommen dieselbe Frage: Wie viele müssten sich zusammentun, um das Netz zu kontrollieren? Verschieden ist nur, wo man die Antwort findet, bei Proof of Work die Mining-Pools, bei Proof of Stake die hinterlegten Coins (Stake). An jedem Netz steht seine Art. Bei Ethereum geht eine zweite Schwelle (mehr als ein Drittel) in die Spanne ein.')}</p>,
      open: t('Only one of the eight networks is proof of stake, so the model does not support a general verdict on one method against the other.', 'Nur eines der acht Netze arbeitet mit Proof of Stake. Ein allgemeines Urteil über die eine oder andere Methode trägt das Modell deshalb nicht.'),
    },
    {
      id: 'data',
      q: t('“Some of your data is old, and not every network is measured the same way.”', '„Eure Daten sind teils alt und nicht bei allen gleich gemessen.“'),
      a: <p>{t('Every value carries its date and source. Some are measured daily and go into the figures, for example the mining pools of Litecoin.', 'Zu jedem Wert gehören Stand und Quelle. Manche werden täglich gemessen und gehen in die Angaben ein, etwa die Mining-Pools von Litecoin.')}</p>,
      open: t('Other values are entered by hand, some are older, and not all networks are measured the same way.', 'Andere Werte sind von Hand eingetragen, manche sind älter, und nicht alle Netze werden gleich gemessen.'),
    },
    {
      id: 'author',
      q: t('“You wrote the rules yourself, so you can get whatever result you like.”', '„Ihr habt die Regeln selbst geschrieben, da kommt raus, was ihr wollt.“'),
      a: (
        <p>
          {t('The rules are public and versioned. A change comes only as a new version with a date and a reason, and earlier results stay readable. Anyone can ', 'Die Regeln sind öffentlich und haben Versionen. Eine Änderung kommt nur als neue Version mit Datum und Begründung, frühere Ergebnisse bleiben einsehbar. ')}
          {de ? <>Jeder kann alles {own('/methodology', 'selbst nachrechnen')}.</> : <>{own('/methodology', 'recalculate it all')}.</>}
        </p>
      ),
      open: t('One person set the rules.', 'Die Regeln hat eine Person festgelegt.'),
    },
    {
      id: 'versions',
      q: t('“Five versions in a few days? You keep changing the rules until the result suits you.”', '„Fünf Versionen in wenigen Tagen? Ihr ändert die Regeln, bis euch das Ergebnis passt.“'),
      a: (
        <p>
          {t('We improved the model because we learned more. What matters is whether it gets better, not how long that takes. Every version has a date and a reason, and all earlier versions can still be read and recalculated. Version 2.0 is the largest step so far: it replaces the total score with three figures side by side, so old and new numbers cannot be compared directly. ', 'Wir haben nachgebessert, weil wir dazugelernt haben. Entscheidend ist, ob das Modell besser wird, nicht wie lange das dauert. Jede Version hat ein Datum und eine Begründung, und alle früheren kann man weiterhin lesen und nachrechnen. Version 2.0 ist der bisher größte Schritt: Statt einer Gesamtnote stehen jetzt drei Angaben nebeneinander. Alte und neue Zahlen lassen sich deshalb nicht direkt vergleichen. ')}
          {own('/methodology', t('Versions and reasons', 'Versionen und Gründe'))}
        </p>
      ),
      open: t('A model that changes this fast is not finished.', 'Ein Modell, das sich so schnell ändert, ist noch nicht fertig.'),
    },
    {
      id: 'review',
      q: t('“Nobody independent has reviewed this.”', '„Das hat niemand Unabhängiges geprüft.“'),
      a: (
        <p>
          {t('Anyone can check it, without asking: inputs and rules are open in ', 'Jeder kann es prüfen, ohne um Erlaubnis zu bitten: Eingangswerte und Regeln liegen offen in ')}
          <a className={link} href="/scores.json">scores.json</a>
          {t(' and ', ' und ')}
          <a className={link} href="/recompute.mjs" download>recompute.mjs</a>.
        </p>
      ),
      open: t('There has been no independent review or peer review.', 'Ein unabhängiges Gutachten oder Peer-Review gibt es nicht.'),
    },
  ];

  const pageUrl = `https://notsodefi.com${href('/objections')}`;
  const copy = (id: string) => <CopyLink url={pageUrl} id={id} label={t('Link to this', 'Link hierzu')} done={t('Copied', 'Kopiert')} />;

  const group = (id: string, title: string, list: Objection[]) => (
    <section aria-labelledby={id} className="mt-12">
      <h2 id={id} className="text-[clamp(1.9rem,3.2vw,2.6rem)] leading-tight text-white">{title}</h2>
      <ul className="mt-2">
        {list.map((o) => (
          <li key={o.id} id={o.id} className="scroll-mt-20 border-t border-white/15 py-6">
            <h3 className="text-[19px] sm:text-xl leading-snug text-white">{o.q}</h3>
            <div className="mt-3 space-y-3 leading-relaxed text-[#e1d2b3]">{o.a}</div>
            <p className="mt-3 border-l-2 border-white/20 pl-3 text-[15px] leading-relaxed text-white/65">
              <b className="font-semibold text-[#e8a07a]">{t('Still open: ', 'Offen bleibt: ')}</b>
              {o.open}
            </p>
            <div className="mt-1">{copy(o.id)}</div>
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-8">
      <h1>{t('Objections and answers', 'Einwände und Antworten')}</h1>
      <p className="text-[17px] leading-relaxed text-white/70">
        {t('The strongest objections to this approach and to model 2.0, each with the answer and what stays open. Every objection has its own link.', 'Die stärksten Einwände gegen den Ansatz und gegen das Modell 2.0, jeweils mit der Antwort und dem, was offen bleibt. Jeder Einwand hat seinen eigenen Link.')}
      </p>
      <p className="mt-3 text-[17px] leading-relaxed text-white/70">
        {t('This is not about being right. The goal is ambitious: to get as close as possible to the truth about decentralization. Whoever finds a mistake helps.', 'Es geht nicht darum, recht zu behalten. Das Ziel ist ambitioniert: der Wahrheit über Dezentralität so nahe wie möglich zu kommen. Wer einen Fehler findet, hilft dabei.')}
      </p>

      <section id="scale" aria-labelledby="scale-title" className="safe scroll-mt-20 mt-8 p-5 sm:p-7">
        <h2 id="scale-title" className="text-[clamp(1.9rem,3.2vw,2.6rem)] leading-tight text-white">{t('Without a scale, what is the statement?', 'Ohne Skala: Welche Aussage bleibt?')}</h2>
        <div className="mt-4 space-y-4 leading-relaxed text-[#e1d2b3]">
          <p>{t('Measuring how decentralized something is needs a scale, just like temperature. Without one, “warmer” or “colder” is all there is. The thermoscope, the forerunner of the thermometer, could do that and no more.', 'Wer messen will, wie dezentral etwas ist, braucht eine Skala, genau wie bei der Temperatur. Ohne sie bleibt nur „wärmer“ oder „kälter“. Das Thermoskop, der Vorläufer des Thermometers, konnte genau das und nicht mehr.')}</p>
          <p>{t('But “warmer” is already a judgement, only a rough one. So is “network A is more decentralized than network B”. A scale does not add the judgement. It makes it more precise and open to checking.', 'Aber schon „wärmer“ ist ein Urteil, nur ein ungenaues. „Netz A ist dezentraler als Netz B“ ist es auch. Die Skala fügt die Wertung nicht hinzu. Sie macht sie genauer und nachprüfbar.')}</p>
          <p>
            {t('The scales of temperature were set by people too: Fahrenheit in 1724, Celsius in the 1740s, who at first put boiling at 0 and freezing at 100 (', 'Auch die Temperaturskalen haben Menschen festgelegt: Fahrenheit 1724, Celsius in den 1740er-Jahren, bei ihm lag der Siedepunkt anfangs bei 0 und der Gefrierpunkt bei 100 (')}
            {ext('https://www.nist.gov/node/1338291', 'NIST')}).
          </p>
        </div>
        <p className="mt-5 border-l-[3px] border-[#e8b85a] pl-4 font-display text-[24px] leading-snug text-[#ffe2a0]">
          {t('A coefficient is a score too. The only difference is whether the judgement is admitted.', 'Ein Koeffizient ist auch ein Score. Der Unterschied ist nur, ob man die Wertung zugibt.')}
        </p>
        <div className="mt-2">{copy('scale')}</div>
      </section>

      {group('approach', t('Against the approach', 'Gegen den Ansatz'), approach)}
      {group('model', t('Against the model', 'Gegen das Modell'), model)}
    </div>
  );
}
