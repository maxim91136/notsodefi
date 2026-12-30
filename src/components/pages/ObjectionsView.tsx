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
          <p>{t('There is no total score. Three figures stand side by side, “Today”, “Launch” and “Rule fidelity”, and every criterion stays visible one by one.', 'Es gibt keine Gesamtnote. Nebeneinander stehen drei Angaben: „Heute“, „Start“ und „Regeltreue“. Jedes Kriterium sieht man außerdem einzeln.')}</p>
          <p>
            {t('Within one figure, a published formula combines the criteria, much as the “feels like” temperature combines air temperature and humidity into one number (', 'Jede Angabe wird aus mehreren Kriterien berechnet, und die Formel ist veröffentlicht. Die gefühlte Temperatur funktioniert ähnlich: Aus Lufttemperatur und Luftfeuchte wird eine Zahl (')}
            {ext('https://www.weather.gov/ama/heatindex', t('US National Weather Service', 'US-Wetterdienst'))}
            {t(').', ').')}
          </p>
        </>
      ),
      open: t('Decentralization is not a single quantity. How its parts are combined is a choice, here as with the “feels like” temperature.', 'Stimmt, Dezentralität ist nicht nur eine Größe. Wie man die Teile zusammenrechnet, muss man festlegen. Das ist bei der gefühlten Temperatur genauso.'),
    },
    {
      id: 'resilience',
      q: t('“What you measure is just resilience.”', '„Was ihr messt, ist doch einfach Resilienz.“'),
      a: (
        <>
          <p>{t('No, but the two are connected. Resilience means the network keeps running even when something breaks. Decentralization means control is spread across many.', 'Nein, aber beides hängt zusammen. Resilienz heißt: Das Netz läuft weiter, auch wenn etwas kaputtgeht. Dezentralität heißt: Die Kontrolle ist auf viele verteilt.')}</p>
          <p>
            {t('Decentralization can help to survive failures: if one part drops out, the others often keep running. (', 'Dezentralität kann dabei helfen, Ausfälle zu überstehen: Fällt ein Teil aus, laufen die anderen oft weiter. (')}
            {ext('https://arxiv.org/abs/2211.01291', t('Source', 'Quelle'))}
            {')'}
          </p>
          <p>{t('Still, you can have one without the other. A company with many data centres can lose one and keep running, but its boss can switch everything off. The other way round, a network can belong to thousands of people and still stop, if they all use the same program with the same bug.', 'Trotzdem gibt es das eine ohne das andere. Eine Firma mit vielen Rechenzentren kann eines verlieren und läuft weiter, aber ihr Chef kann alles abschalten. Umgekehrt kann ein Netz Tausenden gehören und trotzdem stehen bleiben, wenn alle dasselbe Programm mit demselben Fehler benutzen.')}</p>
          <p>{t('That is why NotSoDeFi asks first: who is in control?', 'NotSoDeFi fragt deshalb zuerst: Wer hat die Kontrolle?')}</p>
        </>
      ),
      open: t('We do not measure how fast a network recovers from a failure.', 'Wie schnell sich ein Netz von einem Ausfall erholt, messen wir nicht.'),
    },
    {
      id: 'measure-only',
      q: t('“Measure all you like, but you have no business grading it.”', '„Messen ja, aber benoten dürft ihr das nicht.“'),
      a: <p>{t('A coefficient is a score too. Even for the Nakamoto coefficient somebody sets the threshold: more than one third or more than half. With the same data, that choice changes the number. A score states its judgement, so it can be checked and corrected.', 'Auch eine Messzahl wertet schon. Ein Beispiel ist der Nakamoto-Koeffizient. Er zählt, wie viele sich zusammentun müssten, um ein Netz zu beherrschen. Reicht dafür mehr als ein Drittel, oder erst mehr als die Hälfte? Das legt jemand fest, und davon hängt die Zahl ab. Bei einer Note steht die Wertung offen da. Deshalb kann man sie prüfen und korrigieren.')}</p>,
      open: t('A score can be attacked, because it claims something.', 'Wer eine Note vergibt, behauptet etwas. Dafür kann man ihn angreifen.'),
    },
    {
      id: 'weights',
      q: t('“The weights are arbitrary. You mix the criteria as you like.”', '„Die Gewichte sind willkürlich. Ihr mischt die Kriterien, wie es euch passt.“'),
      a: (
        <>
          <p>{t(`The result does not hang on one set of weights. “Today” is calculated ${num(RUNS)} times with other weights (chain and power 0.3 to 0.5 each), other scales and shifted judgements. “Rule fidelity” is calculated as often with other scales, B5 and B6 always counting equally. Both are shown as ranges. “Launch” is not drawn.`, `Das Ergebnis hängt nicht an bestimmten Gewichten. Wir rechnen „Heute“ ${num(RUNS)}-mal und ändern dabei jedes Mal die Annahmen: wie stark Kette und Macht zählen (je 0,3 bis 0,5), wie streng die Punktetabellen sind und unsere Einschätzungen. Auch die „Regeltreue“ rechnen wir so oft, mit strengeren und milderen Tabellen. Ihre zwei Kriterien zählen dabei immer gleich viel. Deshalb steht bei beiden eine Spanne. Beim „Start“ wird nichts zufällig verändert.`)}</p>
          <p>
            {t('Anyone who wants to weigh “Today”, “Launch” and “Rule fidelity” against each other can do that in the ', 'Du willst „Heute“, „Start“ und „Regeltreue“ selbst gewichten? Das geht im ')}
            {own('/finder', 'Finder')}
            {t('.', '.')}
          </p>
        </>
      ),
      open: t('The weights are still a choice. Within each group the criteria count equally; that cannot be changed on the site, only in the open code.', 'Die Gewichte haben trotzdem wir festgelegt. Innerhalb einer Gruppe zählt jedes Kriterium gleich viel. Auf der Seite lässt sich das nicht ändern, nur im offenen Code.'),
    },
    {
      id: 'precision',
      q: t('“Your numbers pretend to be more exact than they are.”', '„Eure Zahlen wirken genauer, als sie sind.“'),
      a: <p>{t('That is why there is no single number here: every network gets a range and no place in a ranking.', 'Deshalb steht bei uns keine einzelne Zahl. Jedes Netz bekommt eine Spanne und keinen Platz in einer Rangliste.')}</p>,
      open: t('For a single number with a decimal the objection is right. The range, too, is the result of a model, not a reading from nature.', 'Bei einer einzelnen Zahl mit Komma wäre der Vorwurf berechtigt. Aber auch die Spanne kommt aus einem Modell. Sie ist kein Messwert aus der Natur.'),
    },
  ];

  const model: Objection[] = [
    {
      id: 'overlap',
      q: t('“The ranges overlap. So the model says nothing.”', '„Die Spannen überlappen sich. Dann sagt das Modell nichts.“'),
      a: <p>{t(`Overlapping ranges only say that the results reach into each other, not that the networks are equally decentralized. Compared run by run, ${CLEAR_PAIRS} of 28 pairs keep the same order in “Today” in at least 95% of the runs, under every reading of who mined the blocks. The other ${28 - CLEAR_PAIRS} do not.`, `Wenn sich zwei Spannen überlappen, heißt das nicht, dass beide Netze gleich dezentral sind. Wir vergleichen sie auch Rechnung für Rechnung. Bei „Heute“ gibt es 28 Paare. Bei ${CLEAR_PAIRS} davon liegt in mindestens 95 von 100 Rechnungen dasselbe Netz vorn, egal wie man die Blöcke den Pools zuordnet. Bei den anderen ${28 - CLEAR_PAIRS} ist das nicht so.`)}</p>,
      open: t('Where two networks cannot be told apart, the model gives no order for them.', 'Bei diesen Paaren sagt das Modell nicht, welches Netz dezentraler ist.'),
    },
    {
      id: 'ten',
      q: t('“No network can reach a 10. Then the scale is wrong.”', '„Eine 10 kann kein Netz erreichen. Dann stimmt die Skala nicht.“'),
      a: (
        <p>
          {t('The 10 is the upper end of the scale, much as absolute zero is the lower end of temperature. “Today” and “Launch” stay below it, because someone always makes the start, human or AI: someone writes the code, merges it and starts the network. “Launch” allows at most 9. “Rule fidelity” can reach 10, because it asks what has demonstrably happened: Bitcoin does when only interventions of the last ten years count. ', 'Die 10 ist das obere Ende der Skala, so wie der absolute Nullpunkt das untere Ende der Temperatur ist. Bei „Heute“ und „Start“ erreicht kein Netz die 10, weil immer jemand den Anfang macht, ob Mensch oder KI. Jemand schreibt den Code, jemand übernimmt ihn, und jemand startet das Netz. Beim „Start“ ist bei 9 Schluss. Die „Regeltreue“ kann 10 erreichen, weil sie nur fragt, was wirklich passiert ist. Bitcoin kommt auf 10, wenn man nur die Eingriffe der letzten zehn Jahre zählt. ')}
          {own('/methodology', t('How this is calculated', 'So ist das gerechnet'))}
        </p>
      ),
      open: t('Where the limits lie is a setting of the model.', 'Wo diese Grenzen liegen, haben wir festgelegt.'),
    },
    {
      id: 'selection',
      q: t('“Whoever picks the criteria picks the result.”', '„Wer die Kriterien auswählt, bestimmt das Ergebnis.“'),
      a: (
        <p>
          {t('The criteria and the reason for each are on the ', 'Welche Kriterien wir nehmen und warum, steht in der ')}
          {own('/methodology', t('methodology page', 'Methodik'))}
          {t('. Anyone can try how much a single one matters: load a network’s values and change one in the ', '. Wie stark ein einzelnes Kriterium wirkt, kannst du selbst ausprobieren: Lade die Werte eines Netzes und ändere einen davon, im ')}
          {own('/calculator', t('calculator', 'Rechner'))}
          {t('.', '.')}
        </p>
      ),
      open: t(`The ${num(RUNS)} runs vary weights, scales and judgements, not the choice of criteria. Which criteria belong to which figure stays a setting.`, `In den ${num(RUNS)} Rechnungen ändern wir Gewichte, Punktetabellen und Einschätzungen, aber nicht die Auswahl der Kriterien. Welches Kriterium zu welcher Angabe gehört, haben wir festgelegt.`),
    },
    {
      id: 'one-program',
      q: t('“A second program is a risk, not a gain. Why does A3 reward it?”', '„Ein zweites Programm ist ein Risiko, kein Gewinn. Warum gibt es dafür mehr Punkte?“'),
      a: (
        <p>
          {t('Satoshi Nakamoto held that view: ', 'Diese Sicht hatte auch Satoshi Nakamoto: ')}
          {ext('https://satoshi.nakamotoinstitute.org/posts/bitcointalk/126/', t('on 17 June 2010 they wrote that a second compatible implementation would never be a good idea', 'Am 17. Juni 2010 schrieb Nakamoto, eine zweite kompatible Umsetzung sei nie eine gute Idee'))}
          {t('. The risk is real: if two programs disagree on whether a block is valid, the chain can split. A3 weighs the other risk: with a single program, one bug or one change can reach almost the whole network at once. A3 is one of the nine criteria of “Today”.', '. Das Risiko ist echt: Sind sich zwei Programme nicht einig, ob ein Block gültig ist, kann sich die Kette spalten. Wir schauen auf das andere Risiko: Wenn alle dasselbe Programm benutzen, kann ein einziger Fehler fast das ganze Netz treffen. Deshalb ist die Zahl der Programme eines von neun Kriterien bei „Heute“.')}
        </p>
      ),
      open: t('Which of the two risks weighs more is a setting of the model, not a measurement.', 'Welches der beiden Risiken schwerer wiegt, kann man nicht messen. Das ist eine Festlegung.'),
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
          {t('This means the criteria on control (B1 to B3) and the questions about the launch. B1 to B3 are counted by fixed rules: three levers, people who merge, name and website. At the launch only what is documented counts; where early self-mining was not measured, the estimate for Bitcoin is used and marked. Every value is published with its reasoning and sources, so anyone can contradict it with evidence: ', 'Gemeint sind die Kriterien dazu, wer ein Netz steuern kann, und die Fragen zum Start. Dafür gibt es feste Zählregeln. Gezählt wird zum Beispiel, wie viele Personen Code ins Programm übernehmen und wem der Name und die Hauptseite gehören. Beim Start zählt nur, was belegt ist. Wie viel die Gründer am Anfang selbst geschürft haben, ist bei keinem Netz vollständig gemessen. Dann nehmen wir die Schätzung für Bitcoin und kennzeichnen das. Jeder Wert steht mit Begründung und Quellen da. Wenn du einen Beleg dagegen hast: ')}
          {ext('https://github.com/maxim91136/notsodefi/issues', t('open an issue', 'Issue öffnen'))}
          {t('. In the range calculation B1 to B3 are moved by up to 1 point.', '. Weil beim Zählen auch geurteilt wird, verschieben wir die Werte zur Steuerung in der Rechnung um bis zu 1 Punkt.')}
        </p>
      ),
      open: t('One person applied the rules. Whether a lever is held in full or only in part stays a judgement, and B2 counts who pressed the merge button, not who decided. No second rater has checked the values yet.', 'Die Regeln hat eine einzige Person angewendet. Ob jemand etwas ganz oder nur teilweise in der Hand hat, bleibt ein Urteil. Außerdem zählen wir, wer Code übernommen hat, nicht, wer darüber entschieden hat. Ein zweiter Bewerter hat die Werte noch nicht geprüft.'),
    },
    {
      id: 'not-uncertainty',
      q: t('“You decided yourselves how wide the range is.”', '„Wie breit die Spanne ist, habt ihr doch selbst festgelegt.“'),
      a: (
        <p>
          {t('Yes, by published rules: weights from 0.3 to 0.5, judgements moved by up to 1 point, disputed inputs in every documented reading. The range shows where the result lands under these assumptions. Anyone who prefers other limits can recalculate with the open code: ', 'Ja, und die Regeln dafür sind veröffentlicht. Die Gewichte liegen zwischen 0,3 und 0,5. Einschätzungen verschieben wir um bis zu 1 Punkt. Wo sich Quellen widersprechen, rechnen wir jede Variante. Die Spanne zeigt, wo das Ergebnis mit diesen Annahmen landet. Willst du andere Grenzen, kannst du mit dem offenen Code nachrechnen: ')}
          <a className={link} href="/recompute.mjs" download>recompute.mjs</a>.
        </p>
      ),
      open: t('Other limits give another width. And if a starting value is wrong, the range does not necessarily notice.', 'Mit anderen Grenzen wird die Spanne breiter oder schmaler. Ist ein Ausgangswert falsch, sieht man das der Spanne nicht unbedingt an.'),
    },
    {
      id: 'missing',
      q: t('“Whoever discloses nothing looks better.”', '„Wer nichts offenlegt, steht besser da.“'),
      a: <p>{t('No. What is unknown counts as the worst value, so a gap costs points. It is shown too: the project page marks the value as unknown. “Today” is only calculated if at least three values on the chain and two on power are documented.', 'Nein. Was unbekannt ist, zählt wie der schlechteste Wert. Eine Lücke kostet also Punkte. Man sieht sie auch: Auf der Projektseite steht „unbekannt“. „Heute“ berechnen wir nur, wenn genug belegt ist: mindestens drei Werte zum Netz selbst und zwei dazu, wer es steuern kann.')}</p>,
      open: t('A gap can also be the fault of the research and not of the network. At present A4 is unknown for Kaspa and Ethereum Classic.', 'Eine Lücke kann auch an unserer Recherche liegen und nicht am Netz. Derzeit fehlt bei Kaspa und Ethereum Classic der Wert zum Hosting der Nodes.'),
    },
    {
      id: 'a1-a2',
      q: t('“You count the same thing twice: how much power a few big ones hold.”', '„Ihr zählt dieselbe Sache zweimal: wie viel Macht bei wenigen Großen liegt.“'),
      a: <p>{t('This is about criteria A1 and A2. They ask two different questions: how many does it take for more than half, and how much do the five largest hold together. Where the sources allow two readings of the shares, both criteria always use the same one.', 'Gemeint sind zwei Kriterien zu Mining-Pools und Staking-Anbietern. Sie fragen Verschiedenes. Erstens: Wie viele braucht es für mehr als die Hälfte? Zweitens: Wie viel haben die fünf größten zusammen? Wenn man die Anteile aus den Quellen auf zwei Arten lesen kann, nehmen beide Kriterien immer dieselbe.')}</p>,
      open: t('Both rest on the same shares. By the value shown, all eight networks currently fall into the lowest band of A1, and A1 counts names of pools: who stands behind a name is not always known.', 'Beide beruhen auf denselben Zahlen. Beim ersten landen mit den angezeigten Werten derzeit alle acht Netze in der untersten Stufe. Gezählt werden außerdem nur die Namen der Pools. Wer dahintersteht, weiß man nicht immer.'),
    },
    {
      id: 'rule-changes',
      q: t('“Just because a network changes its rules, nobody controls it.”', '„Nur weil ein Netz seine Regeln ändert, kontrolliert es noch lange keiner.“'),
      a: <p>{t('The rating does not claim that. “Rule fidelity” asks whether the rules stayed as they were: B5 looks at interventions, B6 counts documented, dated interventions and planned rule changes. Who has power over code and keys is rated separately, in “Today”.', 'Das behaupten wir auch nicht. Die „Regeltreue“ fragt nur, ob die Regeln so geblieben sind. Sie zählt, wie oft eingegriffen wurde und wie oft alle auf neue Regeln umsteigen mussten. Wer Macht über Code und Schlüssel hat, bewerten wir getrennt, bei „Heute“.')}</p>,
      open: t('Widely agreed changes count too, while soft forks count for no network. B6 does not measure separately whether somebody could force a change against the will of the operators.', 'Auch Änderungen, die fast alle wollten, zählen. Soft Forks, bei denen alte Software weiterläuft, zählen bei keinem Netz. Ob jemand eine Änderung gegen den Willen der Betreiber durchsetzen könnte, messen wir hier nicht eigens.'),
    },
    {
      id: 'fairness-start',
      q: t('“Your Launch looks at the past. What counts is who holds the coins today.”', '„Euer Start schaut zurück. Es zählt, wer die Coins heute hält.“'),
      a: (
        <>
          <p>{t('That describes correctly what is measured. “Launch” looks at the beginning: what was reserved for insiders, what they mined early themselves, and whether the launch was open. It does not measure what insiders hold today. That is why it stands on its own and is not mixed into “Today”.', 'Das stimmt, der „Start“ schaut zurück. Er fragt: Was war für Insider reserviert? Was haben sie früh selbst geschürft? War der Start offen? Was sie heute halten, misst er nicht. Deshalb steht er für sich und fließt nicht in „Heute“ ein.')}</p>
          <p>
            {t('The launch is shown because it can decide years later who controls a network. One documented case is Steem: according to a study, coins mined before the public start, about 20% of the supply, had been declared non-voting. After the company holding them was sold, all 20 top block producers were replaced within an hour on 2 March 2020, and a fork that excluded those coins followed (', 'Wir zeigen den Start, weil er noch Jahre später entscheiden kann, wer ein Netz kontrolliert. Ein Beispiel ist Steem. Laut einer Studie waren Coins, die vor dem öffentlichen Start geschürft worden waren, für nicht stimmberechtigt erklärt worden. Das waren rund 20 % der Menge. Dann wurde die Firma verkauft, die diese Coins hielt. Am 2. März 2020 wurden binnen einer Stunde alle 20 obersten Blockproduzenten ersetzt. Danach spaltete sich ein Netz ohne diese Coins ab (')}
            {ext('https://arxiv.org/abs/2407.17825', t('Li et al. 2024', 'Studie von Li, 2024'))}
            {t(').', ').')}
          </p>
          <p>
            {t('Studies across many projects point the other way. Among 52 token protocols the insider share at launch said nothing about concentration today (r = 0.09), while the number of insider wallets among today’s largest holders did (rho = 0.44) (', 'Studien über viele Projekte zeigen eher das Gegenteil. Eine hat 52 Token-Projekte untersucht. Wie viel Insider beim Start bekamen, sagte nichts darüber, wie ungleich die Coins heute verteilt sind (r = 0,09). Mehr sagte, wie viele Insider-Wallets heute zu den größten Haltern gehören (rho = 0,44) (')}
            {ext('https://www.frontiersin.org/journals/blockchain/articles/10.3389/fbloc.2026.1853465/full', 'Zukowski 2026')}
            {t('). For governance tokens of DeFi protocols, another study finds that the way tokens are handed out changes long-term decentralization little (', '). Eine andere Studie hat Governance-Token von DeFi-Protokollen untersucht. Ergebnis: Wie sie verteilt wurden, ändert auf lange Sicht wenig (')}
            {ext('https://arxiv.org/abs/2506.02324', t('Ju et al. 2025', 'Studie von Ju, 2025'))}
            {t(').', ').')}
          </p>
        </>
      ),
      open: t('Single cases show that the start can matter, not that it usually does. A figure for what insiders hold today is missing.', 'Einzelne Fälle zeigen, dass der Start entscheidend sein kann, aber nicht, dass er das meistens ist. Wie viel Insider heute halten, zeigen wir nicht.'),
    },
    {
      id: 'pow-pos',
      q: t('“You are comparing apples with oranges: mining and staking are two different worlds.”', '„Ihr vergleicht Äpfel mit Birnen: Mining und Staking sind zwei verschiedene Welten.“'),
      a: <p>{t('This is not apples against oranges. Both are asked the same question: how many would have to team up to control the network? Only the place to look differs, mining pools at proof of work, deposited coins (stake) at proof of stake. Every network is marked with its kind. At Ethereum a second threshold goes into the range (more than one third).', 'Nein, beide bekommen dieselbe Frage: Wie viele müssten sich zusammentun, um das Netz zu kontrollieren? Nur findet man die Antwort an verschiedenen Orten. Beim Mining (Proof of Work) schaut man auf die Mining-Pools. Beim Staking (Proof of Stake) schaut man auf die hinterlegten Coins. Welches Verfahren ein Netz nutzt, steht dabei. Bei Ethereum rechnen wir außerdem eine zweite Grenze mit: Schon mehr als ein Drittel kann verhindern, dass Blöcke endgültig bestätigt werden.')}</p>,
      open: t('Only one of the eight networks is proof of stake, so the model does not support a general verdict on one method against the other.', 'Nur eines der acht Netze nutzt Staking. Ob das eine Verfahren allgemein besser ist als das andere, kann das Modell deshalb nicht sagen.'),
    },
    {
      id: 'data',
      q: t('“Some of your data is old, and not every network is measured the same way.”', '„Eure Daten sind teils alt und nicht bei allen gleich gemessen.“'),
      a: <p>{t('Every value carries its date and source. Some are measured daily and go into the figures, for example the mining pools of Litecoin.', 'Bei jedem Wert stehen Datum und Quelle. Manche messen wir jeden Tag, zum Beispiel die Mining-Pools von Litecoin. Diese fließen gleich in die Angaben ein.')}</p>,
      open: t('Other values are entered by hand, some are older, and not all networks are measured the same way.', 'Andere Werte sind von Hand eingetragen und teils älter. Nicht alle Netze werden gleich gemessen.'),
    },
    {
      id: 'author',
      q: t('“You wrote the rules yourself, so you can get whatever result you like.”', '„Ihr habt die Regeln selbst geschrieben, da kommt raus, was ihr wollt.“'),
      a: (
        <p>
          {t('The rules are public and versioned. A change comes only as a new version with a date and a reason, and earlier results stay readable. Anyone can ', 'Die Regeln sind öffentlich. Ändern wir sie, gibt es eine neue Version mit Datum und Begründung, und die alten Ergebnisse bleiben nachlesbar. ')}
          {de ? <>Jeder kann alles {own('/methodology', 'selbst nachrechnen')}.</> : <>{own('/methodology', 'recalculate it all')}.</>}
        </p>
      ),
      open: t('One person set the rules.', 'Die Regeln hat eine einzige Person festgelegt.'),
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
          {t('Anyone can check it, without asking: inputs and rules are open in ', 'Jeder kann es prüfen, ohne uns zu fragen. Die Eingangswerte und Regeln stehen offen in ')}
          <a className={link} href="/scores.json">scores.json</a>
          {t(' and ', ' und ')}
          <a className={link} href="/recompute.mjs" download>recompute.mjs</a>.
        </p>
      ),
      open: t('There has been no independent review or peer review.', 'Ein unabhängiges Gutachten oder eine wissenschaftliche Begutachtung (Peer-Review) gibt es nicht.'),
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
        {t('The strongest objections to this approach and to model 2.0, each with the answer and what stays open. Every objection has its own link.', 'Hier stehen die stärksten Einwände gegen unseren Ansatz und gegen das Modell 2.0. Zu jedem gibt es eine Antwort und das, was offen bleibt. Jeden Einwand kannst du einzeln verlinken.')}
      </p>
      <p className="mt-3 text-[17px] leading-relaxed text-white/70">
        {t('This is not about being right. The goal is ambitious: to get as close as possible to the truth about decentralization. Whoever finds a mistake helps.', 'Es geht nicht darum, recht zu behalten. Das Ziel ist ambitioniert: Wir wollen der Wahrheit über Dezentralität so nahe wie möglich kommen. Wer einen Fehler findet, hilft uns dabei.')}
      </p>

      <section id="scale" aria-labelledby="scale-title" className="safe scroll-mt-20 mt-8 p-5 sm:p-7">
        <h2 id="scale-title" className="text-[clamp(1.9rem,3.2vw,2.6rem)] leading-tight text-white">{t('Without a scale, what is the statement?', 'Ohne Skala: Welche Aussage bleibt?')}</h2>
        <div className="mt-4 space-y-4 leading-relaxed text-[#e1d2b3]">
          <p>{t('Measuring how decentralized something is needs a scale, just like temperature. Without one, “warmer” or “colder” is all there is. The thermoscope, the forerunner of the thermometer, could do that and no more.', 'Wer messen will, wie dezentral etwas ist, braucht eine Skala. Das ist wie bei der Temperatur. Ohne Skala kann man nur sagen: wärmer oder kälter. Mehr konnte auch das Thermoskop nicht, der Vorläufer des Thermometers.')}</p>
          <p>{t('But “warmer” is already a judgement, only a rough one. So is “network A is more decentralized than network B”. A scale does not add the judgement. It makes it more precise and open to checking.', 'Aber schon „wärmer“ ist ein Urteil, nur ein ungenaues. „Netz A ist dezentraler als Netz B“ ist auch eins. Die Skala bringt also nicht erst die Wertung ins Spiel. Sie macht das Urteil genauer, und man kann es nachprüfen.')}</p>
          <p>
            {t('The scales of temperature were set by people too: Fahrenheit in 1724, Celsius in the 1740s, who at first put boiling at 0 and freezing at 100 (', 'Auch die Temperaturskalen haben sich Menschen ausgedacht: Fahrenheit 1724, Celsius in den 1740er-Jahren. Bei Celsius kochte das Wasser anfangs bei 0 Grad und gefror bei 100 (')}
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
