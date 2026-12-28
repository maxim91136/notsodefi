/** Objections to the approach and to model 1.3: the answer first, then what stays open. Every objection has its own link. */
import Link from 'next/link';
import { localePath, type Lang } from '@/lib/i18n';
import { CopyLink } from '@/components/ui/CopyLink';
import { CLEAR, RUNS, share, simulate } from '@/lib/framework/range';
import { projects } from '@/lib/data/projects';
import { inputOf } from '@/lib/data/ranges';
import { maxTotal } from '@/lib/framework/maximum';

/** Largest move of a range end when one criterion is left out (checked in tests/objections.test.mjs). */
export const LEFT_OUT = 0.6;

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

  // In how many pairs of networks one is ahead of the other in at least 95% of the runs.
  const runs = projects.map((p) => simulate(inputOf(p)));
  let pairs = 0;
  let clearPairs = 0;
  for (let i = 0; i < runs.length; i++) {
    for (let j = i + 1; j < runs.length; j++) {
      const ahead = share(runs[i], runs[j]);
      pairs += 1;
      if (ahead >= CLEAR || ahead <= 1 - CLEAR) clearPairs += 1;
    }
  }
  const pct = `${CLEAR * 100}${de ? ' %' : '%'}`;

  const approach: Objection[] = [
    {
      id: 'one-quantity',
      q: t('“Your temperature comparison does not work: decentralization is not just one thing.”', '„Euer Temperatur-Vergleich hinkt: Dezentralisierung ist nicht nur eine Sache.“'),
      a: (
        <>
          <p>{t('All 14 criteria stay visible one by one, with three partial scores next to the total. Nothing disappears inside one number.', 'Alle 14 Kriterien bleiben einzeln sichtbar, dazu drei Teilwerte neben der Gesamtnote. Nichts verschwindet in einer Zahl.')}</p>
          <p>
            {t('The total combines them by a published formula, much as the “feels like” temperature combines air temperature and humidity into one number (', 'Die Gesamtnote fasst sie nach einer veröffentlichten Formel zusammen, so wie die gefühlte Temperatur Lufttemperatur und Luftfeuchte zu einer Zahl verbindet (')}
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
      q: t('“The weights are arbitrary. You mix 14 things as you like.”', '„Die Gewichte sind willkürlich. Ihr mischt 14 Dinge, wie es euch passt.“'),
      a: (
        <>
          <p>{t(`The result does not hang on one set of weights. The score is calculated ${num(RUNS)} times with other weights (Chain and Control 0.3 to 0.5, Fairness 0.1 to 0.3), other scales and shifted judgements, and shown as a range.`, `Das Ergebnis hängt nicht an einem einzigen Satz Gewichte. Es wird ${num(RUNS)}-mal mit anderen Gewichten (Chain und Control 0,3 bis 0,5, Fairness 0,1 bis 0,3), anderen Stufen und verschobenen Einschätzungen gerechnet und als Spanne gezeigt.`)}</p>
          <p>
            {t('Anyone who prefers another mix of Chain, Control and Fairness can set it in the ', 'Wer Chain, Control und Fairness anders gewichten will, stellt das im ')}
            {own('/finder', 'Finder')}
            {t('.', ' selbst ein.')}
          </p>
        </>
      ),
      open: t('The weights are still a choice. Within Chain, Control and Fairness the criteria count equally; that cannot be changed on the site, only in the open code.', 'Die Gewichte bleiben eine Festlegung. Innerhalb von Chain, Control und Fairness zählen die Kriterien gleich viel; das lässt sich nicht auf der Seite ändern, nur im offenen Code.'),
    },
    {
      id: 'precision',
      q: t('“Your numbers pretend to be more exact than they are.”', '„Eure Zahlen tun genauer, als sie sind.“'),
      a: <p>{t('That is why there is no single number here: every network gets a range and no place in a ranking.', 'Deshalb steht hier keine einzelne Zahl: Jedes Netz bekommt eine Spanne und keinen Platz in einer Rangliste.')}</p>,
      open: t('For a single number with a decimal the objection is right. The range, too, is the result of a model, not a reading from nature.', 'Für eine einzelne Kommazahl stimmt der Einwand. Auch die Spanne ist das Ergebnis eines Modells, kein Messwert aus der Natur.'),
    },
  ];

  const model: Objection[] = [
    {
      id: 'overlap',
      q: t('“The ranges overlap. So the model says nothing.”', '„Die Spannen überlappen sich. Dann sagt das Modell nichts.“'),
      a: <p>{t(`Then these networks are similarly decentralized. That is a result too, and there is no reason to force them apart. In ${clearPairs} of ${pairs} pairs one network is ahead of the other in at least ${pct} of the ${num(RUNS)} runs. In the remaining ${pairs - clearPairs} it is not.`, `Dann sind diese Netze ähnlich dezentral. Auch das ist ein Ergebnis, und es gibt keinen Grund, sie künstlich zu trennen. In ${clearPairs} von ${pairs} Paaren liegt ein Netz in mindestens ${pct} der ${num(RUNS)} Durchläufe vor dem anderen. In den übrigen ${pairs - clearPairs} nicht.`)}</p>,
      open: t('Where two networks cannot be told apart, the model gives no order for them.', 'Wo sich zwei Netze nicht trennen lassen, liefert das Modell für sie keine Reihenfolge.'),
    },
    {
      id: 'ten',
      q: t('“No network can reach a 10. Then the scale is wrong.”', '„Eine 10 kann kein Netz erreichen. Dann stimmt die Skala nicht.“'),
      a: (
        <p>
          {t(`The 10 is the upper end of the scale, much as absolute zero is the lower end of temperature: never reached, and yet part of the scale. No network gets there, because the human factor is always there: people write the code and merge it. With every criterion known, the rules allow at most ${num(Math.round(maxTotal() * 10) / 10)}. `, `Die 10 ist das obere Ende der Skala, so wie der absolute Nullpunkt das untere Ende der Temperatur ist: nie erreicht, und doch Teil der Skala. Kein Netz kommt dorthin, weil der Faktor Mensch immer dabei ist: Menschen schreiben den Code und übernehmen ihn. Sind alle Kriterien bekannt, lassen die Regeln höchstens ${num(Math.round(maxTotal() * 10) / 10)} zu. `)}
          {own('/methodology#ten', t('How this is calculated', 'So ist das gerechnet'))}
        </p>
      ),
      open: t('Where the limits of B1, B2, B3 and A3 lie is a setting of the model. Only that a limit below 10 follows from people being involved is the idea behind it.', 'Wo genau die Grenzen bei B1, B2, B3 und A3 liegen, ist eine Festlegung des Modells. Der Gedanke dahinter ist nur, dass mit Menschen die volle Zahl nicht erreicht wird.'),
    },
    {
      id: 'selection',
      q: t('“Whoever picks the criteria picks the result.”', '„Wer die Kriterien auswählt, bestimmt das Ergebnis.“'),
      a: (
        <p>
          {t('The criteria and the reason for each are on the ', 'Die Kriterien und ihre Begründung stehen offen in der ')}
          {own('/methodology', t('methodology page', 'Methodik'))}
          {t('. Anyone can see what happens without one: load a network’s values and empty a field in the ', '. Was ohne eines passiert, kann jeder ansehen: die Werte eines Netzes laden und ein Feld leeren, im ')}
          {own('/calculator', t('calculator', 'Rechner'))}
          {t('.', '.')}
        </p>
      ),
      open: t(`The ${num(RUNS)} runs vary weights, scales and judgements, not the choice of criteria. Leaving out a single criterion moves an end of a range by up to ${num(LEFT_OUT)} points.`, `Die ${num(RUNS)} Durchläufe verändern Gewichte, Stufen und Einschätzungen, nicht die Auswahl der Kriterien. Lässt man ein einzelnes Kriterium weg, verschiebt sich ein Ende einer Spanne um bis zu ${num(LEFT_OUT)} Punkte.`),
    },
    {
      id: 'eight',
      q: t('“Only eight networks. Who picked them?”', '„Nur acht Netze. Wer hat die ausgesucht?“'),
      a: (
        <p>
          {t('We did, by the risk of being sued. Anyone who grades crypto projects in public can be hit with lawsuits, including unfounded ones. A small project cannot survive that. That is why there are eight here. Anyone can check any other coin with the same rules in the ', 'Wir selbst, und zwar nach Klagerisiko. Wer Krypto-Projekte öffentlich benotet, kann mit Klagen überzogen werden, auch mit unberechtigten. Ein kleines Projekt hält das nicht durch. Deshalb stehen hier acht. Jedes andere kann jeder selbst mit denselben Regeln prüfen, im ')}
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
          {t('This means the criteria on control and insider holdings (B1 to B3, C2). B1 to B3 are counted by fixed rules: three levers, people who merge, name and website. For C2 only what demonstrably went to insiders counts; for Bitcoin, Bitcoin Cash and Kaspa there is no single value, so several documented bounds go into the range alike. Every value is published with its reasoning and sources, so anyone can contradict it with evidence: ', 'Gemeint sind die Kriterien zu Kontrolle und Insiderbesitz (B1 bis B3, C2). B1 bis B3 werden nach festen Regeln gezählt: drei Hebel, Personen, die Code übernehmen, Name und Hauptseite. Bei C2 zählt nur, was nachweislich an Insider ging; bei Bitcoin, Bitcoin Cash und Kaspa gibt es keinen einzelnen Wert, dort gehen mehrere belegte Grenzen gleichberechtigt in die Spanne ein. Jeder Wert steht mit Begründung und Quelle auf der Seite, jeder kann ihm mit Belegen widersprechen: ')}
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
          {t('Yes, by published rules: weights from 0.3 to 0.5 and 0.1 to 0.3, judgements moved by up to 1 point, disputed inputs in every documented reading. The range shows where the result lands under these assumptions. Anyone who prefers other limits can recalculate with the open code: ', 'Ja, nach veröffentlichten Regeln: Gewichte von 0,3 bis 0,5 und 0,1 bis 0,3, Einschätzungen um bis zu 1 Punkt verschoben, strittige Werte in jeder belegten Lesart. Die Spanne zeigt, wo das Ergebnis mit diesen Annahmen landet. Wer andere Grenzen will, rechnet mit dem offenen Code nach: ')}
          <a className={link} href="/recompute.mjs" download>recompute.mjs</a>.
        </p>
      ),
      open: t('Other limits give another width. And if a starting value is wrong, the range does not necessarily notice.', 'Andere Grenzen geben eine andere Breite. Und ist ein Ausgangswert falsch, merkt die Spanne das nicht unbedingt.'),
    },
    {
      id: 'missing',
      q: t('“Whoever discloses nothing looks better.”', '„Wer nichts offenlegt, steht besser da.“'),
      a: <p>{t('A gap brings no points and costs none, and it is shown: the project page marks the criterion as unknown and says how many of the criteria that apply are known. If less than half is known in one group, the result counts as incomplete.', 'Eine Lücke bringt keine Punkte und kostet keine, und sie wird gezeigt: Die Projektseite kennzeichnet das Kriterium als unbekannt und sagt, wie viele der zutreffenden Kriterien bekannt sind. Ist in einer Gruppe weniger als die Hälfte bekannt, gilt das Ergebnis als unvollständig.')}</p>,
      open: t('The other criteria then weigh more, so a network with a gap is compared on fewer questions. B4 and C3 currently have no value for any of the eight networks, and A4 is unknown for Kaspa and Ethereum Classic.', 'Die anderen Kriterien wiegen dann mehr, ein Netz mit Lücke wird also an weniger Fragen gemessen. B4 und C3 haben derzeit bei keinem der acht Netze einen Wert, A4 ist bei Kaspa und Ethereum Classic unbekannt.'),
    },
    {
      id: 'a1-a2',
      q: t('“You count the same thing twice: how much power a few big ones hold.”', '„Ihr zählt dieselbe Sache zweimal: wie viel Macht bei wenigen Großen liegt.“'),
      a: <p>{t('This is about criteria A1 and A2. They ask two different questions: how many does it take for more than half, and how much do the five largest hold together. Where the sources allow two readings of the shares, both criteria always use the same one.', 'Gemeint sind die Kriterien A1 und A2. Sie stellen zwei verschiedene Fragen: Wie viele braucht es für mehr als die Hälfte, und wie viel halten die fünf größten zusammen. Lassen die Quellen zwei Lesarten der Anteile zu, nutzen beide Kriterien immer dieselbe.')}</p>,
      open: t('Both rest on the same shares. By the value shown, all eight networks currently fall into the lowest band of A1, and A1 counts names of pools: who stands behind a name is not always known.', 'Beide beruhen auf denselben Anteilen. Nach dem angezeigten Wert liegen bei A1 derzeit alle acht Netze in der untersten Stufe, und A1 zählt Poolnamen: Wer dahintersteht, ist nicht immer bekannt.'),
    },
    {
      id: 'rule-changes',
      q: t('“Just because a network changes its rules, nobody controls it.”', '„Nur weil ein Netz seine Regeln ändert, kontrolliert es noch lange keiner.“'),
      a: <p>{t('The rating does not claim that. Criterion B6 counts documented, dated changes that every operator has to follow to stay on the network. Who controls code and keys is rated separately, in B1 to B4.', 'Das behauptet die Bewertung auch nicht. Das Kriterium B6 zählt belegte, datierte Änderungen, denen jeder Betreiber folgen muss, um im Netz zu bleiben. Wer über Code und Schlüssel verfügt, bewerten B1 bis B4 getrennt.')}</p>,
      open: t('Widely agreed changes count too, while soft forks count for no network. B6 does not measure separately whether somebody could force a change against the will of the operators.', 'Auch breit beschlossene Änderungen zählen, Soft Forks dagegen bei keinem Netz. Ob jemand eine Änderung gegen den Willen der Betreiber durchsetzen könnte, misst B6 nicht gesondert.'),
    },
    {
      id: 'fairness-start',
      q: t('“Your Fairness looks at the start. What counts is who holds the coins today.”', '„Eure Fairness schaut auf den Start. Es zählt, wer die Coins heute hält.“'),
      a: (
        <>
          <p>{t('That describes correctly what is measured. C1 and C2 look at the first distribution: what went to insiders before the public start, and what demonstrably went to them at all. Neither measures what insiders hold today. For none of the eight networks is that known, and it is not estimated.', 'Das beschreibt richtig, was gemessen wird. C1 und C2 blicken auf die Erstverteilung: was vor dem öffentlichen Start an Insider ging und was überhaupt nachweislich an sie ging. Keines von beiden misst, was Insider heute halten. Das ist bei keinem der acht Netze bekannt und wird nicht geschätzt.')}</p>
          <p>
            {t('The start is counted because it can decide years later who controls a network. One documented case is Steem: according to a study, coins mined before the public start, about 20% of the supply, had been declared non-voting. After the company holding them was sold, all 20 top block producers were replaced within an hour on 2 March 2020, and a fork that excluded those coins followed (', 'Der Start zählt, weil er noch Jahre später darüber entscheiden kann, wer ein Netz kontrolliert. Ein belegter Fall ist Steem: Laut einer Studie waren vorab geschürfte Coins, rund 20 % der Menge, als nicht stimmberechtigt erklärt worden. Nach dem Verkauf der Firma, die sie hielt, wurden am 2. März 2020 binnen einer Stunde alle 20 obersten Blockproduzenten ersetzt, und es folgte eine Abspaltung ohne diese Coins (')}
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
      open: t('Single cases show that the start can matter, not that it usually does. A criterion for what insiders hold today is missing. C2 is called “Token Concentration” but counts what went to insiders, not what they hold now.', 'Einzelfälle zeigen, dass der Start entscheiden kann, nicht, dass er es meist tut. Ein Kriterium dafür, was Insider heute halten, fehlt. C2 heißt „Token Concentration“, zählt aber, was an Insider ging, nicht, was sie jetzt halten.'),
    },
    {
      id: 'pow-pos',
      q: t('“You are comparing apples with oranges: mining and staking are two different worlds.”', '„Ihr vergleicht Äpfel mit Birnen: Mining und Staking sind zwei verschiedene Welten.“'),
      a: <p>{t('This is not apples against oranges. Both are asked the same question: how many would have to team up to control the network? Only the place to look differs, mining pools at proof of work, deposited coins (stake) at proof of stake. Every network is marked with its kind. At proof of stake a second threshold goes into the range (more than one third).', 'Das sind nicht Äpfel und Birnen. Beide bekommen dieselbe Frage: Wie viele müssten sich zusammentun, um das Netz zu kontrollieren? Nur der Ort der Antwort ist verschieden, bei Proof of Work die Mining-Pools, bei Proof of Stake die hinterlegten Coins (Stake). An jedem Netz steht seine Art. Bei Proof of Stake geht eine zweite Schwelle (mehr als ein Drittel) in die Spanne ein.')}</p>,
      open: t('Only one of the eight networks is proof of stake, so the model does not support a general verdict on one method against the other.', 'Nur eines der acht Netze arbeitet mit Proof of Stake. Ein allgemeines Urteil über die eine oder andere Methode trägt das Modell deshalb nicht.'),
    },
    {
      id: 'data',
      q: t('“Some of your data is old, and not every network is measured the same way.”', '„Eure Daten sind teils alt und nicht bei allen gleich gemessen.“'),
      a: <p>{t('Every value carries its date and source. Some are measured daily, for example the mining pools of Bitcoin and Litecoin.', 'Zu jedem Wert gehören Stand und Quelle. Manche werden täglich gemessen, etwa die Mining-Pools von Bitcoin und Litecoin.')}</p>,
      open: t('Other values are entered by hand, some are older, and not all networks are measured the same way. For Ethereum and Kaspa, B2 rests on a sample (12 of 1,005 and 50 of 119 merges read).', 'Andere Werte sind von Hand eingetragen, manche sind älter, und nicht alle Netze werden gleich gemessen. Bei Ethereum und Kaspa beruht B2 auf einer Stichprobe (12 von 1.005 und 50 von 119 Übernahmen gelesen).'),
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
      q: t('“Four versions in three days. You keep turning the knobs until it fits.”', '„Vier Versionen in drei Tagen. Ihr dreht, bis es passt.“'),
      a: (
        <p>
          {t('The model was improved because there was more to learn. What counts is whether it gets better, not how fast. Every version has a date and a reason, and 1.0, 1.1 and 1.2 stay readable and can be recalculated. The step to 1.2 on 27 December 2026 moved ranges in both directions: Bitcoin and Monero down, Kaspa and Bitcoin Cash up. The step to 1.3 a day later followed a test with counterexamples and moved nearly all ranges down by 0.1, Bitcoin included. ', 'Das Modell wurde nachgebessert, weil es dazuzulernen gab. Es zählt, ob es besser wird, nicht wie schnell. Jede Version hat Datum und Grund, 1.0, 1.1 und 1.2 bleiben abrufbar und nachrechenbar. Der Schritt zu 1.2 am 27. Dezember 2026 hat Spannen in beide Richtungen bewegt: Bitcoin und Monero nach unten, Kaspa und Bitcoin Cash nach oben. Der Schritt zu 1.3 einen Tag später folgte auf eine Prüfung mit Gegenbeispielen und hat fast alle Spannen um 0,1 gesenkt, auch die von Bitcoin. ')}
          {own('/methodology', t('Versions and reasons', 'Versionen und Gründe'))}
        </p>
      ),
      open: t('A model that changes this fast is not finished.', 'Ein Modell, das sich so schnell ändert, ist nicht fertig.'),
    },
    {
      id: 'review',
      q: t('“Nobody independent has reviewed this.”', '„Das hat niemand Unabhängiges geprüft.“'),
      a: (
        <p>
          {t('Anyone can check it, without asking: inputs and rules are open in ', 'Jeder kann es prüfen, ohne zu fragen: Eingangswerte und Regeln liegen offen in ')}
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
        {t('The strongest objections to this approach and to model 1.3, each with the answer and what stays open. Every objection has its own link.', 'Die stärksten Einwände gegen den Ansatz und gegen das Modell 1.3, jeweils mit der Antwort und dem, was offen bleibt. Jeder Einwand hat seinen eigenen Link.')}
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
