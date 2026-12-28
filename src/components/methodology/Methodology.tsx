// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/** The methodology page of the current model. Rules are written here; values, points, examples and ranges come from the data. */
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Cite } from '@/components/missing';
import { RangeChart } from '@/components/scores/RangeChart';
import { RULES_DATE } from '@/components/scores/ModelStatus';
import { Collapse } from '@/components/ui';
import { getAllCriteria, getScoreFromMapping, isBounds, pointsOf } from '@/lib/framework';
import type { Criterion } from '@/lib/framework';
import { CLEAR, RUNS, SEED, WINDOW_START } from '@/lib/framework/range';
import { evidenceFor, basisOf } from '@/lib/data/evidence';
import { projects } from '@/lib/data/projects';
import { byRange, lead, ratings, secondReadings } from '@/lib/data/ranges';
import { unitOf } from '@/lib/calculator';
import { localizeCriterion } from '@/lib/i18n/de-framework';
import { fmt1, localePath, type Lang } from '@/lib/i18n';
import { fmtRange } from '@/lib/range-format';
import { formatDate } from '@/lib/utils/formatting';
import { maxPoints, maxTotal } from '@/lib/framework/maximum';
import { CRITERIA_TEXT } from './criteria-text';
import { BandTable, bandsOf, link, num } from './shared';
import { CHANGES_13 } from './changes';
import { bySlug } from '@/lib/archive';

const CATEGORY = {
  chain: { en: 'Chain: the running network', de: 'Chain: das laufende Netz' },
  control: { en: 'Control: who can steer', de: 'Control: wer steuern kann' },
  fairness: { en: 'Fairness: start and distribution', de: 'Fairness: Start und Verteilung' },
} as const;

const BASIS = {
  measured: { en: 'measured', de: 'gemessen' },
  documented: { en: 'documented', de: 'belegt' },
  judgement: { en: 'judgement', de: 'Einschätzung' },
  na: { en: 'does not apply', de: 'trifft nicht zu' },
  unknown: { en: 'unknown', de: 'unbekannt' },
} as const;

const rawOf = (projectId: string, id: string) => projects.find((p) => p.id === projectId)!.scores.criterionScores.find((c) => c.criterionId === id)!;

/** The calculation from value to points for one network, written out. */
function Example({ lang, c }: { lang: Lang; c: Criterion }) {
  const de = lang === 'de';
  const rated = projects
    .map((p) => ({ name: p.name, value: rawOf(p.id, c.id).rawValue }))
    .filter((x): x is { name: string; value: number } => typeof x.value === 'number');
  const bounded = projects
    .map((p) => ({ name: p.name, value: rawOf(p.id, c.id).rawValue }))
    .flatMap((x) => (isBounds(x.value) ? [{ name: x.name, value: x.value }] : []));
  const boundsLines = bounded.map((x) => (
    <li key={x.name}>
      {x.name}: {de ? 'nur Grenzen belegt' : 'only bounds documented'} ({x.value.map((v) => num(lang, v)).join(' / ')}) → <strong>{fmt1(lang, pointsOf(x.value, c)!)} {de ? 'Punkte' : 'points'}</strong>
      <span className="text-white/55"> ({de ? 'Mittel aus' : 'average of'} {x.value.map((v) => fmt1(lang, getScoreFromMapping(v, c.mappings))).join(' / ')})</span>
    </li>
  ));
  if (rated.length === 0) {
    return bounded.length ? <ul className="list-disc space-y-1 pl-6">{boundsLines}</ul> : <p>{de ? 'Bei keinem der acht Netze gibt es hier einen Wert, deshalb gibt es kein Beispiel.' : 'None of the eight networks has a value here, so there is no example.'}</p>;
  }
  // Bitcoin first as the familiar case; then the network that differs most from it.
  const first = rated.find((x) => x.name === 'Bitcoin') ?? rated[0];
  const points = (v: number) => getScoreFromMapping(v, c.mappings);
  const other = [...rated].sort((a, b) => Math.abs(points(b.value) - points(first.value)) - Math.abs(points(a.value) - points(first.value)))[0];
  const line = (x: { name: string; value: number }) => {
    const bands = bandsOf(c.mappings);
    const b = [...bands].reverse().find((y) => x.value >= y.from) ?? bands[0];
    const [a, z = a] = b.points;
    const n = (v: number) => num(lang, v);
    const sliding = b.below !== null && a !== z && x.value < b.below;
    return (
      <li key={x.name}>
        {x.name}: {de ? 'Wert' : 'value'} {n(x.value)} → <strong>{fmt1(lang, points(x.value))} {de ? 'Punkte' : 'points'}</strong>
        {sliding && <span className="text-white/55"> ({n(a)} + ({n(x.value)} − {n(b.from)}) / ({n(b.below!)} − {n(b.from)}) × ({n(z)} − {n(a)}))</span>}
      </li>
    );
  };
  return (
    <ul className="list-disc space-y-1 pl-6">
      {line(first)}
      {other.name !== first.name && points(other.value) !== points(first.value) && line(other)}
      {boundsLines}
    </ul>
  );
}

