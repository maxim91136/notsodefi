// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
/** The methodology page of the current model. Rules are written here; values, points, examples and ranges come from the data. */
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Cite } from '@/components/missing';
import { RangeChart } from '@/components/scores/RangeChart';
import { Collapse } from '@/components/ui';
import { getAllCriteria, getScoreFromMapping, isBounds, pointsOf } from '@/lib/framework';
import type { Criterion } from '@/lib/framework';
import { RUNS, SEED, WINDOW_START } from '@/lib/framework/range';
import { evidenceFor, basisOf } from '@/lib/data/evidence';
import { projects } from '@/lib/data/projects';
import { byRange } from '@/lib/data/ranges';
import { nachHeute, stand } from '@/lib/data/modell20';
import { ERSATZ, NETZE, punkte } from '@/lib/model20/start.mjs';
import { unitOf } from '@/lib/calculator';
import { localizeCriterion } from '@/lib/i18n/de-framework';
import { fmt1, localePath, type Lang } from '@/lib/i18n';
import { fmtRange } from '@/lib/range-format';
import { formatDate } from '@/lib/utils/formatting';
import { maxPoints } from '@/lib/framework/maximum';
import { CRITERIA_TEXT } from './criteria-text';
import { BandTable, bandsOf, link, num } from './shared';
import { CHANGES_20 } from './changes';
import { bySlug } from '@/lib/archive';

const CATEGORY = {
  chain: { en: 'Chain: the running network (part of “Today”)', de: 'Kette: das laufende Netz (Teil von „Heute“)' },
  macht: { en: 'Power: who can steer (part of “Today”)', de: 'Macht: wer steuern kann (Teil von „Heute“)' },
  regel: { en: 'Rule fidelity', de: 'Regeltreue' },
} as const;

const GROUPS = { chain: ['A1', 'A2', 'A3', 'A4', 'A5'], macht: ['B1', 'B2', 'B3', 'C3'], regel: ['B5', 'B6'] } as const;
const HEUTE_IDS: string[] = [...GROUPS.chain, ...GROUPS.macht];

/** Where 2.0 counts differently from 1.3, the text of the criterion is replaced. */
const TEXT_20: Record<string, Partial<Record<Lang, { counted?: (t: string[]) => string[]; why?: string; open?: string }>>> = {
  A1: {
    en: { counted: (t) => t.map((x) => x.replace('both go into the range, each run with the same one for A1 and A2', 'each is calculated on its own, with the same one for A1 and A2, and the range covers all of them').replace('At proof of stake, more than one third', 'At Ethereum (proof of stake), more than one third')), why: 'Whoever holds more than half can influence which of the valid branches wins; full nodes still check every block themselves. The fewer parties that takes, the easier they can agree or be put under pressure.' },
    de: { counted: (t) => t.map((x) => x.replace('gehen beide in die Spanne ein, je Durchlauf dieselbe für A1 und A2', 'wird jede für sich gerechnet, dieselbe für A1 und A2, und die Spanne umfasst alle').replace('Bei Proof of Stake reicht', 'Bei Ethereum (Proof of Stake) reicht')), why: 'Wer mehr als die Hälfte hält, kann beeinflussen, welcher der gültigen Zweige sich durchsetzt; Full Nodes prüfen weiterhin jeden Block selbst. Je weniger Beteiligte dafür nötig sind, desto leichter können sie sich absprechen oder unter Druck gesetzt werden.' },
  },
  A2: {
    en: { counted: (t) => t.map((x) => x.replace('In the range, A1 and A2 are always drawn together.', 'In the range, every reading is calculated on its own, with the same one for A1 and A2.')) },
    de: { counted: (t) => t.map((x) => x.replace('In der Spanne werden A1 und A2 immer gemeinsam gezogen.', 'In der Spanne wird jede Lesart für sich gerechnet, dieselbe für A1 und A2.')) },
  },
  B5: {
    en: { counted: (t) => t.map((x) => x.replace(' Then the total is capped at 1.0.', ' Whether one party can do that today is asked separately, see the rules.')), open: 'Old events weigh the same as new ones, so “Rule fidelity” is shown twice where it differs: with all events, and with only the B5 interventions of the last ten years (B6 always counts since launch). “Not found” rests on English sources only. Some cases are borderline and marked as such.' },
    de: { counted: (t) => t.map((x) => x.replace(' Dann ist die Gesamtnote auf 1,0 begrenzt.', ' Ob eine Stelle das heute kann, wird eigens gefragt, siehe Regeln.')), open: 'Alte Ereignisse wiegen so viel wie neue. Deshalb steht „Regeltreue“ zweimal da, wo es sich unterscheidet: mit allen Eingriffen und mit nur den B5-Eingriffen der letzten zehn Jahre (B6 zählt immer seit dem Start). „Nichts gefunden“ beruht nur auf englischen Quellen. Manche Fälle sind Grenzfälle und so gekennzeichnet.' },
  },
  C3: {
    en: { counted: (t) => t.map((x) => x.replace('Without a source it is unknown. Neither is counted.', 'What does not apply is not counted. Without a source it is unknown and counts as the worst value.')) },
    de: { counted: (t) => t.map((x) => x.replace('Ohne Quelle ist es unbekannt. Beides zählt nicht mit.', 'Was nicht zutrifft, zählt nicht mit. Ohne Quelle ist es unbekannt und zählt wie der schlechteste Wert.')) },
  },
};

