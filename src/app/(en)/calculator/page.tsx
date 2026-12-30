'use client';

import { useEffect, useState, useDeferredValue, useMemo } from 'react';
import Link from 'next/link';
import { CoinPicker } from '@/components/calculator/CoinPicker';
import { COIN_NAMES, securityOf } from '@/lib/data/coin-names';
import { CopyButton } from '@/components/missing/CopyButton';
import { Card, CardContent, CardHeader, VaultDial } from '@/components/ui';
import { scoreGlow } from '@/components/ui/ScoreRing';
import {
  getAllCriteria,
  isBounds,
  pointsOf,
  type RawValue,
} from '@/lib/framework';
import { bandValue, b2FromPeople, completeness, fromHash, mergesFromHash, startFromHash, parseMerges, toHash, inBand, unitOf, valuesFromScores, withValue, cleanName, networkByName, whose, type CalcValues, type RatedNetwork } from '@/lib/calculator';
import { CALC_IDS, EMPTY_EXTRA, backed, extraFromHash, extraToHash, figures, networkEntries, sameExtra, share, shareable, startFigure, type Extra } from '@/lib/calculator';
import type { Range } from '@/lib/framework/range';
import { stand } from '@/lib/data/modell20';
import { getProjectsByScore } from '@/lib/data';
import { mergeValue } from '@/lib/framework/merges';
import { fmtRange, mid } from '@/lib/range-format';
import { getScoreTextColor } from '@/lib/utils';
import { ModelStatus } from '@/components/scores/ModelStatus';
import { useLang } from '@/components/layout/LangProvider';
import { localizeCriterion } from '@/lib/i18n/de-framework';
import { MethodHint } from '@/components/calculator/MethodHint';
import { scorePrompt } from '@/lib/framework/prompt';
import { fmt1, localePath, type Lang } from '@/lib/i18n';

/** The listed networks with their entries, to tell a rating of NotSoDeFi from the reader's own result. */
const RATED: (RatedNetwork & { extra: Extra })[] = getProjectsByScore().map((p) => {
  const { values, extra } = networkEntries(p.id, valuesFromScores(p.scores.criterionScores));
  return { id: p.id, name: p.name, symbol: p.symbol, values, extra };
});

const CALC_CRITERIA = getAllCriteria().filter((c) => CALC_IDS.includes(c.id));
const MODEL = '2.0';

