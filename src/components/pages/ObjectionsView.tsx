/** Objections to the approach and to model 1.1, each with an answer. Where an objection holds, the page says so. */
import Link from 'next/link';
import { localePath, type Lang } from '@/lib/i18n';
import { RUNS } from '@/lib/framework/range';

/** Largest move of a range end when one criterion is left out (checked in tests/objections.test.mjs). */
export const LEFT_OUT = 0.6;

type Verdict = 'yes' | 'partly';

interface Objection {
  id: string;
  verdict: Verdict;
  q: string;
  a: React.ReactNode;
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
      verdict: 'yes',
      q: t('“Temperature is one quantity. Decentralization is many things.”', '„Temperatur ist eine Größe. Dezentralisierung besteht aus vielen.“'),
      a: (
        <>
          <p>{t('That is why all 14 criteria stay visible one by one, and three partial scores next to the total.', 'Deshalb bleiben alle 14 Kriterien einzeln sichtbar, dazu drei Teilwerte neben der Gesamtnote.')}</p>
          <p>
            {t('A total combines them by a formula, much as the “feels like” temperature combines air temperature and humidity into one number (', 'Die Gesamtnote fasst sie nach einer Formel zusammen, so wie die gefühlte Temperatur Lufttemperatur und Luftfeuchte zu einer Zahl verbindet (')}
            {ext('https://www.weather.gov/ama/heatindex', t('US National Weather Service', 'US-Wetterdienst'))}
            {t('). Somebody chose that formula too. What matters is that it is in the open.', '). Auch diese Formel hat jemand festgelegt. Entscheidend ist, dass sie offenliegt.')}
          </p>
        </>
      ),
    },
    {
      id: 'measure-only',
      verdict: 'partly',
      q: t('“Measure, but do not rate. A score can be attacked.”', '„Messen ja, bewerten nein. Ein Score ist angreifbar.“'),
      a: (
        <>
          <p>{t('A coefficient is a score too. Even for the Nakamoto coefficient somebody sets the threshold: more than one third or more than half. With the same data, that choice changes the number.', 'Ein Koeffizient ist auch ein Score. Schon beim Nakamoto-Koeffizienten legt jemand die Schwelle fest: mehr als ein Drittel oder mehr als die Hälfte. Bei gleichen Daten ändert diese Wahl die Zahl.')}</p>
          <p>{t('It is true that a score can be attacked: it claims something. For the same reason it can be checked and corrected.', 'Richtig ist: Ein Score ist angreifbar, weil er etwas behauptet. Genau deshalb lässt er sich prüfen und korrigieren.')}</p>
        </>
      ),
    },
    {
      id: 'weights',
      verdict: 'partly',
      q: t('“The weights are arbitrary. You mix 14 things as you like.”', '„Die Gewichte sind willkürlich. Ihr mischt 14 Dinge, wie es euch passt.“'),
      a: (
        <>
          <p>{t(`The weights are a choice. So the score is calculated ${num(RUNS)} times with other weights (Chain and Control 0.3 to 0.5, Fairness 0.1 to 0.3), other scales and shifted judgements, and shown as a range.`, `Die Gewichte sind eine Festlegung. Deshalb wird ${num(RUNS)}-mal mit anderen Gewichten (Chain und Control 0,3 bis 0,5, Fairness 0,1 bis 0,3), anderen Stufen und verschobenen Einschätzungen gerechnet und eine Spanne gezeigt.`)}</p>
          <p>
            {t('Anyone who prefers another mix of Chain, Control and Fairness can set it in the ', 'Wer Chain, Control und Fairness anders gewichten will, stellt das im ')}
            {own('/finder', 'Finder')}
            {t('. Within each of the three, the criteria count equally; that cannot be changed on the site, only in the open code.', ' selbst ein. Innerhalb der drei zählen die Kriterien gleich viel; das lässt sich nicht auf der Seite ändern, nur im offenen Code.')}
          </p>
        </>
      ),
    },
    {
      id: 'precision',
      verdict: 'partly',
      q: t('“A number pretends to be more exact than the matter is.”', '„Eine Zahl täuscht eine Genauigkeit vor, die es nicht gibt.“'),
      a: <p>{t('A single number with a decimal does. That is why every network gets a range and no place in a ranking.', 'Eine einzelne Kommazahl tut das. Deshalb bekommt jedes Netz eine Spanne und keinen Platz in einer Rangliste.')}</p>,
    },
  ];

  const model: Objection[] = [
    {
      id: 'selection',
      verdict: 'yes',
      q: t('“Whoever picks the criteria picks the result.”', '„Wer die Kriterien auswählt, bestimmt das Ergebnis.“'),
      a: (
        <>
          <p>{t(`The ${num(RUNS)} runs vary weights, scales and judgements, not the choice of criteria. Leaving out a single criterion moves an end of a range by up to ${num(LEFT_OUT)} points.`, `Die ${num(RUNS)} Durchläufe verändern Gewichte, Stufen und Einschätzungen, nicht die Auswahl der Kriterien. Lässt man ein einzelnes Kriterium weg, verschiebt sich ein Ende einer Spanne um bis zu ${num(LEFT_OUT)} Punkte.`)}</p>
          <p>{t('Which criteria count and why is on the ', 'Welche Kriterien zählen und warum, steht in der ')}{own('/methodology', t('methodology page', 'Methodik'))}.</p>
        </>
      ),
    },
    {
      id: 'one-rater',
      verdict: 'yes',
      q: t('“B1 to B3 and C2 are the opinion of one person.”', '„B1 bis B3 und C2 sind die Meinung einer einzigen Person.“'),
      a: (
        <>
          <p>{t('No second rater has checked them yet. Each of these values is published with its reasoning and sources, and B1 to B3 are moved by up to 1 point in the range calculation.', 'Ein zweiter Bewerter hat sie noch nicht geprüft. Jeder dieser Werte steht mit Begründung und Quelle auf der Seite, und B1 bis B3 werden in der Spannenrechnung um bis zu 1 Punkt verschoben.')}</p>
          <p>{t('A better source or a mistake: ', 'Bessere Quelle oder Fehler: ')}{ext('https://github.com/maxim91136/notsodefi/issues', t('open an issue', 'Issue öffnen'))}.</p>
        </>
      ),
    },
    {
      id: 'not-uncertainty',
      verdict: 'yes',
      q: t('“The range is not a measurement uncertainty.”', '„Die Spanne ist keine Messunsicherheit.“'),
      a: <p>{t('It shows how the result reacts to other settings and to some disputed inputs. It does not cover every error in the raw data.', 'Sie zeigt, wie das Ergebnis auf andere Einstellungen und einige strittige Werte reagiert. Fehler in den Rohdaten deckt sie nicht vollständig ab.')}</p>,
    },
    {
      id: 'missing',
      verdict: 'yes',
      q: t('“What is unknown costs no points.”', '„Was unbekannt ist, kostet keine Punkte.“'),
      a: <p>{t('A criterion without a value (N/A) drops out of the average, so the others weigh more. That applies where a lever does not exist and also where there is no reliable source. B4 and C3 currently have no value for any of the eight networks.', 'Ein Kriterium ohne Wert (k. A.) fällt aus dem Durchschnitt, die anderen wiegen dadurch mehr. Das gilt, wo es einen Hebel nicht gibt, und auch, wo eine verlässliche Quelle fehlt. B4 und C3 haben derzeit bei keinem der acht Netze einen Wert.')}</p>,
    },
    {
      id: 'a1-a2',
      verdict: 'partly',
      q: t('“A1 and A2 count the same shares twice, and A1 hardly separates anything.”', '„A1 und A2 zählen dieselben Anteile doppelt, und A1 unterscheidet kaum.“'),
      a: <p>{t('Both read the same shares and ask different questions: how many does it take for more than half, and how much do the five largest hold. It is true that all eight networks currently fall into the lowest band of A1.', 'Beide lesen dieselben Anteile und stellen verschiedene Fragen: Wie viele braucht es für mehr als die Hälfte, und wie viel halten die fünf größten zusammen. Richtig ist, dass bei A1 derzeit alle acht Netze in der untersten Stufe liegen.')}</p>,
    },
    {
      id: 'rule-changes',
      verdict: 'partly',
      q: t('“A rule change does not prove that somebody is in control.”', '„Eine Regeländerung beweist noch nicht, dass jemand die Kontrolle hat.“'),
      a: <p>{t('B6 counts changes that every operator has to follow to stay on the network, also widely agreed ones. It does not measure separately whether somebody could force a change against the will of the operators.', 'B6 zählt Änderungen, denen jeder Betreiber folgen muss, um im Netz zu bleiben, auch breit beschlossene. Ob jemand eine Änderung gegen den Willen der Betreiber durchsetzen könnte, misst B6 nicht gesondert.')}</p>,
    },
    {
      id: 'pow-pos',
      verdict: 'partly',
      q: t('“Proof of work and proof of stake cannot be compared.”', '„Proof of Work und Proof of Stake lassen sich nicht vergleichen.“'),
      a: <p>{t('The question of who decides can be asked of both. At proof of stake a second threshold goes into the range (more than one third). Only one of the eight networks is proof of stake, so the model does not support a general verdict on one method against the other.', 'Die Frage, wer entscheidet, lässt sich an beide stellen. Bei Proof of Stake geht eine zweite Schwelle (mehr als ein Drittel) in die Spanne ein. Nur eines der acht Netze arbeitet mit Proof of Stake, ein allgemeines Urteil über die eine oder andere Methode trägt das Modell deshalb nicht.')}</p>,
    },
    {
      id: 'data',
      verdict: 'yes',
      q: t('“The data is of different age and measured in different ways.”', '„Die Daten sind verschieden alt und verschieden gemessen.“'),
      a: <p>{t('Some values are measured daily, for example the mining pools of Bitcoin and Litecoin. Others are entered by hand with a date and a source. The date belongs to every value.', 'Manche Werte werden täglich gemessen, etwa die Mining-Pools von Bitcoin und Litecoin. Andere sind von Hand mit Datum und Quelle eingetragen. Zu jedem Wert gehört sein Stand.')}</p>,
    },
    {
      id: 'author',
      verdict: 'partly',
      q: t('“Whoever writes the rules can steer the outcome.”', '„Wer die Regeln schreibt, kann das Ergebnis lenken.“'),
      a: (
        <p>
          {t('One person set the rules. They are public and versioned, a change comes only as a new version with a date and a reason, and earlier results stay readable. Anyone can ', 'Die Regeln hat eine Person festgelegt. Sie sind öffentlich und haben Versionen, eine Änderung kommt nur als neue Version mit Datum und Begründung, frühere Ergebnisse bleiben einsehbar. ')}
          {de ? <>Jeder kann alles {own('/methodology', 'selbst nachrechnen')}.</> : <>{own('/methodology', 'recalculate it all')}.</>}
        </p>
      ),
    },
    {
      id: 'review',
      verdict: 'yes',
      q: t('“Nobody independent has reviewed this.”', '„Das hat niemand Unabhängiges geprüft.“'),
      a: (
        <p>
          {t('There has been no independent review or peer review. Inputs and rules are open: ', 'Ein unabhängiges Gutachten oder Peer-Review gibt es nicht. Eingangswerte und Regeln liegen offen: ')}
          <a className={link} href="/scores.json">scores.json</a>{', '}
          <a className={link} href="/recompute.mjs" download>recompute.mjs</a>.
        </p>
      ),
    },
  ];

  const group = (id: string, title: string, list: Objection[]) => (
    <section aria-labelledby={id} className="mt-12">
      <h2 id={id} className="text-[clamp(1.9rem,3.2vw,2.6rem)] leading-tight text-white">{title}</h2>
      <ul className="mt-2">
        {list.map((o) => (
          <li key={o.id} id={o.id} className="scroll-mt-20 border-t border-white/15 py-6">
            <p className={`font-mono text-xs uppercase tracking-[0.18em] ${o.verdict === 'yes' ? 'text-[#e8a07a]' : 'text-[#e8b85a]'}`}>
              {o.verdict === 'yes' ? t('Holds', 'Trifft zu') : t('Holds in part', 'Trifft teilweise zu')}
            </p>
            <h3 className="mt-2 text-[19px] sm:text-xl leading-snug text-white">{o.q}</h3>
            <div className="mt-3 space-y-3 leading-relaxed text-[#d9c9a8]">{o.a}</div>
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-8">
      <h1>{t('Objections and answers', 'Einwände und Antworten')}</h1>
      <p className="text-[17px] leading-relaxed text-white/70">
        {t('The strongest objections to this approach and to model 1.1, each with an answer. Where an objection holds, the page says so.', 'Die stärksten Einwände gegen den Ansatz und gegen das Modell 1.1, jeweils mit Antwort. Wo ein Einwand zutrifft, steht das dabei.')}
      </p>

      <section aria-labelledby="scale" className="safe mt-8 p-5 sm:p-7">
        <h2 id="scale" className="text-[clamp(1.9rem,3.2vw,2.6rem)] leading-tight text-white">{t('Without a scale, what is the statement?', 'Ohne Skala: Welche Aussage bleibt?')}</h2>
        <div className="mt-4 space-y-4 leading-relaxed text-[#e1d2b3]">
          <p>{t('Measuring how decentralized something is needs a scale, just like temperature. Without one, “warmer” or “colder” is all there is. The thermoscope, the forerunner of the thermometer, could do that and no more.', 'Wer messen will, wie dezentral etwas ist, braucht eine Skala, genau wie bei der Temperatur. Ohne sie bleibt nur „wärmer“ oder „kälter“. Das Thermoskop, der Vorläufer des Thermometers, konnte genau das und nicht mehr.')}</p>
          <p>{t('But “warmer” is already a judgement, only a rough one. So is “network A is more decentralized than network B”. A scale does not add the judgement. It makes it precise and open to checking.', 'Aber schon „wärmer“ ist ein Urteil, nur ein ungenaues. „Netz A ist dezentraler als Netz B“ ist es auch. Die Skala fügt die Wertung nicht hinzu. Sie macht sie genau und nachprüfbar.')}</p>
          <p>
            {t('The scales of temperature were set by people too: Fahrenheit in 1724, Celsius in the 1740s, who at first put boiling at 0 and freezing at 100 (', 'Auch die Temperaturskalen haben Menschen festgelegt: Fahrenheit 1724, Celsius in den 1740er-Jahren, bei ihm lag der Siedepunkt anfangs bei 0 und der Gefrierpunkt bei 100 (')}
            {ext('https://www.nist.gov/node/1338291', 'NIST')}).
          </p>
        </div>
        <p className="mt-5 border-l-[3px] border-[#e8b85a] pl-4 font-display text-[24px] leading-snug text-[#ffe2a0]">
          {t('A coefficient is a score too. The only difference is whether the judgement is admitted.', 'Ein Koeffizient ist auch ein Score. Der Unterschied ist nur, ob man die Wertung zugibt.')}
        </p>
      </section>

      {group('approach', t('Against the approach', 'Gegen den Ansatz'), approach)}
      {group('model', t('Against the model', 'Gegen das Modell'), model)}
    </div>
  );
}