const BASIS = {
  measured: { en: 'measured', de: 'gemessen' },
  documented: { en: 'documented', de: 'belegt' },
  judgement: { en: 'judgement', de: 'Einschätzung' },
  na: { en: 'does not apply', de: 'trifft nicht zu' },
  unknown: { en: 'unknown', de: 'unbekannt' },
} as const;

// 2.0 calculates Bitcoin's A2 with the fixed reading 82 % to A1 = 3, not with the daily value.
const rawOf = (projectId: string, id: string) =>
  projectId === 'bitcoin' && id === 'A2' ? { criterionId: id, rawValue: 82, score: 1.9 } : projects.find((p) => p.id === projectId)!.scores.criterionScores.find((c) => c.criterionId === id)!;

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
  const original = CRITERIA_TEXT[lang][c.id];
  const change = TEXT_20[c.id]?.[lang];
  const text = { ...original, counted: change?.counted?.(original.counted) ?? original.counted, why: change?.why ?? original.why, open: change?.open ?? original.open };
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
  const byId = (id: string) => criteria.find((c) => c.id === id)!;
  const href = (p: string) => localePath(lang, p);
  const s = stand();
  const btc = s.bitcoin;
  const span = (r: { low: number; high: number }) => fmtRange(lang, r);
  const pct = (v: number) => `${num(lang, Math.round(v * 100) / 100)} %`;
  const contents: [string, string][] = [
    ['short', t('In short', 'Kurz gesagt')],
    ['terms', t('Terms', 'Begriffe')],
    ['example', t('One network step by step', 'Ein Netz Schritt für Schritt')],
    ['criteria', t('The criteria', 'Die Kriterien')],
    ['start', t('Launch', 'Start')],
    ['rules', t('Rules that apply everywhere', 'Regeln, die überall gelten')],
    ['range', t('The range', 'Die Spanne')],
    ['changes', t('What 2.0 changes', 'Was 2.0 ändert')],
    ['weights', t('Why this way', 'Warum so')],
    ['limits', t('What this does not show', 'Was das nicht zeigt')],
    ['versions', t('Versions', 'Versionen')],
  ];
  const rules: [string, string, string, string][] = [
    ['Every value has a reason and a date.', 'Numbers also have a source. The project page shows the entry for every criterion.', 'Jeder Wert hat Grund und Stand.', 'Zahlen haben auch eine Quelle. Die Projektseite zeigt den Eintrag zu jedem Kriterium.'],
    ['Three kinds of values.', 'Measured (counts and shares), documented (dated events and allocations) and judgement. So a reader sees how much rests on an opinion.', 'Drei Arten von Werten.', 'Gemessen (Zahlen und Anteile), belegt (datierte Ereignisse und Zuteilungen) und Einschätzung. So ist zu sehen, wie viel an einem Urteil hängt.'],
    ['Three states.', 'A criterion has a value, does not apply or is unknown. “Does not apply” needs a source that shows that the thing asked about does not exist. “Unknown” means that no reliable source was found.', 'Drei Zustände.', 'Ein Kriterium hat einen Wert, trifft nicht zu oder ist unbekannt. „Trifft nicht zu“ braucht eine Quelle, die zeigt, dass es das Gefragte nicht gibt. „Unbekannt“ heißt, dass keine verlässliche Quelle gefunden wurde.'],
    ['Unknown counts as the worst value.', 'What does not apply is left out. What is unknown gets the worst value of its table. “Today” is only given if at least 3 of the chain values and 2 of the power values are known.', 'Unbekanntes zählt wie der schlechteste Wert.', 'Was nicht zutrifft, zählt nicht mit. Was unbekannt ist, bekommt den schlechtesten Wert seiner Tabelle. „Heute“ gibt es nur, wenn mindestens 3 Kettenwerte und 2 Machtwerte bekannt sind.'],
    ['One party alone.', '“Today” is at most 1.0 if there is a documented key or office with which one party alone can change or stop the rules, or if it has not been checked. “No” needs a source (for the eight networks also with its date; the calculator asks for the web address) and means: none is shown in the documents read. It does not affect “Launch” and “Rule fidelity”. None of the eight networks is capped.', 'Einer allein.', '„Heute“ ist höchstens 1,0, wenn es einen belegten Schlüssel oder ein Amt gibt, mit dem eine Stelle allein die Regeln ändern oder anhalten kann, oder wenn das nicht geprüft ist. „Nein“ braucht eine Quelle (bei den acht Netzen mit Stand, der Rechner fragt nach der Webadresse) und heißt: In den geprüften Unterlagen ist keine ausgewiesen. „Start“ und „Regeltreue“ berührt das nicht. Keines der acht Netze ist gedeckelt.'],
    ['Only bounds documented.', 'Then all documented bounds go into the range. A lower bound without a documented upper bound is unknown.', 'Nur Grenzen belegt.', 'Dann gehen alle belegten Grenzen in die Spanne ein. Eine Untergrenze ohne belegte Obergrenze gilt als unbekannt.'],
    ['Two sources disagree.', 'If two sources or two readings differ and it cannot be settled, both go into the range.', 'Zwei Quellen widersprechen sich.', 'Weichen zwei Quellen oder zwei Lesarten voneinander ab und lässt sich das nicht klären, gehen beide in die Spanne ein.'],
    ['Daily measurements.', 'The node counts of Bitcoin, Litecoin, Dogecoin and Bitcoin Cash and the pool figures of Litecoin are measured daily and go into the figures. A day of pool data counts only if at most 10% of the blocks have no known pool, and a measured value counts for at most 14 days; after that the fixed value of December 29, 2026 counts again. All other values are as of December 29, 2026. Bitcoin’s pool figures stay at that state too, because their second reading is not yet measured daily.', 'Tägliche Messungen.', 'Die Node-Zahlen von Bitcoin, Litecoin, Dogecoin und Bitcoin Cash und die Pool-Werte von Litecoin werden täglich gemessen und gehen in die Angaben ein. Ein Messtag zu den Pools zählt nur, wenn höchstens 10 % der Blöcke keinem bekannten Pool gehören, und ein gemessener Wert gilt höchstens 14 Tage; danach zählt wieder der feste Wert vom 29. Dezember 2026. Alle anderen Werte haben den Stand 29. Dezember 2026. Die Pool-Werte von Bitcoin bleiben ebenfalls bei diesem Stand, weil ihre zweite Lesart noch nicht täglich gemessen wird.'],
    ['Second-hand figures say so.', 'A figure published by somebody else says where it comes from. Every value shows its date, so that old figures can be seen.', 'Zahlen aus zweiter Hand sind gekennzeichnet.', 'Bei Zahlen von anderen Stellen steht die Herkunft. Jeder Wert zeigt seinen Stand, so sind alte Zahlen zu erkennen.'],
    ['B5 and B6 do not judge the same act twice.', 'Frozen or moved balances count in B5 and are not an intervention in B6. A hard fork still counts among the rule changes of B6. One incident with its repairs is one intervention.', 'B5 und B6 bewerten dieselbe Tat nicht zweimal.', 'Eingefrorene oder verschobene Guthaben zählen in B5 und sind in B6 kein Eingriff. Ein Hard Fork zählt trotzdem bei den Regeländerungen in B6. Ein Vorfall samt Reparatur ist ein Eingriff.'],
  ];
  const nets = nachHeute();
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold mb-4">{t('Methodology', 'Methodik')}</h1>
      <p className="mb-6 text-white/60">
        {t('How the ', 'Wie der ')}<strong className="text-white/85">{t('Dreier DeFi Score', 'Dreier-DeFi-Score')}</strong>
        {t(' is made, the scoring model of NotSoDeFi.com by Steve Dreier (Dreier Labs). The rules and why they are so, to follow and to recalculate.', ' entsteht, das Bewertungsmodell von NotSoDeFi.com, entwickelt von Steve Dreier (Dreier Labs). Die Regeln und warum sie so sind, zum Nachvollziehen und Nachrechnen.')}
      </p>
      <p className="mb-6 border-l-[3px] border-[#e8b85a] pl-4 text-xl leading-snug text-[#ffe2a0]">
        {t('Every measurement is a judgement. NotSoDeFi puts its judgement in the open.', 'In jeder Messung steckt eine Wertung. NotSoDeFi legt sie offen.')}
      </p>
      <p className="mb-6 rounded-md border border-[#e8b85a]/40 px-4 py-3 text-white/85">
        <strong>{t('This is model 2.0 of December 29, 2026. It replaces 1.3.', 'Hier steht Modell 2.0 vom 29. Dezember 2026. Es löst 1.3 ab.')}</strong>{' '}
        {t('Ranges of 1.3 and 2.0 cannot be compared directly. Earlier versions stay readable, from 0.2 on in full: ', 'Die Spannen aus 1.3 und 2.0 sind nicht direkt vergleichbar. Frühere Versionen bleiben nachlesbar, ab 0.2 im vollen Wortlaut: ')}
        <Link className={link} href={href('/methodology/v1-3')}>{t('model 1.3', 'Modell 1.3')}</Link>
        {', '}
        <Link className={link} href={href('/methodology/v1-2')}>{t('model 1.2', 'Modell 1.2')}</Link>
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
          <li>{t('There is no total score. Every network gets three figures side by side: “Today”, “Launch” and “Rule fidelity”.', 'Es gibt keine Gesamtnote. Jedes Netz bekommt drei Angaben nebeneinander: „Heute“, „Start“ und „Regeltreue“.')}</li>
          <li>{t('Today (0 to 10): who can steer the running network now. Nine criteria, A1 to A5, B1 to B3 and C3.', 'Heute (0 bis 10): Wer kann das laufende Netz jetzt steuern? Neun Kriterien, A1 bis A5, B1 bis B3 und C3.')}</li>
          <li>{t('Launch (at most 9): did the creators have a lead at the start?', 'Start (höchstens 9): Hatten die Macher am Start einen Vorsprung?')}</li>
          <li>{t('Rule fidelity (0 to 10): has anyone intervened or changed the rules? Criteria B5 and B6, shown a second time with only the B5 interventions of the last ten years.', 'Regeltreue (0 bis 10): Wurde eingegriffen oder wurden die Regeln geändert? Kriterien B5 und B6, ein zweites Mal mit nur den B5-Eingriffen der letzten zehn Jahre.')}</li>
          <li>{t('More points mean less concentration or intervention. Each figure is a range, because several settings could reasonably be different. The site shows no place in a ranking.', 'Mehr Punkte heißen weniger Bündelung oder Eingriff. Jede Angabe ist eine Spanne, weil man mehrere Einstellungen vertretbar anders wählen kann. Die Seite zeigt keinen Platz in einer Rangliste.')}</li>
        </ol>
        <div id="ten" className="scroll-mt-20 rounded-md border border-[#e8b85a]/50 px-4 py-3">
          <h3 className="text-xl text-[#ffe2a0]">{t('Nobody gets a 10 for today or for the launch', 'Für Heute und Start bekommt niemand eine 10')}</h3>
          <p className="mt-2">{t('Someone always makes the start, human or AI: someone writes the code, someone takes it in and someone runs the sites through which a network is found. Where the limits lie is a setting of the model.', 'Am Anfang steht immer jemand, ob Mensch oder KI: Jemand schreibt den Code, jemand übernimmt ihn, und jemand betreibt die Seiten, über die ein Netz gefunden wird. Wo die Obergrenzen liegen, ist eine Festlegung des Modells.')}</p>
          <p className="mt-2">{t(`In numbers: the launch ends at 9. In “Today”, B1 ends at ${num(lang, maxPoints('B1'))} points, B2 at ${num(lang, maxPoints('B2'))}, B3 at ${num(lang, maxPoints('B3'))} and A3 at ${num(lang, maxPoints('A3'))}. The B2 and B3 limits apply to the documented value; the shifting in the range calculation can move a single run a little above them. Rule fidelity is different: it only counts what happened, so it can reach 10.`, `In Zahlen: Der Start reicht bis 9. Bei „Heute“ reicht B1 bis ${num(lang, maxPoints('B1'))} Punkte, B2 bis ${num(lang, maxPoints('B2'))}, B3 bis ${num(lang, maxPoints('B3'))} und A3 bis ${num(lang, maxPoints('A3'))}. Die Grenzen bei B2 und B3 gelten für den belegten Wert; die Verschiebung in der Spannenrechnung kann einzelne Durchläufe etwas darüber heben. Die Regeltreue ist anders: Sie zählt nur, was geschah, und kann deshalb 10 erreichen.`)}</p>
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
        <h3 className="text-xl text-white">{t('Today', 'Heute')}</h3>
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
              {HEUTE_IDS.map((id) => {
                const c = localizeCriterion(byId(id), lang);
                const row = rawOf('bitcoin', id);
                const e = evidenceFor('bitcoin')[id];
                return (
                  <tr key={id} className="border-b border-white/10">
                    <td className="py-1 pr-2"><a className="hover:underline" href="#criteria">{id}</a> {c.name}</td>
                    <td className="py-1 pr-2 text-right font-mono">{typeof row.rawValue === 'number' ? num(lang, row.rawValue) : isBounds(row.rawValue) ? row.rawValue.map((v) => num(lang, v)).join(' / ') : '–'}</td>
                    <td className="py-1 pr-2 text-right font-mono">{row.score === null ? '–' : fmt1(lang, row.score)}</td>
                    <td className="hidden py-1 text-white/60 sm:table-cell">{BASIS[basisOf(id, e)][lang]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p>{t(`C3 does not apply to Bitcoin. The mean of the chain points and the mean of the power points are weighted, each with 0.3 to 0.5. With all readings and variations, “Today” is ${span(btc.heute)}.`, `C3 trifft bei Bitcoin nicht zu. Aus den Kettenpunkten und den Machtpunkten wird je ein Mittelwert gebildet, und beide werden mit 0,3 bis 0,5 gewichtet. Mit allen Lesarten und Schwankungen liegt „Heute“ bei ${span(btc.heute)}.`)}</p>
        <h3 className="pt-2 text-xl text-white">{t('Launch and rule fidelity', 'Start und Regeltreue')}</h3>
        <p>{t(`Launch: ${span(btc.start)}, see the rule below. Rule fidelity: ${span(btc.regelAlle)} with all events, ${span(btc.regelZehn)} when B5 counts only the last ten years.`, `Start: ${span(btc.start)}, siehe die Regel unten. Regeltreue: ${span(btc.regelAlle)} mit allen Eingriffen, ${span(btc.regelZehn)}, wenn B5 nur die letzten zehn Jahre zählt.`)} {t('Details: ', 'Einzelheiten: ')}<Link className={link} href={href('/projects/bitcoin')}>{t('Bitcoin project page', 'Projektseite Bitcoin')}</Link>.</p>
      </Section>

      <Section id="criteria" title={t('The criteria', 'Die Kriterien')}>
        <p>{t('Open a criterion to see how it is counted, its table, why it is counted that way, an example and what stays open. Where a table says “8 to 7”, the points move evenly from 8 at the start of the band to 7 at its end. A value beyond the last band gets that band’s end number. At the border between two bands the points can jump.', 'Ein Kriterium öffnen zeigt: wie gezählt wird, die Tabelle, den Grund, ein Beispiel und was offen bleibt. Steht in einer Tabelle „8 bis 7“, gleiten die Punkte gleichmäßig von 8 am Anfang der Stufe auf 7 am Ende. Ein Wert über der letzten Stufe bekommt deren Endzahl. An der Grenze zwischen zwei Stufen können die Punkte springen.')}</p>
        {(['chain', 'macht', 'regel'] as const).map((group) => (
          <div key={group}>
            <h3 className="mb-1 mt-4 text-xl text-white">{CATEGORY[group][lang]}</h3>
            {GROUPS[group].map((id) => <CriterionBlock key={id} lang={lang} base={byId(id)} />)}
          </div>
        ))}
        <p className="text-sm text-white/65">{t('B4 (upgrade keys and treasury) stays on the project pages but does not count in 2.0 and is not asked in the calculator: no such key was found for any of the eight networks, and whether one party alone can change the rules is asked directly. C1 and C2 are replaced by the rule for the launch.', 'B4 (Upgrade-Schlüssel und Kasse) bleibt auf den Projektseiten sichtbar, zählt in 2.0 aber nicht und wird im Rechner nicht abgefragt: Bei keinem der acht Netze wurde ein solcher Schlüssel gefunden, und ob eine Stelle allein die Regeln ändern kann, wird direkt gefragt. C1 und C2 sind durch die Regel für den Start ersetzt.')}</p>
      </Section>

      <Section id="start" title={t('Launch', 'Start')}>
        <p>{t('Two shares are looked at, and the larger disadvantage counts. They are never added up.', 'Zwei Anteile werden angesehen, und es zählt der größere Nachteil. Sie werden nie addiert.')}</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>{t('Allocation: coins reserved for founders, team, foundation or company in the first block or in the rules, as a share of the supply at launch.', 'Zuteilung: im Startblock oder Regelwerk für Gründer, Team, Stiftung oder Firma reserviert, als Anteil an der Menge beim Start.')}</li>
          <li>{t(`Early own mining of the same people, as a share of the supply issued today. There is no complete measurement for any network here; then the chosen Bitcoin estimate of ${pct(ERSATZ)} is used. It is an attribution, not a proven upper limit.`, `Frühes eigenes Schürfen derselben, als Anteil an der heute ausgegebenen Menge. Eine vollständige Messung liegt für kein Netz vor; dann wird mit der gewählten Bitcoin-Schätzung von ${pct(ERSATZ)} gerechnet. Sie ist eine Zuschreibung, keine bewiesene Obergrenze.`)}</li>
        </ul>
        <BandTable lang={lang} unit="%" bands={[0, 5, 10, 20, 50].map((from, i, a) => ({ from, below: a[i + 1] ?? 100, points: [punkte(from)!, punkte(a[i + 1] ?? 100)!] }))} />
        <p>{t('Half a point is taken off each if it is not documented that the actual launch time was publicly announced in advance, and that the software was publicly released by the first block at the latest. A secret start before the public one, of unknown size, gives 0 points. A network that split off takes over the launch of the one it came from. If mining is measured only in part, the larger of the documented share and the estimate counts. A share of 100% gives 0 points, and deductions never go below 0.', 'Je ein halber Punkt wird abgezogen, wenn nicht belegt ist, dass der tatsächliche Starttermin vorher öffentlich angekündigt war, und dass die Software spätestens zum ersten Block öffentlich freigegeben war. Ein heimlicher Start vor dem öffentlichen, mit unbekannter Größe, gibt 0 Punkte. Eine Abspaltung übernimmt den Start ihres Ursprungs. Ist das Schürfen nur zum Teil gemessen, zählt der größere Wert aus belegtem Anteil und Schätzung. Ein Anteil von 100 % gibt 0 Punkte, und Abzüge führen nie unter 0.')}</p>
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={t('Launch per network', 'Start je Netz')}>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/20 text-white/60">
                <th className="py-1 pr-2 text-left font-normal">{t('Network', 'Netz')}</th>
                <th className="py-1 pr-2 text-right font-normal">{t('Allocation', 'Zuteilung')}</th>
                <th className="py-1 pr-2 text-right font-normal">{t('Early mining', 'Frühes Schürfen')}</th>
                <th className="py-1 pr-2 text-right font-normal">{t('Open', 'Offen')}</th>
                <th className="py-1 text-right font-normal">{t('Launch', 'Start')}</th>
              </tr>
            </thead>
            <tbody>
              {nets.map((p) => {
                const n: { zuteilung?: number; schuerfen?: number[]; offen?: number } = NETZE[p.id as keyof typeof NETZE];
                return (
                  <tr key={p.id} className="border-b border-white/10">
                    <td className="py-1 pr-2">{p.name}</td>
                    <td className="py-1 pr-2 text-right font-mono">{pct(n.zuteilung ?? 0)}</td>
                    <td className="py-1 pr-2 text-right font-mono">{n.schuerfen ? n.schuerfen.map((v) => num(lang, Math.round(v * 100) / 100)).join(' / ') + ' %' : `${pct(ERSATZ)}*`}</td>
                    <td className="py-1 pr-2 text-right font-mono">{n.offen ?? 0}</td>
                    <td className="whitespace-nowrap py-1 text-right font-mono">{span(p.stand.start)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-white/65">{t('* Not measured, the Bitcoin estimate is used. Actually it may have been more or less. The period that counts as “early” is that of the respective study. “Open” is the number of the two questions without evidence. For Bitcoin and Bitcoin Cash two estimates for the founder are calculated (600,000 and 1,097,650 BTC); neither the identity of the miner nor the full amount is proven.', '* Nicht gemessen, es gilt die Bitcoin-Schätzung. Tatsächlich kann es mehr oder weniger gewesen sein. Als „früh“ gilt der Zeitraum der jeweiligen Untersuchung. „Offen“ ist die Zahl der beiden Fragen ohne Beleg. Bei Bitcoin und Bitcoin Cash werden zwei Schätzungen für den Gründer gerechnet (600.000 und 1.097.650 BTC); weder die Identität des Miners noch die vollständige Menge ist belegt.')}</p>
      </Section>

      <Section id="rules" title={t('Rules that apply everywhere', 'Regeln, die überall gelten')}>
        <ol className="list-decimal space-y-2 pl-6">
          {rules.map(([en, enText, d, deText]) => <li key={en}><strong>{t(en, d)}</strong> {t(enText, deText)}</li>)}
        </ol>
      </Section>

      <Section id="range" title={t('The range', 'Die Spanne')}>
        <p>{t('A single number with a decimal looks more exact than it is. So the figures are given as ranges.', 'Eine einzelne Kommazahl sieht genauer aus, als sie ist. Deshalb werden Spannen gezeigt.')}</p>
        <RangeChart lang={lang} />
        <p>{t(`“Today” and “Rule fidelity” are calculated ${num(lang, RUNS)} times with a fixed start value (${SEED}), so that a second person gets the same numbers. In every run:`, `„Heute“ und „Regeltreue“ werden ${num(lang, RUNS)}-mal mit festem Startwert (${SEED}) gerechnet, damit auch andere auf dieselben Zahlen kommen. In jedem Durchlauf:`)}</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>{t('Weights (Today): chain and power 0.3 to 0.5 each.', 'Gewichte (Heute): Kette und Macht je 0,3 bis 0,5.')}</li>
          <li>{t('Tables: the points s of a criterion become 10 × (s/10)^k, k between 0.7 and 1.4, drawn separately for each criterion and the same for all networks. This mimics stricter or milder tables.', 'Tabellen: Aus den Punkten s eines Kriteriums wird 10 × (s/10)^k, k zwischen 0,7 und 1,4, je Kriterium gezogen und für alle Netze gleich. So werden strengere und mildere Tabellen nachgestellt.')}</li>
          <li>{t('B1, B2, B3: a documented value is also moved by up to 1 up or down (B1 at most 9), because what counts involves judgement.', 'B1, B2, B3: Ein belegter Wert wird zusätzlich um bis zu 1 nach oben oder unten verschoben (B1 höchstens 9), weil beim Zählen auch geurteilt wird.')}</li>
          <li>{t('Second readings: where two counts or two sources stand side by side, one is drawn. This concerns B2 (by heads or by shares), hosting at Ethereum, Monero nodes and B6 at Dogecoin and Kaspa.', 'Zweite Lesarten: Wo zwei Zählweisen oder zwei Quellen nebeneinander stehen, wird eine gezogen. Das betrifft B2 (nach Köpfen oder nach Anteilen), das Hosting bei Ethereum, die Monero-Nodes sowie B6 bei Dogecoin und Kaspa.')}</li>
        </ul>
        <p>{t('Who produced the blocks (A1, A2) is not drawn: every reading is calculated on its own, and the range of “Today” reaches from the lowest lower end to the highest upper end of these readings. One of these readings is a fixed stress case for every network except Ethereum Classic: all blocks or stake without a known party go to the largest one. It is as of December 29, 2026 and is not updated daily; for Bitcoin it is 2 parties and 91% for the five largest, next to the readings 3 and 82%, and 2 and 90%. For Monero nodes, two measurements with different methods (24 February and 29 November 2026) count half each; this is a modelling choice. The two weights are drawn independently of each other, and the weighted sum of the two group means is divided by the sum of the weights. For each reading the values at rank 1,000 and 19,000 of the 20,000 sorted results are taken (5th to 95th percentile), which leaves out the most extreme ones. In the tables for shares the last band is calculated up to 101, so a share of 100% does not land exactly on the end value: about 1.05 points for A2, 1.10 for A4 and 0.05 for C3.', 'Wer die Blöcke erzeugt hat (A1, A2), wird nicht ausgelost: Jede Lesart wird für sich gerechnet, und die Spanne von „Heute“ reicht von der niedrigsten Untergrenze bis zur höchsten Obergrenze dieser Lesarten. Eine dieser Lesarten ist bei jedem Netz außer Ethereum Classic ein fester Belastungsfall: Alle Blöcke oder Anteile ohne bekannten Beteiligten gehen an den größten. Er hat den Stand 29. Dezember 2026 und wird nicht täglich nachgeführt; bei Bitcoin sind das 2 Beteiligte und 91 % für die fünf größten, neben den Lesarten 3 und 82 % sowie 2 und 90 %. Bei den Monero-Nodes zählen zwei Messungen mit verschiedener Methode (24.02. und 29.11.2026) je zur Hälfte; das ist eine Modellentscheidung. Die beiden Gewichte werden unabhängig voneinander gezogen, und die gewichtete Summe der zwei Gruppenmittel wird durch die Summe der Gewichte geteilt. Je Lesart werden die Werte an Rang 1.000 und 19.000 der 20.000 sortierten Ergebnisse genommen (5. bis 95. Perzentil), die äußersten fallen also weg. In den Tabellen für Anteile wird die letzte Stufe bis 101 gerechnet, 100 % treffen deshalb nicht genau den Endwert: bei A2 etwa 1,05 Punkte, bei A4 1,10 und bei C3 0,05.')}</p>
        <p>{t(`“Rule fidelity” counts in its second figure only the B5 interventions since ${formatDate(WINDOW_START, lang)}; B6 stays as it is. “Launch” is not drawn; its range comes from the two estimates for Bitcoin.`, `Die zweite Angabe der „Regeltreue“ zählt bei B5 nur Eingriffe seit dem ${formatDate(WINDOW_START, lang)}; B6 bleibt gleich. Der „Start“ wird nicht gelost; seine Spanne kommt aus den zwei Schätzungen zu Bitcoin.`)}</p>
        <p className="border-l-[3px] border-[#e8b85a] pl-4">{t('The ranges show how chosen assumptions affect the result. They give neither the probability of an attack nor how certain an order of networks is in reality. Of the 28 pairs of the eight networks, 14 keep the same order in “Today” in at least 95% of the runs under every attribution of the blocks.', 'Die Spannen zeigen, wie sich ausgewählte Annahmen auf das Ergebnis auswirken. Sie geben weder die Wahrscheinlichkeit eines Angriffs noch die Sicherheit einer Rangfolge in der Wirklichkeit an. Von den 28 Paaren der acht Netze behalten 14 bei „Heute“ unter jeder Blockzuordnung in mindestens 95 % der Durchläufe dieselbe Reihenfolge.')}</p>
        <h3 className="pt-2 text-xl text-white">{t('Recalculate it yourself', 'Selbst nachrechnen')}</h3>
        <p>
          {t('Values and tables are in ', 'Werte und Tabellen stehen in ')}
          <a className={link} href="/scores.json">scores.json</a>
          {t('. The corrections to the data, the rules for the range and the values for the launch are in the code: ', '. Die Korrekturen an den Daten, die Regeln der Spanne und die Werte zum Start stehen im Code: ')}
          <a className={link} href="https://github.com/maxim91136/notsodefi/tree/main/src/lib/model20" target="_blank" rel="noopener noreferrer">lib/model20</a>.
        </p>
      </Section>

      <Section id="changes" title={t('What 2.0 changes compared with 1.3, and why', 'Was 2.0 gegenüber 1.3 ändert und warum')}>
        <ul className="list-disc space-y-2 pl-6">
          {CHANGES_20.map((c) => <li key={c.en[0]}><strong>{c[lang][0]}</strong> {c[lang][1]}</li>)}
        </ul>
        <p>{t('The two versions measure different things. Their numbers cannot be compared directly. “Rules” is shown here with all events.', 'Die beiden Versionen messen Verschiedenes. Ihre Zahlen sind nicht direkt vergleichbar. Die Regeltreue steht hier mit allen Eingriffen.')}</p>
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={t('Results of 1.3 and 2.0', 'Ergebnisse von 1.3 und 2.0')}>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/20 text-white/60">
                <th className="py-1 pr-2 text-left font-normal">{t('Network', 'Netz')}</th>
                <th className="py-1 pr-2 text-right font-normal">1.3</th>
                <th className="py-1 pr-2 text-right font-normal">{t('Today', 'Heute')}</th>
                <th className="py-1 pr-2 text-right font-normal">Start</th>
                <th className="py-1 text-right font-normal">{t('Rules', 'Regeltreue')}</th>
              </tr>
            </thead>
            <tbody>
              {nets.map((p) => (
                <tr key={p.id} className="border-b border-white/10">
                  <td className="py-1 pr-2">{p.name}</td>
                  <td className="whitespace-nowrap py-1 pr-2 text-right font-mono text-white/60">{span(bySlug('v1-3')!.projects.find((x) => x.id === p.id)!.range!)}</td>
                  <td className="whitespace-nowrap py-1 pr-2 text-right font-mono">{span(p.stand.heute)}</td>
                  <td className="whitespace-nowrap py-1 pr-2 text-right font-mono">{span(p.stand.start)}</td>
                  <td className="whitespace-nowrap py-1 text-right font-mono">{span(p.stand.regelAlle)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p><Link className={link} href={href('/methodology/v1-3')}>{t('Read model 1.3 in full', 'Modell 1.3 vollständig lesen')}</Link></p>
      </Section>

      <Section id="weights" title={t('Why this way', 'Warum so')}>
        <p>{t('Chain and power count equally, because both are necessary. A widely spread network means little if one body can change its rules; open rules mean little if two pools produce the blocks.', 'Kette und Macht zählen gleich viel, weil beide nötig sind. Ein breit verteiltes Netz bedeutet wenig, wenn eine Stelle die Regeln ändern kann; offene Regeln bedeuten wenig, wenn zwei Pools die Blöcke erzeugen.')}</p>
        <p>{t('Launch and rule fidelity stand on their own. The start happened once and the interventions are history; mixed into one number with today, nobody could tell which of them moved it. A fair start does not make a network decentralized today, and an unfair one does not rule out that it becomes so.', 'Start und Regeltreue stehen für sich. Der Start liegt zurück, und die Eingriffe sind Geschichte. Würde man beides mit „Heute“ in eine Zahl mischen, wäre nicht mehr zu erkennen, was sie bewegt. Ein fairer Start macht ein Netz heute nicht dezentral, und ein unfairer schließt nicht aus, dass es das noch wird.')}</p>
        <p>{t('Within a group all criteria count equally. That is a setting too: no evidence says one of them matters exactly twice as much as another. The model is meant for any project; anyone can check one in the calculator.', 'Innerhalb einer Gruppe zählen alle Kriterien gleich viel. Auch das ist eine Festlegung: Nichts belegt, dass eines genau doppelt so wichtig wäre wie ein anderes. Das Modell soll für jedes Projekt gelten; jedes weitere lässt sich im Rechner prüfen.')}</p>
      </Section>

      <Section id="limits" title={t('What this does not show', 'Was das nicht zeigt')}>
        <p>{t('Decentralization is not quality. Price, market value, locked money, speed, usability and the reputation of a team are left out on purpose.', 'Dezentralisierung ist nicht Qualität. Kurs, Marktwert, gebundenes Geld, Tempo, Bedienbarkeit und der Ruf eines Teams bleiben bewusst außen vor.')}</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>{t('What counts in B1 to B3, in some cases in A3 and for the launch, and how the B5 events are classed, is decided by one person. There is no independent expert review.', 'Was in B1 bis B3, teils in A3 und beim Start zählt und wie die B5-Ereignisse eingestuft sind, entscheidet eine Person. Ein unabhängiges Gutachten gibt es nicht.')}</li>
          <li>{t('A1 counts pool names or attributed providers (that they are independent is not proven), B2 counts who merges code, B6 does not see soft forks. Each of them shows a part of the question.', 'A1 zählt Poolnamen oder zugeordnete Anbieter (dass sie unabhängig sind, ist nicht belegt), B2 zählt, wer Code übernimmt, B6 sieht keine Soft Forks. Jedes zeigt einen Teil der Frage.')}</li>
          <li>{t('Who holds the coins today is not part of any figure. Market depth, the probability of an attack and the time to recovery are not measured.', 'Wer die Coins heute hält, geht in keine Angabe ein. Markttiefe, Wahrscheinlichkeit eines Angriffs und Dauer bis zur Erholung werden nicht gemessen.')}</li>
          <li>{t('Who grants or removes the right to merge code is not documented for all eight networks and is part of no figure.', 'Wer das Recht vergibt oder entzieht, Code zu übernehmen, ist nicht für alle acht Netze belegt und geht in keine Angabe ein.')}</li>
          <li>{t('The figures apply only to the eight networks shown. They are ratings from public sources, not accusations against any person, company or foundation.', 'Die Angaben gelten nur für die acht gezeigten Netze. Sie sind Bewertungen nach öffentlichen Quellen, keine Beschuldigung gegen Personen, Firmen oder Stiftungen.')}</li>
          <li>{t('The data are of different ages and measured in different ways.', 'Die Daten sind verschieden alt und verschieden gemessen.')}</li>
          <li>{t('It shows the state today and the past, not where a network is going.', 'Gezeigt werden Stand und Vergangenheit, nicht die Entwicklung.')}</li>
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