export default function CalculatorPage() {
  const lang = useLang();
  const de = lang === 'de';
  const [values, setValues] = useState<CalcValues>({});
  const [extra, setExtra] = useState<Extra>(EMPTY_EXTRA);
  // The reader's own count behind B2; any other entry for B2 replaces it.
  const [merges, setMerges] = useState<number[]>([]);

  const [name, setName] = useState('');
  const coin = cleanName(name);

  const byId = (...ids: string[]) => ids.map((id) => CALC_CRITERIA.find((c) => c.id === id)!);

  const [shared, setShared] = useState(false);
  const [startedFrom, setStartedFrom] = useState<string | null>(null);
  useEffect(() => {
    const fromLink = fromHash(window.location.hash, CALC_CRITERIA);
    const extraLink = extraFromHash(window.location.hash);
    if (Object.keys(fromLink).length === 0 && sameExtra(extraLink, EMPTY_EXTRA)) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the hash exists only in the browser, after the first render
    setValues(fromLink);
    setExtra(extraLink);
    setMerges(mergesFromHash(window.location.hash, fromLink));
    setStartedFrom(startFromHash(window.location.hash, RATED));
    setShared(true);
  }, []);

  const handleChange = (id: string, value: RawValue | undefined) => {
    if (id === 'B2') setMerges([]);
    setValues((prev) => withValue(prev, id, value));
  };
  const handleMerges = (list: number[]) => {
    setMerges(list);
    setValues((prev) => withValue(prev, 'B2', list.length ? mergeValue(list).value : undefined));
  };
  const load = (n: (typeof RATED)[number]) => {
    setValues(n.values);
    setExtra(n.extra);
    setMerges([]);
    setStartedFrom(n.id);
    setShared(false);
    // A coin of one's own keeps its name: then the values are only a starting point.
    if (!coin || networkByName(coin, RATED)) setName(n.name);
  };

  const named = networkByName(coin, RATED);
  let owner = whose(coin, values, startedFrom, RATED);
  // Unchanged criteria but another launch is no longer the rating of NotSoDeFi.
  if (owner.kind === 'rating') {
    const { network } = owner;
    if (!sameExtra(extra, RATED.find((n) => n.id === network.id)!.extra)) owner = { kind: 'variant', network };
  }
  const shownName = (owner.kind === 'other' ? coin : owner.network.name) || (de ? 'Dein Coin' : 'Your coin');
  const symbol = COIN_NAMES.find(([n]) => n.toLowerCase() === coin.toLowerCase())?.[1];

  const variantOf = owner.kind === 'variant' ? owner.network.id : undefined;
  // 20,000 runs, so the result follows the input with a short delay.
  const deferredValues = useDeferredValue(values);
  const deferredExtra = useDeferredValue(extra);
  const own = useMemo(() => figures(deferredValues, deferredExtra), [deferredValues, deferredExtra]);
  // A rating shows exactly the published figures, with all their second readings.
  const official = owner.kind === 'rating' ? stand()[owner.network.id] : null;
  const heute = official ? official.heute : own.heute;
  const startRange = official ? official.start : startFigure(extra);
  const regel = official ? official.regelAlle : own.regel;
  const { rated, total, unknown, open } = completeness(values, CALC_CRITERIA);
  const hasAnyValue = rated + unknown > 0 || !sameExtra(extra, EMPTY_EXTRA);
  const link = [toHash(values, CALC_CRITERIA, merges, variantOf), extraToHash(extra)].filter(Boolean).join('&');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      <h1 className="text-4xl font-bold mb-4">{de ? 'Rechner: Heute, Start, Regeltreue' : 'Calculator: Today, Launch, Rule fidelity'}</h1>
      <ModelStatus lang={lang} className="mb-4" />
      <p className="text-white/60 max-w-2xl mb-8">
        {de
          ? 'Tippe je Kriterium die passende Stufe an oder gib den genauen Wert ein. Das Ergebnis rechnet sich sofort mit. Fehlt dir die Quelle, wähle „Unbekannt“ oder lass das Feld leer: Es zählt wie der schlechteste Wert. „Trifft nicht zu“ gibt es nur, wo ein Beleg zeigt, dass es keine Abstimmung gibt.'
          : 'Tap the band that fits each criterion, or enter the exact value. The result updates right away. If you have no source, choose “Unknown” or leave the field empty: it counts as the worst value. “Does not apply” exists only where a source shows that there is no vote.'}
      </p>

      {shared && (
        <p className="mb-6 border-l-[3px] border-[#e8b85a] bg-[#e8b85a]/[0.06] px-5 py-4 text-[15px] text-[#d9c9a8]">
          {owner.kind === 'rating'
            ? de
              ? `Dieser Link enthält unverändert die Werte, mit denen NotSoDeFi ${owner.network.name} bewertet (Modell ${MODEL}).`
              : `This link holds, unchanged, the values with which NotSoDeFi rates ${owner.network.name} (model ${MODEL}).`
            : de
            ? 'Diese Werte kommen aus einem Link, den jemand geteilt hat. Sie sind keine Bewertung von NotSoDeFi. Prüf sie, bevor du ihnen traust.'
            : 'These values come from a link somebody shared. They are not a NotSoDeFi rating. Check them before you trust them.'}
        </p>
      )}

      <div className="safe mb-4 p-4 sm:p-5">
        <label htmlFor="calc-name" className="block text-lg font-semibold text-white">
          {de ? 'Welchen Coin prüfst du?' : 'Which coin are you checking?'}
        </label>
        <CoinPicker value={name} onChange={setName} de={de} />
        <p id="calc-name-note" className="mt-2 text-xs text-white/60">
          {de ? 'Freiwillig. Die Liste ist eine Eingabehilfe, bewertet sind davon nur acht Netze. Der eingetippte Name bleibt in deinem Browser und steht nicht im Link zum Teilen.' : 'Optional. The list is an input aid; eight of its networks are rated. The name you type stays in your browser and is not part of the share link.'}
        </p>
        {named && (
          <div className="mt-4 flex flex-col gap-3 border-t border-[#e8b85a]/25 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <NetworkRating network={named} lang={lang} />
            {owner.kind !== 'rating' && (
              <button type="button" onClick={() => load(RATED.find((n) => n.id === named.id)!)} className="btn-ghost min-h-11 flex-none rounded-sm px-4 text-sm font-semibold">
                {de ? 'Diese Werte laden' : 'Load these values'}
              </button>
            )}
          </div>
        )}
      </div>

      <MethodHint lang={lang} coin={coin} />

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
        <CopyButton
          text={scorePrompt(lang, symbol && symbol !== coin ? `${coin} (${symbol})` : coin, named && `https://notsodefi.com${localePath(lang, `/projects/${named.id}`)}`, securityOf(coin))}
          label={de ? 'KI-Prompt kopieren' : 'Copy AI prompt'}
          done={de ? 'Kopiert' : 'Copied'}
        />
        <p className="text-xs text-white/60">
          {de
            ? `Füg den Prompt in eine KI deiner Wahl ein, sie sammelt die Werte zu ${coin || 'deinem Coin, den du dort noch einträgst'}. Prüf sie danach selbst, eine KI kann sich irren.`
            : `Paste it into the AI of your choice and it collects the values for ${coin || 'your coin, which you add there'}. Check them yourself afterwards, an AI can be wrong.`}
        </p>
      </div>
      <p className="mb-4 -mt-2 text-xs text-white/55">
        {de
          ? 'Getestet am 27.12.2026 mit Gemini in der Standardeinstellung: Die KI sucht damit im Web. Bei anderen KIs die Websuche einschalten. Prüf die Quellen, nicht jede belegt die genannte Zahl, und trag die Werte hier ein, rechnen kann die KI sie nicht zuverlässig.'
          : 'Tested on 27 December 2026 with Gemini in its default setting: the AI searches the web with it. With other assistants, switch web search on. Check the sources, not every one backs the number it gives, and enter the values here, an AI cannot calculate the figures reliably.'}
      </p>

      <div className="mb-6 flex flex-col gap-3 rounded-sm border border-white/15 p-4 sm:flex-row sm:items-end sm:justify-between">
        <label className="flex flex-col gap-2 text-sm text-white/80">
          <span>
            {de ? 'Oder mit den Werten eines bewerteten Netzes beginnen' : 'Or start with the values of a rated network'}
            <span className="block text-xs text-white/55">{de ? 'Füllt die Kriterien unten aus, damit du vergleichen kannst.' : 'Fills in the criteria below so you can compare.'}</span>
          </span>
          <select
            value=""
            onChange={(e) => {
              const n = RATED.find((x) => x.id === e.target.value);
              if (n) load(n);
            }}
            className="min-h-11 w-full rounded-sm border border-white/20 bg-[#1b140d] text-base text-white sm:w-72 sm:text-sm"
          >
            <option value="">{de ? 'Netz wählen …' : 'Choose a network …'}</option>
            {RATED.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={() => { setValues({}); setExtra(EMPTY_EXTRA); setMerges([]); setName(''); setStartedFrom(null); setShared(false); }}
          disabled={!hasAnyValue && !name}
          className="btn-ghost min-h-11 rounded-sm px-4 text-sm font-semibold disabled:opacity-40"
        >
          {de ? 'Alles leeren' : 'Clear all'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Input Forms */}
        <div className="lg:col-span-3 space-y-6">
          <CriteriaForm
            title={de ? 'Heute: Kette' : 'Today: chain'}
            description={de ? 'Das laufende Netz' : 'The running network'}
            lang={lang}
            criteria={byId('A1', 'A2', 'A3', 'A4', 'A5')}
            values={values}
            onChange={handleChange}
            color="blue"
          />
          <CriteriaForm
            title={de ? 'Heute: Macht' : 'Today: power'}
            description={de ? 'Wer steuern kann' : 'Who can steer'}
            lang={lang}
            criteria={byId('B1', 'B2', 'B3', 'C3')}
            merges={merges}
            onMerges={handleMerges}
            values={values}
            onChange={handleChange}
            color="purple"
          />
          <AloneForm lang={lang} extra={extra} onChange={setExtra} />
          <LaunchForm lang={lang} extra={extra} onChange={setExtra} />
          <CriteriaForm
            title={de ? 'Regeltreue' : 'Rule fidelity'}
            description={de ? 'Eingriffe und Regeländerungen' : 'Interventions and rule changes'}
            lang={lang}
            criteria={byId('B5', 'B6')}
            values={values}
            onChange={handleChange}
            color="green"
          />
        </div>

        {/* Handy: Ergebnis als feste Leiste unten, damit es beim Ausfüllen sichtbar bleibt */}
        {hasAnyValue && (
          <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-black/90 backdrop-blur px-4 py-3" aria-live="polite">
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="min-w-0 font-mono text-white/70">
                <span className="block truncate">{shownName}</span>
                {(owner.kind === 'variant' || owner.kind === 'own') && <span className="block text-xs text-white/60">{ownLabel(owner.kind, de, shared)}</span>}
              </span>
              <span className="text-xs text-white/50">{rated} / {total}</span>
              <span className={`font-mono text-xl font-semibold ${heute ? getScoreTextColor(mid(heute)) : 'text-white/60'}`}>{de ? 'Heute' : 'Today'} {heute ? fmtRange(lang, heute) : '–'}</span>
            </div>
          </div>
        )}

        {/* Results Sidebar */}
        <div className="lg:col-span-1 pb-16 lg:pb-0">
          <div className="sticky top-24">
            <Card>
              <CardHeader>
                <h2 className="font-semibold text-white">{de ? 'Ergebnis' : 'Results'}</h2>
              </CardHeader>
              <CardContent className="space-y-6">
                {hasAnyValue ? (
                  <>
                    <div>
                      <p className="mb-3 break-words text-center text-2xl font-semibold text-white">{shownName}</p>
                      <VaultDial
                        value={heute ? fmtRange(lang, heute) : '–'}
                        caption={de ? 'Heute, von 10' : 'Today, out of 10'}
                        label={`${shownName}, ${de ? 'Heute' : 'Today'}: ${heute ? fmtRange(lang, heute) : (de ? 'zu wenig Angaben' : 'too few entries')}`}
                        arc={(heute?.low ?? 0) / 10}
                        arcTo={(heute?.high ?? 0) / 10}
                        arcColor={scoreGlow(heute ? mid(heute) : 0)}
                        detail="small"
                        className="max-w-[220px] mx-auto"
                      />
                      <WhoseNote owner={owner} lang={lang} shared={shared} />
                    </div>
                    <p className="text-center text-sm text-white/70">
                      {de ? `${rated} von ${total} Kriterien mit Wert` : `${rated} of ${total} criteria with a value`}
                      {unknown > 0 && (de ? `, ${unknown} unbekannt` : `, ${unknown} unknown`)}
                      {open > 0 && (de ? `, ${open} noch offen` : `, ${open} still open`)}.
                      {!heute && (
                        <span className="mt-1 block text-yellow-400">
                          {de ? '„Heute“ braucht mindestens 3 Werte zur Kette und 2 zur Macht.' : '“Today” needs at least 3 values on the chain and 2 on power.'}
                        </span>
                      )}
                      {heute && !official && !backed(extra) && (
                        <span className="mt-1 block text-yellow-400">
                          {de ? '„Heute“ ist auf 1,0 begrenzt, solange „keine Stelle allein“ nicht mit Quelle belegt ist.' : '“Today” is capped at 1.0 until “no single party” is backed by a source.'}
                        </span>
                      )}
                    </p>
                    <div className="space-y-3">
                      <ScoreRow label="Start" range={startRange} missing={de ? 'Zuteilung fehlt' : 'allocation missing'} lang={lang} />
                      <ScoreRow label={de ? 'Regeltreue' : 'Rule fidelity'} range={regel} missing="" lang={lang} />
                      {official && fmtRange(lang, official.regelZehn) !== fmtRange(lang, official.regelAlle) && (
                        <ScoreRow label={de ? 'Regeltreue, 10 Jahre' : 'Rule fidelity, 10 years'} range={official.regelZehn} missing="" lang={lang} />
                      )}
                    </div>
                    {(owner.kind === 'variant' || owner.kind === 'own') && (
                      <p className="text-center text-xs text-white/60">{de ? 'Eigene Werte werden ohne die zweiten Lesarten der Netzseite gerechnet, deshalb kann mehr abweichen als nur das Geänderte.' : 'Your own values are calculated without the second readings of the network page, so more than your change can differ.'}</p>
                    )}
                    <div className="text-center">
                      {shareable(extra) ? (
                      <CopyButton
                        text={`https://notsodefi.com${de ? '/de' : ''}/calculator#${link}`}
                        label={de ? 'Link zu diesen Werten kopieren' : 'Copy a link to these values'}
                        done={de ? 'Kopiert' : 'Copied'}
                      />
                      ) : (
                        <p className="text-sm text-yellow-400">{de ? 'Ein Anteil beim Start ist keine Zahl von 0 bis 100, oder die Quelle ist länger als 300 Zeichen. Erst korrigieren, dann lässt sich der Link kopieren.' : 'A share at the launch is not a number from 0 to 100, or the source is longer than 300 characters. Correct it to copy the link.'}</p>
                      )}
                      <p className="mt-2 text-xs text-white/60">
                        {variantOf
                          ? de ? 'Die Werte und das Netz, mit dem du begonnen hast, stehen nur im Link. Nichts wird gespeichert oder veröffentlicht.' : 'The values and the network you started from are only in the link. Nothing is stored or published.'
                          : de ? 'Die Werte stehen nur im Link. Nichts wird gespeichert oder veröffentlicht.' : 'The values are only in the link. Nothing is stored or published.'}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-white/10">
                      <p className="text-xs text-white/40 text-center">{de ? 'Es gibt keine Gesamtnote.' : 'There is no total score.'}</p>
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-white/40 text-center py-8">
                    {de ? 'Noch leer. Tippe eine Stufe an, dann erscheint hier dein Tresor.' : 'Still empty. Tap a band and your vault appears here.'}
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

const ownLabel = (kind: 'variant' | 'own', de: boolean, shared: boolean) =>
  kind === 'variant' && shared ? (de ? 'Geteilte Variante' : 'Shared variant') : kind === 'variant' ? (de ? 'Deine Variante' : 'Your variant') : de ? 'Deine Einschätzung' : 'Your estimate';

/** The published rating of a listed network, with a link to its page. */
function NetworkRating({ network, lang }: { network: RatedNetwork; lang: Lang }) {
  const de = lang === 'de';
  return (
    <p className="text-sm text-white/80">
      {de ? `NotSoDeFi bewertet ${network.name}: Heute ` : `NotSoDeFi rates ${network.name}: Today `}
      <strong className="whitespace-nowrap font-mono text-[#ffe2a0]">{fmtRange(lang, stand()[network.id].heute)}</strong>
      {de ? `, Start ${fmtRange(lang, stand()[network.id].start)}, Regeltreue ${fmtRange(lang, stand()[network.id].regelAlle)} (Modell ${MODEL}). ` : `, Launch ${fmtRange(lang, stand()[network.id].start)}, Rule fidelity ${fmtRange(lang, stand()[network.id].regelAlle)} (model ${MODEL}). `}
      <Link href={localePath(lang, `/projects/${network.id}`)} className="text-[#e8b85a] underline hover:text-[#ffe2a0]">
        {de ? 'Zur Bewertung' : 'See the rating'} →
      </Link>
    </p>
  );
}

/** Says under the result whose rating it is. Results for other coins are never a statement of NotSoDeFi. */
function WhoseNote({ owner, lang, shared }: { owner: ReturnType<typeof whose>; lang: Lang; shared: boolean }) {
  const de = lang === 'de';
  if (owner.kind === 'other') {
    return (
      <p className="mt-3 text-center text-xs text-white/60">
        {de ? 'Deine Einschätzung mit dem NotSoDeFi-Baukasten, keine Bewertung von NotSoDeFi.' : 'Your estimate with the NotSoDeFi toolkit, not a NotSoDeFi rating.'}
      </p>
    );
  }
  if (owner.kind === 'rating') {
    return (
      <p className="mt-3 text-center text-sm text-[#ffe2a0]">
        {de ? `Bewertung von NotSoDeFi, Modell ${MODEL}` : `Rating by NotSoDeFi, model ${MODEL}`}
        <Link href={localePath(lang, `/projects/${owner.network.id}`)} className="mt-1 block text-[#e8b85a] underline hover:text-[#ffe2a0]">
          {de ? 'Mit Begründung und Quellen' : 'With reasons and sources'} →
        </Link>
      </p>
    );
  }
  return (
    <div className="mt-3 text-center">
      <p className="mb-2 text-sm font-semibold text-white">
        {ownLabel(owner.kind, de, shared)}
      </p>
      <NetworkRating network={owner.network} lang={lang} />
    </div>
  );
}

function CriteriaForm({
  title,
  description,
  criteria,
  values,
  onChange,
  merges,
  onMerges,
  color,
  lang,
}: {
  lang: Lang;
  title: string;
  description: string;
  criteria: ReturnType<typeof getAllCriteria>;
  values: CalcValues;
  onChange: (id: string, value: RawValue | undefined) => void;
  merges?: number[];
  onMerges?: (merges: number[]) => void;
  color: 'blue' | 'purple' | 'green';
}) {
  const de = lang === 'de';
  const borderColors = {
    blue: 'border-blue-500/30',
    purple: 'border-purple-500/30',
    green: 'border-yellow-500/30',
  };
  const textColors = {
    blue: 'text-blue-400',
    purple: 'text-purple-400',
    green: 'text-yellow-400',
  };

  return (
    <Card className={borderColors[color]}>
      <CardHeader>
        <h2 className={`font-semibold ${textColors[color]}`}>{title}</h2>
        <p className="text-sm text-white/50">{description}</p>
      </CardHeader>
      <CardContent className="!py-1 max-sm:!px-4">
        {criteria.map((base) => {
          const criterion = localizeCriterion(base, lang);
          const v = values[criterion.id];
          const scored = v === undefined ? undefined : pointsOf(v, criterion);
          return (
          <details key={criterion.id} open={criterion.id === 'A1' || undefined} className="group border-b border-white/10 last:border-0">
            <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 py-2.5 hover:bg-white/5 [&::-webkit-details-marker]:hidden">
              <span className="w-7 flex-none font-mono text-sm text-white/60">{criterion.id}</span>
              <h3 id={`calc-${criterion.id}-name`} className="min-w-0 flex-1 text-[15px] font-medium leading-snug text-white">{criterion.name}</h3>
              {scored === null && <span className="flex-none text-sm text-white/60">{v === null ? (de ? 'trifft nicht zu' : 'does not apply') : de ? 'unbekannt' : 'unknown'}</span>}
              {scored !== undefined && scored !== null && (
                <span className={`flex-none font-mono font-bold ${getScoreTextColor(scored)}`}>{fmt1(lang, scored)}</span>
              )}
              <span aria-hidden="true" className="w-4 flex-none text-center font-mono text-lg text-[#e8b85a] transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="space-y-3 pb-5">
            <p className="text-sm text-white/70">{criterion.description}</p>
            {isBounds(v) && (
              <p className="text-sm text-[#e8c477]">
                {de ? 'Belegte Grenzen' : 'Documented bounds'}: {v.map((n) => n.toLocaleString(de ? 'de-DE' : 'en-US')).join(' / ')}. {de ? 'Es zählt das Mittel ihrer Noten.' : 'The average of their points counts.'}
              </p>
            )}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
              <div className="flex flex-none items-center gap-2 sm:w-40 sm:flex-col sm:items-start sm:gap-1">
                <input
                  id={`calc-${criterion.id}`}
                  aria-labelledby={`calc-${criterion.id}-name`}
                  aria-describedby={`calc-${criterion.id}-unit`}
                  inputMode="decimal"
                  type="number"
                  min="0"
                  step="any"
                  value={typeof v === 'number' ? v : ''}
                  onChange={(e) => onChange(criterion.id, e.target.value === '' ? undefined : parseFloat(e.target.value))}
                  className="min-h-11 w-28 rounded-sm border border-white/20 bg-[#1b140d] px-3 font-mono text-white"
                  placeholder="–"
                />
                <span id={`calc-${criterion.id}-unit`} className="text-xs text-white/60">{unitOf(criterion.id, lang)}</span>
              </div>
              <div className="grid flex-1 gap-1" role="group" aria-label={`${criterion.name}: ${de ? 'Stufen' : 'bands'}`}>
                {criterion.mappings.map((m) => {
                  const hit = inBand(values[criterion.id], m, criterion.mappings);
                  // A band without an upper end has one number: the score of its start.
                  const sc = Array.isArray(m.score) && !Number.isFinite(m.max)
                    ? fmt1(lang, m.score[0])
                    : Array.isArray(m.score)
                    ? `${fmt1(lang, Math.min(...m.score))}–${fmt1(lang, Math.max(...m.score))}`
                    : fmt1(lang, m.score);
                  return (
                    <button
                      key={m.min}
                      type="button"
                      aria-pressed={hit}
                      onClick={() => onChange(criterion.id, hit ? undefined : bandValue(m))}
                      className={`flex min-h-11 items-center justify-between gap-3 rounded-sm border px-3 py-1 text-left text-sm transition-colors sm:min-h-8 ${
                        hit ? 'border-[#e8b85a] bg-[#e8b85a]/15 text-white' : 'border-white/10 text-white/80 hover:border-[#e8b85a]/60'
                      }`}
                    >
                      <span>{m.label}</span>
                      <span className="flex-none font-mono tabular-nums">{sc}</span>
                    </button>
                  );
                })}
                <div className="grid grid-cols-2 gap-1">
                  {([['unknown', de ? 'Unbekannt' : 'Unknown', de ? 'schlechtester Wert' : 'worst value'], [null, de ? 'Trifft nicht zu' : 'Does not apply', de ? 'zählt nicht' : 'not counted']] as const).filter(([state]) => state === 'unknown' || criterion.id === 'C3').map(([state, label, effect]) => (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={v === state}
                      onClick={() => onChange(criterion.id, v === state ? undefined : state)}
                      className={`flex min-h-11 flex-wrap items-center justify-between gap-x-3 rounded-sm border border-dashed px-3 py-1 text-left text-sm transition-colors sm:min-h-8 ${
                        v === state ? 'border-[#e8b85a] bg-[#e8b85a]/15 text-white' : 'border-white/20 text-white/70 hover:border-[#e8b85a]/60'
                      }`}
                    >
                      <span>{label}</span>
                      <span className="flex-none font-mono text-xs tabular-nums">{effect}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {criterion.id === 'B2' && onMerges && <MergeInput merges={merges ?? []} onMerges={onMerges} onPeople={(n) => onChange('B2', b2FromPeople(n))} de={de} />}
            </div>
          </details>
          );
        })}
      </CardContent>
    </Card>
  );
}

/** B2 from a count: the merges per person, or only the number of people. */
function MergeInput({ merges, onMerges, onPeople, de }: { merges: number[]; onMerges: (m: number[]) => void; onPeople: (n: number) => void; de: boolean }) {
  const [text, setText] = useState<string | null>(null);
  const [people, setPeople] = useState('');
  const field = 'min-h-11 w-full rounded-sm border border-white/20 bg-[#1b140d] px-3 font-mono text-white';
  return (
    <div className="grid gap-3 border-l-2 border-[#e8b85a]/40 pl-4 text-sm text-white/80 sm:grid-cols-[8rem_1fr]">
      <label className="grid content-start gap-1">
        {de ? 'Personen' : 'People'}
        <input
          type="number"
          inputMode="numeric"
          min="1"
          value={merges.length || people}
          readOnly={merges.length > 0}
          onChange={(e) => { setPeople(e.target.value); onPeople(Number(e.target.value)); }}
          className={field}
        />
      </label>
      <label className="grid content-start gap-1">
        {de ? 'Oder Übernahmen je Person, durch Komma getrennt' : 'Or merges per person, separated by commas'}
        <input
          type="text"
          inputMode="text"
          value={text !== null && parseMerges(text).join() === merges.join() ? text : merges.join(', ')}
          onChange={(e) => { setText(e.target.value); setPeople(''); onMerges(parseMerges(e.target.value)); }}
          placeholder="120, 30, 5"
          className={field}
        />
      </label>
      <p className="text-xs text-white/60 sm:col-span-2">
        {de
          ? 'Gezählt wird, wer in den letzten zwölf Monaten Code in den Hauptzweig des meistbenutzten Programms übernahm. Mit den Übernahmen je Person zählt zur Hälfte, wie ungleich sie verteilt sind.'
          : 'Count who took code into the main branch of the most used program within the last twelve months. With the merges per person, half of the value reflects how unevenly they are spread.'}
      </p>
    </div>
  );
}

function ScoreRow({ label, range, missing, lang }: { label: string; range: Range | null; missing: string; lang: Lang }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-white/70">{label}</span>
      {range
        ? <span className={`whitespace-nowrap font-mono font-bold ${getScoreTextColor(mid(range))}`}>{fmtRange(lang, range)}</span>
        : <span className="text-right text-xs text-white/60">{missing}</span>}
    </div>
  );
}

const box = 'h-5 w-5 flex-none rounded border-white/30 bg-white/5 accent-[#e8b85a]';
const textField = 'min-h-11 w-full rounded-sm border border-white/20 bg-[#1b140d] px-3 font-mono text-white';

function Check({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: string }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-white/80">
      <input type="checkbox" className={box} checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{children}</span>
    </label>
  );
}

/** Today: can one party alone change or stop the rules? */
function AloneForm({ lang, extra, onChange }: { lang: Lang; extra: Extra; onChange: (e: Extra) => void }) {
  const de = lang === 'de';
  return (
    <Card className="border-purple-500/30">
      <CardHeader>
        <h2 className="font-semibold text-purple-400">{de ? 'Heute: Kann es einer allein?' : 'Today: can one party do it alone?'}</h2>
        <p className="text-sm text-white/50">{de ? 'Schlüssel oder Amt, mit dem eine Stelle allein die Regeln ändern oder anhalten kann' : 'A key or office with which one party alone can change or stop the rules'}</p>
      </CardHeader>
      <CardContent className="space-y-3 max-sm:!px-4">
        <Check checked={extra.allein} onChange={(allein) => onChange({ ...extra, allein })}>{de ? 'Nein, in den Unterlagen ist keine solche Stelle ausgewiesen.' : 'No, the documents show no such party.'}</Check>
        <label className="grid gap-1 text-sm text-white/80">
          {de ? 'Quelle (Webadresse)' : 'Source (web address)'}
          <input type="url" inputMode="url" value={extra.url} onChange={(e) => onChange({ ...extra, url: e.target.value })} placeholder="https://" className={textField} />
        </label>
        {extra.allein && !backed(extra) && <p className="text-xs text-yellow-400">{de ? 'Ohne gültige Webadresse zählt die Antwort nicht.' : 'Without a valid web address the answer does not count.'}</p>}
      </CardContent>
    </Card>
  );
}

function LaunchForm({ lang, extra, onChange }: { lang: Lang; extra: Extra; onChange: (e: Extra) => void }) {
  const de = lang === 'de';
  const field = (key: 'zu' | 'sm', label: string, hint: string) => (
    <label className="grid content-start gap-1 text-sm text-white/80">
      {label}
      <input type="text" inputMode="decimal" value={extra[key]} onChange={(e) => onChange({ ...extra, [key]: e.target.value })} placeholder="–" className={textField} />
      <span className={`text-xs ${extra[key].trim() !== '' && share(extra[key]) === null ? 'text-yellow-400' : 'text-white/60'}`}>
        {extra[key].trim() !== '' && share(extra[key]) === null ? (de ? 'Bitte eine Zahl von 0 bis 100.' : 'Please a number from 0 to 100.') : hint}
      </span>
    </label>
  );
  return (
    <Card className="border-yellow-500/30">
      <CardHeader>
        <h2 className="font-semibold text-yellow-400">{de ? 'Start' : 'Launch'}</h2>
        <p className="text-sm text-white/50">{de ? 'Vorsprung der Macher, höchstens 9 Punkte' : 'Lead of the creators, 9 points at most'}</p>
      </CardHeader>
      <CardContent className="space-y-3 max-sm:!px-4">
        <div className="grid gap-3 sm:grid-cols-2">
          {field('zu', de ? 'Für die Macher reserviert, % beim Start' : 'Reserved for the creators, % at launch', de ? '0, wenn belegt nichts reserviert war.' : '0 if it is documented that nothing was reserved.')}
          {field('sm', de ? 'Früh selbst geschürft, % von heute' : 'Mined early by them, % of today', de ? 'Leer: Es gilt die Bitcoin-Schätzung von 5,45 %.' : 'Empty: the Bitcoin estimate of 5.45% applies.')}
        </div>
        <Check checked={extra.teil} onChange={(teil) => onChange({ ...extra, teil })}>{de ? 'Das frühe Schürfen ist nur zum Teil gemessen.' : 'The early mining is only measured in part.'}</Check>
        <Check checked={extra.f1} onChange={(f1) => onChange({ ...extra, f1 })}>{de ? 'Belegt: Der Starttermin war vorher öffentlich angekündigt.' : 'Documented: the launch time was publicly announced in advance.'}</Check>
        <Check checked={extra.f2} onChange={(f2) => onChange({ ...extra, f2 })}>{de ? 'Belegt: Die Software war spätestens zum ersten Block öffentlich.' : 'Documented: the software was public by the first block.'}</Check>
        <Check checked={extra.heimlich} onChange={(heimlich) => onChange({ ...extra, heimlich })}>{de ? 'Es wurde heimlich vor dem öffentlichen Start gestartet.' : 'It was started in secret before the public launch.'}</Check>
      </CardContent>
    </Card>
  );
}
