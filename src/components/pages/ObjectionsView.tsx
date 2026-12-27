/** Objections to the approach and to model 1.2: the answer first, then what stays open. Every objection has its own link. */
import Link from 'next/link';
import { localePath, type Lang } from '@/lib/i18n';
import { CopyLink } from '@/components/ui/CopyLink';
import { RUNS } from '@/lib/framework/range';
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

  const approach: Objection[] = [
    {
      id: 'one-quantity',
      q: t('“Temperature is one quantity. Decentralization is many things.”', '„Temperatur ist eine Größe. Dezentralisierung besteht aus vielen.“'),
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
      q: t('“Measure, but do not rate. A score can be attacked.”', '„Messen ja, bewerten nein. Ein Score ist angreifbar.“'),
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
      q: t('“A number pretends to be more exact than the matter is.”', '„Eine Zahl täuscht eine Genauigkeit vor, die es nicht gibt.“'),
      a: <p>{t('That is why there is no single number here: every network gets a range and no place in a ranking.', 'Deshalb steht hier keine einzelne Zahl: Jedes Netz bekommt eine Spanne und keinen Platz in einer Rangliste.')}</p>,
      open: t('For a single number with a decimal the objection is right. The range, too, is the result of a model, not a reading from nature.', 'Für eine einzelne Kommazahl stimmt der Einwand. Auch die Spanne ist das Ergebnis eines Modells, kein Messwert aus der Natur.'),
    },
  ];

  const model: Objection[] = [
    {
      id: 'ten',
      q: t('“Can a network get a 10 at all?”', '„Kann ein Netz überhaupt eine 10 bekommen?“'),
      a: (
        <p>
          {t(`No. The human factor is always there: people write the code and merge it. The 10 is the upper end of the scale, much as absolute zero is the lower end of temperature: never reached, and yet part of the scale. With every criterion known, the rules allow at most ${num(Math.round(maxTotal() * 10) / 10)}. `, `Nein. Der Faktor Mensch ist immer dabei: Menschen schreiben den Code und übernehmen ihn. Die 10 ist das obere Ende der Skala, so wie der absolute Nullpunkt das untere Ende der Temperatur ist: nie erreicht, und doch Teil der Skala. Sind alle Kriterien bekannt, lassen die Regeln höchstens ${num(Math.round(maxTotal() * 10) / 10)} zu. `)}
          {own('/methodology#ten', t('How this is calculated', 'So ist das gerechnet'))}
        </p>
      ),
      open: t('Where the limits of B2, B3 and A3 lie is a setting of the model. Only that a limit below 10 follows from people being involved is the idea behind it.', 'Wo genau die Grenzen bei B2, B3 und A3 liegen, ist eine Festlegung des Modells. Der Gedanke dahinter ist nur, dass mit Menschen die volle Zahl nicht erreicht wird.'),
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
      id: 'one-rater',
      q: t('“B1 to B3 and C2 are the opinion of one person.”', '„B1 bis B3 und C2 sind die Meinung einer einzigen Person.“'),
      a: (
        <p>
          {t('B1 to B3 are counted by fixed rules: three levers, people who merge, name and website. For C2 only what demonstrably went to insiders counts. Every value is published with its reasoning and sources, so anyone can contradict it with evidence: ', 'B1 bis B3 werden nach festen Regeln gezählt: drei Hebel, Personen, die Code übernehmen, Name und Hauptseite. Bei C2 zählt nur, was nachweislich an Insider ging. Jeder Wert steht mit Begründung und Quelle auf der Seite, jeder kann ihm mit Belegen widersprechen: ')}
          {ext('https://github.com/maxim91136/notsodefi/issues', t('open an issue', 'Issue öffnen'))}
          {t('. In the range calculation B1 to B3 are moved by up to 1 point.', '. In der Spannenrechnung werden B1 bis B3 um bis zu 1 Punkt verschoben.')}
        </p>
      ),
      open: t('One person applied the rules. Whether a lever is held in full or only in part stays a judgement, and B2 counts who pressed the merge button, not who decided. No second rater has checked the values yet.', 'Angewendet hat die Regeln eine Person. Ob ein Hebel ganz oder nur teilweise in einer Hand liegt, bleibt ein Urteil, und B2 zählt, wer den Knopf zum Übernehmen drückte, nicht, wer entschied. Ein zweiter Bewerter hat die Werte noch nicht geprüft.'),
    },
    {
      id: 'not-uncertainty',
      q: t('“The range is not a measurement uncertainty.”', '„Die Spanne ist keine Messunsicherheit.“'),
      a: <p>{t('It does not claim to be one. It shows how much the result depends on settings that reasonable people would make differently, and on some disputed inputs.', 'Sie will auch keine sein. Sie zeigt, wie stark das Ergebnis an Einstellungen hängt, die man vertretbar auch anders wählen kann, und an einigen strittigen Werten.')}</p>,
      open: t('It does not cover every error in the raw data.', 'Fehler in den Rohdaten deckt sie nicht vollständig ab.'),
    },
    {
      id: 'missing',
      q: t('“What is unknown costs no points.”', '„Was unbekannt ist, kostet keine Punkte.“'),
      a: <p>{t('That is right, and it brings none either. A gap in the data says nothing about the network, so the criterion is not counted. The project page marks it as unknown and says how many of the criteria that apply are known. “Does not apply” needs a source that shows the lever does not exist.', 'Das stimmt, und es bringt auch keine. Eine Datenlücke sagt nichts über das Netz aus, deshalb zählt das Kriterium nicht mit. Die Projektseite kennzeichnet es als unbekannt und sagt, wie viele der zutreffenden Kriterien bekannt sind. „Trifft nicht zu“ braucht eine Quelle, die zeigt, dass es den Hebel nicht gibt.')}</p>,
      open: t('The other criteria then weigh more, so a network with a gap is compared on fewer questions. B4 and C3 currently have no value for any of the eight networks.', 'Die anderen Kriterien wiegen dann mehr, ein Netz mit Lücke wird also an weniger Fragen gemessen. B4 und C3 haben derzeit bei keinem der acht Netze einen Wert.'),
    },
    {
      id: 'a1-a2',
      q: t('“A1 and A2 count the same shares twice, and A1 hardly separates anything.”', '„A1 und A2 zählen dieselben Anteile doppelt, und A1 unterscheidet kaum.“'),
      a: <p>{t('They ask two different questions: how many does it take for more than half, and how much do the five largest hold together. Where the sources allow two readings of the shares, both criteria always use the same one.', 'Sie stellen zwei verschiedene Fragen: Wie viele braucht es für mehr als die Hälfte, und wie viel halten die fünf größten zusammen. Lassen die Quellen zwei Lesarten der Anteile zu, nutzen beide Kriterien immer dieselbe.')}</p>,
      open: t('Both rest on the same shares. All eight networks currently fall into the lowest band of A1, and A1 counts names of pools: who stands behind a name is not always known.', 'Beide beruhen auf denselben Anteilen. Bei A1 liegen derzeit alle acht Netze in der untersten Stufe, und A1 zählt Poolnamen: Wer dahintersteht, ist nicht immer bekannt.'),
    },
    {
      id: 'rule-changes',
      q: t('“A rule change does not prove that somebody is in control.”', '„Eine Regeländerung beweist noch nicht, dass jemand die Kontrolle hat.“'),
      a: <p>{t('B6 does not claim that. It counts documented, dated changes that every operator has to follow to stay on the network. Who controls code and keys is rated separately, in B1 to B4.', 'Das behauptet B6 auch nicht. Es zählt belegte, datierte Änderungen, denen jeder Betreiber folgen muss, um im Netz zu bleiben. Wer über Code und Schlüssel verfügt, bewerten B1 bis B4 getrennt.')}</p>,
      open: t('Widely agreed changes count too, while soft forks count for no network. B6 does not measure separately whether somebody could force a change against the will of the operators.', 'Auch breit beschlossene Änderungen zählen, Soft Forks dagegen bei keinem Netz. Ob jemand eine Änderung gegen den Willen der Betreiber durchsetzen könnte, misst B6 nicht gesondert.'),
    },
    {
      id: 'pow-pos',
      q: t('“Proof of work and proof of stake cannot be compared.”', '„Proof of Work und Proof of Stake lassen sich nicht vergleichen.“'),
      a: <p>{t('This is not apples against oranges. Both are asked the same question: how many would have to team up to control the network? Only the place to look differs, mining pools at proof of work, deposited coins (stake) at proof of stake. Every network is marked with its kind. At proof of stake a second threshold goes into the range (more than one third).', 'Das sind nicht Äpfel und Birnen. Beide bekommen dieselbe Frage: Wie viele müssten sich zusammentun, um das Netz zu kontrollieren? Nur der Ort der Antwort ist verschieden, bei Proof of Work die Mining-Pools, bei Proof of Stake die hinterlegten Coins (Stake). An jedem Netz steht seine Art. Bei Proof of Stake geht eine zweite Schwelle (mehr als ein Drittel) in die Spanne ein.')}</p>,
      open: t('Only one of the eight networks is proof of stake, so the model does not support a general verdict on one method against the other.', 'Nur eines der acht Netze arbeitet mit Proof of Stake. Ein allgemeines Urteil über die eine oder andere Methode trägt das Modell deshalb nicht.'),
    },
    {
      id: 'data',
      q: t('“The data is of different age and measured in different ways.”', '„Die Daten sind verschieden alt und verschieden gemessen.“'),
      a: <p>{t('Every value carries its date and source. Some are measured daily, for example the mining pools of Bitcoin and Litecoin.', 'Zu jedem Wert gehören Stand und Quelle. Manche werden täglich gemessen, etwa die Mining-Pools von Bitcoin und Litecoin.')}</p>,
      open: t('Other values are entered by hand, some are older, and not all networks are measured the same way.', 'Andere Werte sind von Hand eingetragen, manche sind älter, und nicht alle Netze werden gleich gemessen.'),
    },
    {
      id: 'author',
      q: t('“Whoever writes the rules can steer the outcome.”', '„Wer die Regeln schreibt, kann das Ergebnis lenken.“'),
      a: (
        <p>
          {t('The rules are public and versioned. A change comes only as a new version with a date and a reason, and earlier results stay readable. Anyone can ', 'Die Regeln sind öffentlich und haben Versionen. Eine Änderung kommt nur als neue Version mit Datum und Begründung, frühere Ergebnisse bleiben einsehbar. ')}
          {de ? <>Jeder kann alles {own('/methodology', 'selbst nachrechnen')}.</> : <>{own('/methodology', 'recalculate it all')}.</>}
        </p>
      ),
      open: t('One person set the rules.', 'Die Regeln hat eine Person festgelegt.'),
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
        {t('The strongest objections to this approach and to model 1.2, each with the answer and what stays open. Every objection has its own link.', 'Die stärksten Einwände gegen den Ansatz und gegen das Modell 1.2, jeweils mit der Antwort und dem, was offen bleibt. Jeder Einwand hat seinen eigenen Link.')}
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