function CriterionBlock({ lang, base }: { lang: Lang; base: Criterion }) {
  const de = lang === 'de';
  const c = localizeCriterion(base, lang);
  const text = CRITERIA_TEXT[lang][c.id];
  const h = 'pt-2 font-semibold text-white';
  return (
    <Collapse title={`${c.id} ${c.name}`} hint={text.asks} className="scroll-mt-20">
      <div id={c.id} className="space-y-3">
        <h4 className={h}>{de ? 'So wird gezählt' : 'How it is counted'}</h4>
        <ul className="list-disc space-y-1 pl-6">{text.counted.map((t) => <li key={t}>{t}</li>)}</ul>
        <h4 className={h}>{de ? 'Vom Wert zu den Punkten' : 'From value to points'}</h4>
        <BandTable lang={lang} bands={bandsOf(base.mappings)} unit={unitOf(c.id, lang)} />
        <h4 className={h}>{de ? 'Warum so' : 'Why'}</h4>
        <p>{text.why}</p>
        <h4 className={h}>{de ? 'Beispiel' : 'Example'}</h4>
        <Example lang={lang} c={base} />
        <h4 className={h}>{de ? 'Was offen bleibt' : 'What stays open'}</h4>
        <p>{text.open}</p>
      </div>
    </Collapse>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="mt-12 scroll-mt-20 space-y-4 text-white/80">
      <h2 id={`${id}-h`} className="text-[clamp(1.7rem,3vw,2.4rem)] leading-tight text-white">{title}</h2>
      {children}
    </section>
  );
}

export function Methodology({ lang }: { lang: Lang }) {
  const de = lang === 'de';
  const t = (en: string, d: string) => (de ? d : en);
  const criteria = getAllCriteria();
  const href = (p: string) => localePath(lang, p);
  const btc = projects.find((p) => p.id === 'bitcoin')!;
  const btcRange = ratings().bitcoin;
  const s = btc.scores;
  const top = lead();
  const contents: [string, string][] = [
    ['short', t('In short', 'Kurz gesagt')],
    ['terms', t('Terms', 'Begriffe')],
    ['example', t('One network step by step', 'Ein Netz Schritt für Schritt')],
    ['criteria', t('The 14 criteria', 'Die 14 Kriterien')],
    ['rules', t('Rules that apply everywhere', 'Regeln, die überall gelten')],
    ['range', t('The range', 'Die Spanne')],
    ['changes', t('What 1.3 changes', 'Was 1.3 ändert')],
    ['weights', t('Why these weights', 'Warum diese Gewichte')],
    ['limits', t('What this does not show', 'Was das nicht zeigt')],
    ['versions', t('Versions', 'Versionen')],
  ];
  const rules: [string, string, string, string][] = [
    ['Every value has a reason and a date.', 'Numbers also have a source. The project page shows all 14, and the score is calculated from exactly these entries.', 'Jeder Wert hat Grund und Stand.', 'Zahlen haben auch eine Quelle. Die Projektseite zeigt alle 14, und genau aus diesen Einträgen wird gerechnet.'],
    ['Three kinds of values.', 'Measured (counts and shares), documented (dated events and allocations) and judgement. So a reader sees how much rests on an opinion.', 'Drei Arten von Werten.', 'Gemessen (Zahlen und Anteile), belegt (datierte Ereignisse und Zuteilungen) und Einschätzung. So ist zu sehen, wie viel an einem Urteil hängt.'],
    ['Three states.', 'A criterion has a value, does not apply or is unknown. “Does not apply” needs a source that shows that the thing asked about does not exist, such as a key. “Unknown” means that no reliable source was found. “N/A” used to mix the two.', 'Drei Zustände.', 'Ein Kriterium hat einen Wert, trifft nicht zu oder ist unbekannt. „Trifft nicht zu“ braucht eine Quelle, die zeigt, dass es das Gefragte nicht gibt, etwa keinen Schlüssel. „Unbekannt“ heißt, dass keine verlässliche Quelle gefunden wurde. „k. A.“ vermischte bisher beides.'],
    ['What is unknown is not counted.', 'It brings no points and costs none: the criterion is left out of the average, and the others of that group weigh more. It stays visible, because a gap in the data says nothing about the network, in either direction. Where “nothing found” is itself a value (B5, C1), the criterion says so.', 'Unbekanntes zählt nicht mit.', 'Es bringt keine Punkte und kostet keine: Das Kriterium zählt nicht im Durchschnitt, die anderen der Gruppe wiegen mehr. Es steht sichtbar da, denn eine Datenlücke sagt nichts über das Netz aus, in keine Richtung. Wo „nichts gefunden“ selbst ein Wert ist (B5, C1), steht das beim Kriterium.'],
    ['Only bounds documented.', 'Then all documented bounds go into the range with the same chance, and the points shown are the average of the points for each bound. A lower bound without a documented upper bound is unknown.', 'Nur Grenzen belegt.', 'Dann gehen alle belegten Grenzen mit gleicher Wahrscheinlichkeit in die Spanne ein, und die angezeigten Punkte sind das Mittel der Punkte aller Grenzen. Eine Untergrenze ohne belegte Obergrenze gilt als unbekannt.'],
    ['A result can be incomplete.', 'It counts as complete only if in every group at least half of the criteria that apply are known.', 'Ein Ergebnis kann unvollständig sein.', 'Vollständig ist es nur, wenn in jeder Gruppe mindestens die Hälfte der zutreffenden Kriterien bekannt ist.'],
    ['Daily measurements have limits.', 'Daily values are A1, A2 and A5 for Bitcoin and Litecoin and A5 for Dogecoin and Bitcoin Cash. A day of pool data counts only if at most 10% of the blocks have no known pool. A measured value counts for at most 14 days. After that, the value kept by hand is used.', 'Tägliche Messungen haben Grenzen.', 'Täglich kommen A1, A2 und A5 bei Bitcoin und Litecoin sowie A5 bei Dogecoin und Bitcoin Cash. Ein Messtag zu den Pools zählt nur, wenn höchstens 10 % der Blöcke keinem bekannten Pool gehören. Ein gemessener Wert gilt höchstens 14 Tage. Danach gilt der von Hand gepflegte Wert.'],
    ['Second-hand figures say so.', 'A figure published by somebody else says where it comes from. Every value shows its date, so that old figures can be seen.', 'Zahlen aus zweiter Hand sind gekennzeichnet.', 'Bei Zahlen von anderen Stellen steht die Herkunft. Jeder Wert zeigt seinen Stand, so sind alte Zahlen zu erkennen.'],
    ['B5 and B6 do not judge the same act twice.', 'Frozen or moved balances count in B5 and are not an intervention in B6. A hard fork still counts among the rule changes of B6, whatever it did. One incident with its repairs is one intervention.', 'B5 und B6 bewerten dieselbe Tat nicht zweimal.', 'Eingefrorene oder verschobene Guthaben zählen in B5 und sind in B6 kein Eingriff. Ein Hard Fork zählt trotzdem bei den Regeländerungen in B6, egal was er bewirkt hat. Ein Vorfall samt Reparatur ist ein Eingriff.'],
    ['Kill switch: one party can stop everything.', 'If one single party can halt or freeze (B5 below 1 point), the total is at most 1.0. None of the eight networks is affected.', 'Kill-Switch: Eine Stelle kann alles anhalten.', 'Kann eine einzelne Stelle anhalten oder einfrieren (B5 unter 1 Punkt), ist der Gesamtscore höchstens 1,0. Keines der acht Netze ist betroffen.'],
  ];
  const without = (raw: null | 'unknown') =>
    criteria
      .map((c) => ({ id: c.id, names: projects.filter((p) => rawOf(p.id, c.id).rawValue === raw).map((p) => p.name) }))
      .filter((x) => x.names.length > 0)
      .map((x) => `${x.id} ${x.names.length === projects.length ? t('for all eight', 'bei allen acht') : x.names.join(', ')}`)
      .join('; ') || t('none', 'keines');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold mb-4">{t('Methodology', 'Methodik')}</h1>
      <p className="mb-6 text-white/60">
        {t('How the ', 'Wie der ')}<strong className="text-white/85">{t('Dreier DeFi Score', 'Dreier-DeFi-Score')}</strong>
        {t(' is made, the scoring model of NotSoDeFi.com by Steve Dreier (Dreier Labs). The rules and why they are so, to follow and to recalculate.', ' entsteht, das Bewertungsmodell von NotSoDeFi.com, entwickelt von Steve Dreier (Dreier Labs). Die Regeln und warum sie so sind, zum Nachvollziehen und Nachrechnen.')}
      </p>
      <p className="mb-6 border-l-[3px] border-[#e8b85a] pl-4 text-xl leading-snug text-[#ffe2a0]">
        {t('Every measurement is a judgement. NotSoDeFi puts its judgement in the open.', 'Jede Messung wertet. NotSoDeFi legt die Wertung offen.')}
      </p>
      <p className="mb-6 rounded-md border border-[#e8b85a]/40 px-4 py-3 text-white/85">
        <strong>{t(`This is model 1.3, rules of ${formatDate(RULES_DATE, lang)}.`, `Hier steht Modell 1.3, Regeln vom ${formatDate(RULES_DATE, lang)}.`)}</strong>{' '}
        {t('The model is not finished; findings are collected and come as a new version. Earlier versions stay readable, from 0.2 on in full: ', 'Das Modell ist nicht fertig; Funde werden gesammelt und kommen als neue Version. Frühere Versionen bleiben nachlesbar, ab 0.2 im vollen Wortlaut: ')}
        <Link className={link} href={href('/methodology/v1-2')}>{t('model 1.2', 'Modell 1.2')}</Link>
        {', '}
        <Link className={link} href={href('/methodology/v1-1')}>{t('model 1.1', 'Modell 1.1')}</Link>
        {', '}
        <Link className={link} href={href('/methodology/v1-0')}>{t('model 1.0', 'Modell 1.0')}</Link>
        {', '}
        <Link className={link} href={href('/methodology/versions')}>{t('all versions and what changed', 'alle Versionen und was sich geändert hat')}</Link>.
      </p>
      <nav aria-label={t('Contents', 'Inhalt')} className="mb-4">
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {contents.map(([id, label]) => <li key={id}><a className={link} href={`#${id}`}>{label}</a></li>)}
        </ul>
      </nav>

      <Section id="short" title={t('In short', 'Kurz gesagt')}>
        <ol className="list-decimal space-y-2 pl-6">
          <li>{t('Every network is asked the same 14 questions. Each answer is a value: a count, a share or a judgement. If there is none, the criterion does not apply or is unknown.', 'Jedem Netz werden dieselben 14 Fragen gestellt. Jede Antwort ist ein Wert: eine Zahl, ein Anteil oder eine Einschätzung. Gibt es keinen, trifft das Kriterium nicht zu oder ist unbekannt.')}</li>
          <li>{t('A fixed table turns each value into 0 to 10 points. More points mean less concentration or intervention. Not every table reaches from 0 to 10.', 'Eine feste Tabelle macht aus jedem Wert Punkte zwischen 0 und 10. Mehr Punkte heißen weniger Bündelung oder Eingriff. Nicht jede Tabelle reicht von 0 bis 10.')}</li>
          <li>{t('The points are averaged in three groups: Chain (A1 to A5), Control (B1 to B6) and Fairness (C1 to C3).', 'Die Punkte werden in drei Gruppen gemittelt: Chain (A1 bis A5), Control (B1 bis B6) und Fairness (C1 bis C3).')}</li>
          <li>{t('Total = 0.4 × Chain + 0.4 × Control + 0.2 × Fairness.', 'Gesamt = 0,4 × Chain + 0,4 × Control + 0,2 × Fairness.')}</li>
          <li>{t('Because several settings could reasonably be different, the site shows a range and no place in a ranking.', 'Weil man mehrere Einstellungen vertretbar anders wählen kann, zeigt die Seite eine Spanne und keinen Platz in einer Rangliste.')}</li>
        </ol>
        <div id="ten" className="scroll-mt-20 rounded-md border border-[#e8b85a]/50 px-4 py-3">
          <h3 className="text-xl text-[#ffe2a0]">{t('A 10 cannot be reached', 'Die 10 ist nie erreichbar')}</h3>
          <p className="mt-2">{t('The human factor is always there: people write the code, people take it in and people run the sites through which a network is found. The 10 is the upper end of the scale, much as absolute zero is the lower end of temperature: never reached, and yet part of the scale.', 'Der Faktor Mensch ist immer dabei: Menschen schreiben den Code, Menschen übernehmen ihn und Menschen betreiben die Seiten, über die ein Netz gefunden wird. Die 10 ist das obere Ende der Skala, so wie der absolute Nullpunkt das untere Ende der Temperatur ist: nie erreicht, und doch Teil der Skala.')}</p>
          <p className="mt-2">{t(`In numbers: even with the best value in every criterion, a total of at most ${fmt1(lang, maxTotal())} is possible, because B1 ends at ${num(lang, maxPoints('B1'))} points, B2 at ${num(lang, maxPoints('B2'))}, B3 at ${num(lang, maxPoints('B3'))} and A3 at ${num(lang, maxPoints('A3'))}. This holds as soon as these four are known.`, `In Zahlen: Selbst mit dem besten Wert in jedem Kriterium ist höchstens ein Gesamtscore von ${fmt1(lang, maxTotal())} möglich, weil B1 bei ${num(lang, maxPoints('B1'))} Punkten endet, B2 bei ${num(lang, maxPoints('B2'))}, B3 bei ${num(lang, maxPoints('B3'))} und A3 bei ${num(lang, maxPoints('A3'))}. Das gilt, sobald diese drei bekannt sind.`)}</p>
        </div>
      </Section>

      <Section id="terms" title={t('Terms', 'Begriffe')}>
        <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[11rem_1fr]">
          {([
            ['Chain', 'A network’s shared ledger, built block by block.', 'Chain', 'Das gemeinsame Kontobuch eines Netzes, Block für Block.'],
            ['Node, full node', 'A computer in the network. A full node checks all rules itself.', 'Node, Full Node', 'Ein Computer im Netz. Ein Full Node prüft alle Regeln selbst.'],
            ['Proof of work, pool', 'Blocks are made by computing, called mining. In a pool many miners work together and the operator assembles the blocks.', 'Proof of Work, Pool', 'Blöcke entstehen durch Rechenarbeit, das Mining (Schürfen). In einem Pool rechnen viele gemeinsam, der Betreiber stellt die Blöcke zusammen.'],
            ['Proof of stake', 'Those who lock up coins as a deposit (the stake) decide on blocks.', 'Proof of Stake', 'Über Blöcke entscheidet, wer Coins als Pfand (Stake) hinterlegt.'],
            ['Hard fork, soft fork', 'A hard fork is a rule change that requires everyone to update. With a soft fork old software keeps working.', 'Hard Fork, Soft Fork', 'Beim Hard Fork brauchen alle neue Software. Beim Soft Fork läuft alte Software weiter.'],
            ['Premine', 'Coins created before the public start.', 'Premine', 'Coins, die vor dem öffentlichen Start erzeugt wurden.'],
            ['Smart contract', 'A program that runs on the chain.', 'Smart Contract', 'Ein Programm, das auf der Chain läuft.'],
            ['Sequencer', 'The party that sets the order of payments on some networks.', 'Sequencer', 'Die Stelle, die in manchen Netzen die Reihenfolge der Zahlungen festlegt.'],
            ['Tor', 'A network that hides where a computer is.', 'Tor', 'Ein Netz, das den Standort eines Computers verbirgt.'],
          ] as const).map(([en, enText, d, deText]) => (
            <div key={en} className="contents">
              <dt className="font-semibold text-white">{t(en, d)}</dt>
              <dd>{t(enText, deText)}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="example" title={t('One network step by step: Bitcoin', 'Ein Netz Schritt für Schritt: Bitcoin')}>
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={t('Values and points of Bitcoin', 'Werte und Punkte von Bitcoin')}>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/20 text-white/60">
                <th className="py-1 pr-2 text-left font-normal">{t('Criterion', 'Kriterium')}</th>
                <th className="py-1 pr-2 text-right font-normal">{t('Value', 'Wert')}</th>
                <th className="py-1 pr-2 text-right font-normal">{t('Points', 'Punkte')}</th>
                <th className="hidden py-1 text-left font-normal sm:table-cell">{t('Kind', 'Art')}</th>
              </tr>
            </thead>
            <tbody>
              {criteria.map((base) => {
                const c = localizeCriterion(base, lang);
                const row = rawOf('bitcoin', c.id);
                const e = evidenceFor('bitcoin')[c.id];
                return (
                  <tr key={c.id} className="border-b border-white/10">
                    <td className="py-1 pr-2"><a className="hover:underline" href="#criteria">{c.id}</a> {c.name}</td>
                    <td className="py-1 pr-2 text-right font-mono">{typeof row.rawValue === 'number' ? num(lang, row.rawValue) : isBounds(row.rawValue) ? row.rawValue.map((v) => num(lang, v)).join(' / ') : '–'}</td>
                    <td className="py-1 pr-2 text-right font-mono">{row.score === null ? '–' : fmt1(lang, row.score)}</td>
                    <td className="hidden py-1 text-white/60 sm:table-cell">{BASIS[basisOf(c.id, e)][lang]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p>
          {t(
            `Chain ${fmt1(lang, s.chainScore)}, Control ${fmt1(lang, s.controlScore)}, Fairness ${fmt1(lang, s.fairnessScore)}. 0.4 × ${fmt1(lang, s.chainScore)} + 0.4 × ${fmt1(lang, s.controlScore)} + 0.2 × ${fmt1(lang, s.fairnessScore)} = ${fmt1(lang, s.totalScore)}. A criterion without points is left out of the average; several values mean that only bounds are documented. The calculation uses unrounded numbers, so the last digit can differ by 0.1 when recalculated from the rounded ones.`,
            `Chain ${fmt1(lang, s.chainScore)}, Control ${fmt1(lang, s.controlScore)}, Fairness ${fmt1(lang, s.fairnessScore)}. 0,4 × ${fmt1(lang, s.chainScore)} + 0,4 × ${fmt1(lang, s.controlScore)} + 0,2 × ${fmt1(lang, s.fairnessScore)} = ${fmt1(lang, s.totalScore)}. Ein Kriterium ohne Punkte zählt nicht in den Durchschnitt; mehrere Werte heißen, dass nur Grenzen belegt sind. Gerechnet wird ungerundet; wer mit den gerundeten Zahlen nachrechnet, kann um 0,1 abweichen.`,
          )}
        </p>
        <p>
          {t(`With the variations described under “The range”, Bitcoin moves between ${fmtRange(lang, btcRange)}. Details: `, `Mit den unter „Die Spanne“ beschriebenen Schwankungen liegt Bitcoin zwischen ${fmtRange(lang, btcRange)}. Einzelheiten: `)}
          <Link className={link} href={href('/projects/bitcoin')}>{t('Bitcoin project page', 'Projektseite Bitcoin')}</Link>.
        </p>
      </Section>

      <Section id="criteria" title={t('The 14 criteria', 'Die 14 Kriterien')}>
        <p>
          {t('Open a criterion to see how it is counted, its table, why it is counted that way, an example and what stays open. Where a table says “8 to 7”, the points move evenly from 8 at the start of the band to 7 at its end. A value beyond the last band gets that band’s end number. At the border between two bands the points can jump. Where a band reaches up to 100%, the code calculates with 101 as its end, so that 100 is still inside.', 'Ein Kriterium öffnen zeigt: wie gezählt wird, die Tabelle, den Grund, ein Beispiel und was offen bleibt. Steht in einer Tabelle „8 bis 7“, gleiten die Punkte gleichmäßig von 8 am Anfang der Stufe auf 7 am Ende. Ein Wert über der letzten Stufe bekommt deren Endzahl. An der Grenze zwischen zwei Stufen können die Punkte springen. Reicht eine Stufe bis 100 %, rechnet der Code mit 101 als Ende, damit 100 noch dazugehört.')}
        </p>
        <p>{t('A count or judgement (B1, B3, C2, in some cases A3 and C1) is also a value that the table turns into points, so value and points can differ. In B2 the value is already the points.', 'Auch eine Zählung oder Einschätzung (B1, B3, C2, teils A3 und C1) ist ein Wert, aus dem die Tabelle Punkte macht. Wert und Punkte können deshalb voneinander abweichen. Bei B2 ist der Wert schon die Punktzahl.')}</p>
        {(['chain', 'control', 'fairness'] as const).map((cat) => (
          <div key={cat}>
            <h3 className="mb-1 mt-4 text-xl text-white">{CATEGORY[cat][lang]}</h3>
            {criteria.filter((c) => c.category === cat).map((c) => <CriterionBlock key={c.id} lang={lang} base={c} />)}
          </div>
        ))}
        <p className="text-sm text-white/65">
          {t('Does not apply today: ', 'Trifft heute nicht zu: ')}{without(null)}. {t('Unknown today: ', 'Heute unbekannt: ')}{without('unknown')}.
        </p>
      </Section>

      <Section id="rules" title={t('Rules that apply everywhere', 'Regeln, die überall gelten')}>
        <ol className="list-decimal space-y-2 pl-6">
          {rules.map(([en, enText, d, deText]) => <li key={en}><strong>{t(en, d)}</strong> {t(enText, deText)}</li>)}
        </ol>
      </Section>

      <Section id="range" title={t('The range', 'Die Spanne')}>
        <p>{t('A single number with a decimal looks more exact than it is. So every network gets the range its score moves in.', 'Eine einzelne Kommazahl sieht genauer aus, als sie ist. Deshalb bekommt jedes Netz die Spanne, in der sich sein Score bewegt.')}</p>
        <RangeChart lang={lang} />
        <p>{t(`The score is calculated ${num(lang, RUNS)} times with a fixed start value (${SEED}), so that a second person gets the same numbers. In every run:`, `Der Score wird ${num(lang, RUNS)}-mal mit festem Startwert (${SEED}) gerechnet, damit auch andere auf dieselben Zahlen kommen. In jedem Durchlauf:`)}</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>{t('Weights: Chain 0.3 to 0.5, Control 0.3 to 0.5, Fairness 0.1 to 0.3, scaled to a sum of 1.', 'Gewichte: Chain 0,3 bis 0,5, Control 0,3 bis 0,5, Fairness 0,1 bis 0,3, auf die Summe 1 gebracht.')}</li>
          <li>{t('Tables: the points s of a criterion become 10 × (s/10)^k, k between 0.7 and 1.4. It is drawn separately for each criterion and is the same for all networks. This mimics stricter or milder tables.', 'Tabellen: Aus den Punkten s eines Kriteriums wird 10 × (s/10)^k, k zwischen 0,7 und 1,4. Es wird für jedes Kriterium neu gezogen und gilt für alle Netze gleich. So werden strengere und mildere Tabellen nachgestellt.')}</li>
          <li>{t('B1, B2, B3: the value is also moved by up to 1 up or down, staying within 0 to 10 (B1: 0 to 9), because what counts involves judgement.', 'B1, B2, B3: Der Wert wird zusätzlich um bis zu 1 nach oben oder unten verschoben und bleibt zwischen 0 und 10 (B1: 0 und 9), weil beim Zählen auch geurteilt wird.')}</li>
          <li>
            {t('Second readings. What stands in one bracket belongs together: each run takes the values at the same position.', 'Zweite Lesarten. Was in einer Klammer steht, gehört zusammen: Je Durchlauf werden die Werte an derselben Stelle genommen.')}
            <ul className="mt-1 space-y-1 text-sm">
              {projects.map((p) => ({ name: p.name, groups: secondReadings(p) })).filter((x) => x.groups.length).map((x) => (
                <li key={x.name}><strong>{x.name}:</strong> {x.groups.map((g) => `(${g.map(({ id, values }) => `${id} = ${values.map((v) => num(lang, v)).join(' / ')}`).join(', ')})`).join(' ')}</li>
              ))}
            </ul>
          </li>
          <li>{t(`B5: in half of the runs only events since ${formatDate(WINDOW_START, lang)} count.`, `B5: In der Hälfte der Durchläufe zählen nur Ereignisse seit dem ${formatDate(WINDOW_START, lang)}.`)}</li>
        </ul>
        <p>{t('Values that rest on the same facts are drawn together, A1 with A2, and at Bitcoin and Bitcoin Cash C1 with C2, because both concern the same coins the founder mined. Mixed readings would describe a network that does not exist. Networks with a shared early history draw it together as well: in a run Bitcoin Cash takes the reading of C1 and C2 drawn for Bitcoin, and Ethereum Classic the reading of C2 drawn for Ethereum (the same early allocation, three quarters as large a share of its own supply). For Ethereum the pair A1 and A2 has four readings: more than half or more than one third of the stake, each over known providers only or over all stake.', 'Werte, die auf denselben Tatsachen beruhen, werden gemeinsam gezogen, A1 mit A2, und bei Bitcoin und Bitcoin Cash C1 mit C2, weil es um dieselben vom Gründer geschürften Coins geht. Gemischte Lesarten würden ein Netz beschreiben, das es nicht gibt. Auch Netze mit gemeinsamer Herkunft ziehen sie gemeinsam: Je Durchlauf übernimmt Bitcoin Cash die für Bitcoin gezogene Lesart von C1 und C2 und Ethereum Classic die für Ethereum gezogene Lesart von C2 (dieselbe frühe Zuteilung, an der eigenen Menge drei Viertel so groß). Bei Ethereum hat das Paar A1 und A2 vier Lesarten: mehr als die Hälfte oder mehr als ein Drittel des Stakes, jeweils nur über bekannte Anbieter oder über den ganzen Stake.')}</p>
        <p>{t(`The range leaves out the most extreme results (5th to 95th percentile): one run in twenty lies below it, one in twenty above. A is clearly ahead of B if A scores higher in at least ${CLEAR * 100}% of the runs. Two ranges can overlap and one network still be clearly ahead, because both move together with the weights.`, `Die Spanne lässt die äußersten Ergebnisse weg (5. bis 95. Perzentil): Einer von zwanzig Durchläufen liegt darunter, einer von zwanzig darüber. A liegt klar vor B, wenn A in mindestens ${CLEAR * 100} % der Durchläufe höher liegt. Zwei Spannen können sich überlappen und ein Netz trotzdem klar vorn liegen, weil sich beide mit den Gewichten gemeinsam bewegen.`)}</p>
        {top && (
          <p>
            {t(`Today ${projects.find((p) => p.id === top.id)!.name} is clearly ahead of each of the other seven. It is an outcome of the criteria and can change with new values or a new version.`, `Heute liegt ${projects.find((p) => p.id === top.id)!.name} klar vor jedem der anderen sieben. Das ist ein Ergebnis der Kriterien und kann sich mit neuen Werten oder einer neuen Version ändern.`)}
          </p>
        )}
        <ul className="list-disc space-y-1 pl-6 text-sm">
          {byRange().map((p) => <li key={p.id}>{p.name}: <span className="font-mono">{fmtRange(lang, p.range)}</span></li>)}
        </ul>
        <h3 className="pt-2 text-xl text-white">{t('Recalculate it yourself', 'Selbst nachrechnen')}</h3>
        <p>
          {t('All values, tables and settings are in ', 'Alle Werte, Tabellen und Einstellungen stehen in ')}
          <a className={link} href="/scores.json">scores.json</a>
          {t('. A short program rebuilds every range from it, without any code of this site: ', '. Ein kurzes Programm rechnet daraus jede Spanne neu, ohne Code dieser Seite: ')}
          <a className={link} href="/recompute.mjs" download>recompute.mjs</a>
          {t(' (node recompute.mjs). The code of the site is open: ', ' (node recompute.mjs). Der Code der Seite ist offen: ')}
          <a className={link} href="https://github.com/maxim91136/notsodefi/blob/main/src/lib/framework/range.ts" target="_blank" rel="noopener noreferrer">range.ts</a>
          {', '}
          <a className={link} href="https://github.com/maxim91136/notsodefi/blob/main/src/lib/data/evidence/events.ts" target="_blank" rel="noopener noreferrer">events.ts</a>
          {t(' (the events behind B5 and B6).', ' (die Ereignisse hinter B5 und B6).')}
        </p>
      </Section>

      <Section id="changes" title={t('What 1.3 changes compared with 1.2, and why', 'Was 1.3 gegenüber 1.2 ändert und warum')}>
        <ul className="list-disc space-y-2 pl-6">
          {CHANGES_13.map((c) => <li key={c.en[0]}><strong>{c[lang][0]}</strong> {c[lang][1]}</li>)}
        </ul>
        <p>{t('Formula, weights, all tables, the kill switch and the 20,000 runs stay as they were. The findings came from testing model 1.2 with counterexamples.', 'Formel, Gewichte, alle Stufen, der Kill-Switch und die 20.000 Durchläufe bleiben. Die Funde stammen aus einer Prüfung von Modell 1.2 mit Gegenbeispielen.')}</p>
        <table className="w-full max-w-md text-sm">
          <thead>
            <tr className="border-b border-white/20 text-white/60">
              <th className="py-1 pr-3 text-left font-normal">{t('Network', 'Netz')}</th>
              <th className="py-1 pr-3 text-right font-normal">1.2</th>
              <th className="py-1 text-right font-normal">1.3</th>
            </tr>
          </thead>
          <tbody>
            {byRange().map((p) => (
              <tr key={p.id} className="border-b border-white/10">
                <td className="py-1 pr-3">{p.name}</td>
                <td className="whitespace-nowrap py-1 pr-3 text-right font-mono text-white/60">{fmtRange(lang, bySlug('v1-2')!.projects.find((x) => x.id === p.id)!.range!)}</td>
                <td className="whitespace-nowrap py-1 text-right font-mono">{fmtRange(lang, p.range)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p><Link className={link} href={href('/methodology/v1-2')}>{t('Read model 1.2 in full', 'Modell 1.2 vollständig lesen')}</Link></p>
      </Section>

      <Section id="weights" title={t('Why these weights and groups', 'Warum diese Gewichte und Gruppen')}>
        <p>{t('Chain and Control count equally (40% each), because both are necessary. A widely spread network means little if one body can change its rules; open rules mean little if two pools produce the blocks.', 'Chain und Control zählen gleich viel (je 40 %), weil beide nötig sind. Ein breit verteiltes Netz bedeutet wenig, wenn eine Stelle die Regeln ändern kann; offene Regeln bedeuten wenig, wenn zwei Pools die Blöcke erzeugen.')}</p>
        <p>{t('Fairness counts less (20%), because the start happened once. It counts at all because coins handed out before the public could take part can give a few people lasting influence over a network and its price. A fair start does not make a network decentralized today, and an unfair one does not rule out that it becomes so.', 'Fairness zählt weniger (20 %), weil der Start einmal war. Sie zählt überhaupt, weil Coins, die vergeben wurden, bevor die Öffentlichkeit mitmachen konnte, wenigen dauerhaft Einfluss auf ein Netz und seinen Preis geben können. Ein fairer Start macht ein Netz heute nicht dezentral, und ein unfairer schließt nicht aus, dass es das noch wird.')}</p>
        <p>{t('The eight networks rated here differ little in this group. The model is meant for any project, though, also for those where insiders took a large share of the coins at the start; anyone can check such a project in the calculator. Whether the start belongs in a score of today is an open question, and studies across many projects speak against a general link; they are named on the objections page. The weight of Fairness therefore moves between 10% and 30% in the range.', 'Die acht hier bewerteten Netze unterscheiden sich in dieser Gruppe wenig. Das Modell soll aber für jedes Projekt gelten, auch für solche, bei denen Insider am Anfang einen großen Teil der Coins nahmen; jeder kann ein solches Projekt im Rechner prüfen. Ob der Start in eine Note von heute gehört, ist eine offene Frage, und Studien über viele Projekte sprechen gegen einen allgemeinen Zusammenhang; sie sind auf der Seite mit den Einwänden genannt. Das Gewicht von Fairness bewegt sich deshalb in der Spanne zwischen 10 % und 30 %.')}</p>
        <p>{t('Within a group all criteria count equally. That is a setting too: no evidence says one of them matters exactly twice as much as another.', 'Innerhalb einer Gruppe zählen alle Kriterien gleich viel. Auch das ist eine Festlegung: Nichts belegt, dass eines genau doppelt so wichtig wäre wie ein anderes.')}</p>
        <p>{t('The cap at 1.0 is there because a switch that lets one party stop the network outweighs everything else. An outage by a bug is not such a switch. Smart contract pause keys, documented emergency stops, a council that alone can halt the chain and a single sequencer are.', 'Der Deckel bei 1,0 gilt, weil ein Schalter, mit dem eine Stelle das Netz anhalten kann, alles andere überwiegt. Ein Ausfall durch einen Fehler ist kein solcher Schalter. Pausenschlüssel in Smart Contracts, dokumentierte Notstopps, ein Rat, der die Kette allein anhalten kann, und ein einzelner Sequencer sind es.')}</p>
      </Section>

      <Section id="limits" title={t('What this does not show', 'Was das nicht zeigt')}>
        <p>{t('Decentralization is not quality. Price, market value, locked money, speed, usability and the reputation of a team are left out on purpose.', 'Dezentralisierung ist nicht Qualität. Kurs, Marktwert, gebundenes Geld, Tempo, Bedienbarkeit und der Ruf eines Teams bleiben bewusst außen vor.')}</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>{t('What counts in B1 to B3, C1, C2 and in some cases A3, and how the B5 events are classed, is decided by one person. No second rater has checked it, and there is no independent review.', 'Was in B1 bis B3, C1, C2 und teils A3 zählt und wie die B5-Ereignisse eingestuft sind, entscheidet eine Person. Ein zweiter Bewerter hat das nicht geprüft, ein unabhängiges Gutachten gibt es nicht.')}</li>
          <li>{t('A1 counts pool names, B2 counts who merges code, B6 does not see soft forks. Each of them shows a part of the question.', 'A1 zählt Poolnamen, B2 zählt, wer Code übernimmt, B6 sieht keine Soft Forks. Jedes zeigt einen Teil der Frage.')}</li>
          <li>{t('A criterion without a value changes the weight of the others in its group. The page shows which ones are missing.', 'Ein Kriterium ohne Wert verschiebt das Gewicht auf die anderen seiner Gruppe. Die Seite zeigt, welche fehlen.')}</li>
          <li>{t('The data are of different ages and measured in different ways.', 'Die Daten sind verschieden alt und verschieden gemessen.')}</li>
          <li>{t('C1 and C2 look at the first distribution of the coins. Who holds them today is not measured.', 'C1 und C2 blicken auf die Erstverteilung der Coins. Wer sie heute hält, wird nicht gemessen.')}</li>
          <li>{t('It shows the state today, not where a network is going.', 'Gezeigt wird der heutige Stand, nicht die Entwicklung.')}</li>
          <li>{t('Not financial advice.', 'Keine Anlageberatung.')}</li>
        </ul>
        <p><Link className={link} href={href('/objections')}>{t('Objections and answers', 'Einwände und Antworten')}</Link>{' · '}<Link className={link} href={href('/keys')}>{t('Who has the keys?', 'Wer hat die Schlüssel?')}</Link></p>
      </Section>

      <Section id="versions" title={t('Versions', 'Versionen')}>
        <p>{t('Rules change only as a new version with a date and a reason. Measured values keep running and events are added as they happen, so a range can move without any rule changing.', 'Regeln ändern sich nur als neue Version mit Datum und Begründung. Messwerte laufen weiter und neue Ereignisse kommen dazu, eine Spanne kann sich also bewegen, ohne dass sich eine Regel ändert.')}</p>
        <p><Link className={link} href={href('/methodology/versions')}>{t('All versions: what changed, when and why, with the old wording from 0.2 on', 'Alle Versionen: was sich wann und warum geändert hat, ab 0.2 mit altem Wortlaut')}</Link></p>
      </Section>

      <div className="mt-12"><Cite lang={lang} /></div>
    </div>
  );
}
