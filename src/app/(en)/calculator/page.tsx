'use client';

import { useEffect, useState, useDeferredValue, useMemo } from 'react';
import Link from 'next/link';
import { CoinPicker } from '@/components/calculator/CoinPicker';
import { COIN_NAMES } from '@/lib/data/coin-names';
import { CopyButton } from '@/components/missing/CopyButton';
import { Card, CardContent, CardHeader, VaultDial } from '@/components/ui';
import { scoreGlow } from '@/components/ui/ScoreRing';
import {
  getAllCriteria,
  getCriteriaByCategory,
  calculateProjectScores,
  getScoreFromMapping,
  CATEGORIES,
} from '@/lib/framework';
import { bandValue, completeness, fromHash, toHash, inBand, unitOf, valuesFromScores, withValue, cleanName, networkByName, whose, type CalcValues, type RatedNetwork } from '@/lib/calculator';
import { getProjectsByScore } from '@/lib/data';
import { rangeOfValues, ratings } from '@/lib/data/ranges';
import { MODEL_VERSION } from '@/lib/data/evidence';
import { fmtRange, mid } from '@/lib/range-format';
import { getScoreTextColor } from '@/lib/utils';
import { ModelStatus } from '@/components/scores/ModelStatus';
import { useLang } from '@/components/layout/LangProvider';
import { CATEGORIES_DE, localizeCriterion } from '@/lib/i18n/de-framework';
import { MethodHint } from '@/components/calculator/MethodHint';
import { scorePrompt } from '@/lib/framework/prompt';
import { fmt1, localePath, type Lang } from '@/lib/i18n';

/** The listed networks with their raw values, to tell a rating of NotSoDeFi from the reader's own result. */
const RATED: RatedNetwork[] = getProjectsByScore().map((p) => ({ id: p.id, name: p.name, symbol: p.symbol, values: valuesFromScores(p.scores.criterionScores) }));

/** The range takes 20,000 runs, so it follows the input with a short delay. */
function useRange(values: CalcValues, variantOf?: string) {
  const deferred = useDeferredValue(values);
  return useMemo(() => rangeOfValues(deferred, variantOf), [deferred, variantOf]);
}

export default function CalculatorPage() {
  const lang = useLang();
  const de = lang === 'de';
  const CAT = de ? CATEGORIES_DE : CATEGORIES;
  const [values, setValues] = useState<CalcValues>({});

  const [name, setName] = useState('');
  const coin = cleanName(name);

  const chainCriteria = getCriteriaByCategory('chain');
  const controlCriteria = getCriteriaByCategory('control');
  const fairnessCriteria = getCriteriaByCategory('fairness');

  const [shared, setShared] = useState(false);
  const [startedFrom, setStartedFrom] = useState<string | null>(null);
  useEffect(() => {
    const fromLink = fromHash(window.location.hash, getAllCriteria());
    if (Object.keys(fromLink).length === 0) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the hash exists only in the browser, after the first render
    setValues(fromLink);
    setShared(true);
  }, []);

  const handleChange = (id: string, value: number | null) => setValues((prev) => withValue(prev, id, value));
  const load = (n: RatedNetwork) => {
    setValues(n.values);
    setStartedFrom(n.id);
    setShared(false);
    // A coin of one's own keeps its name: then the values are only a starting point.
    if (!coin || networkByName(coin, RATED)) setName(n.name);
  };

  const named = networkByName(coin, RATED);
  const owner = whose(coin, values, startedFrom, RATED);
  const shownName = (owner.kind === 'other' ? coin : owner.network.name) || (de ? 'Dein Coin' : 'Your coin');
  const symbol = COIN_NAMES.find(([n]) => n.toLowerCase() === coin.toLowerCase())?.[1];

  const scores = calculateProjectScores(values);
  const range = useRange(values, owner.kind === 'variant' ? owner.network.id : undefined);
  const { rated, total, enough } = completeness(values, getAllCriteria());
  const hasAnyValue = rated > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      <h1 className="text-4xl font-bold mb-4">{de ? 'Rechner für den Dreier-DeFi-Score' : 'Dreier DeFi Score Calculator'}</h1>
      <ModelStatus lang={lang} className="mb-4" />
      <p className="text-white/60 max-w-2xl mb-8">
        {de
          ? 'Tippe je Kriterium die passende Stufe an oder gib den genauen Wert ein. Das Ergebnis rechnet sich sofort mit. Trifft ein Kriterium nicht zu oder fehlt dir die Quelle, lass es leer. Dann zählt es nicht.'
          : 'Tap the band that fits each criterion, or enter the exact value. The result updates right away. If a criterion does not apply or you have no source, leave it empty. It then does not count.'}
      </p>

      {shared && (
        <p className="mb-6 border-l-[3px] border-[#e8b85a] bg-[#e8b85a]/[0.06] px-5 py-4 text-[15px] text-[#d9c9a8]">
          {owner.kind === 'rating'
            ? de
              ? `Dieser Link enthält unverändert die Werte, mit denen NotSoDeFi ${owner.network.name} bewertet (Modell ${MODEL_VERSION}).`
              : `This link holds, unchanged, the values with which NotSoDeFi rates ${owner.network.name} (model ${MODEL_VERSION}).`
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
          {de ? 'Freiwillig. Die Liste ist eine Eingabehilfe, bewertet sind davon acht Netze. Der Name bleibt in deinem Browser und steht nicht im Link zum Teilen.' : 'Optional. The list is an input aid; eight of its networks are rated. The name stays in your browser and is not part of the share link.'}
        </p>
        {named && (
          <div className="mt-4 flex flex-col gap-3 border-t border-[#e8b85a]/25 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <NetworkRating network={named} lang={lang} />
            {owner.kind !== 'rating' && (
              <button type="button" onClick={() => load(named)} className="btn-ghost min-h-11 flex-none rounded-sm px-4 text-sm font-semibold">
                {de ? 'Diese Werte laden' : 'Load these values'}
              </button>
            )}
          </div>
        )}
      </div>

      <MethodHint lang={lang} />

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
        <CopyButton
          text={scorePrompt(lang, symbol && symbol !== coin ? `${coin} (${symbol})` : coin, named && `https://notsodefi.com${localePath(lang, `/projects/${named.id}`)}`)}
          label={de ? 'KI-Prompt kopieren' : 'Copy AI prompt'}
          done={de ? 'Kopiert' : 'Copied'}
        />
        <p className="text-xs text-white/60">
          {de
            ? `In die KI deiner Wahl einfügen, sie sammelt die Werte zu ${coin || 'deinem Coin, den du dort noch einträgst'}. Prüf sie danach selbst, eine KI kann sich irren.`
            : `Paste it into the AI of your choice and it collects the values for ${coin || 'your coin, which you add there'}. Check them yourself afterwards, an AI can be wrong.`}
        </p>
      </div>
      <p className="mb-4 -mt-2 text-xs text-white/55">
        {de
          ? 'Getestet am 27.12.2026 mit Gemini in der Standardeinstellung: Die KI sucht damit im Web. Bei anderen KIs die Websuche einschalten. Prüf die Quellen, nicht jede belegt die genannte Zahl, und rechne die Note im Rechner nach, die KI kann sich verrechnen.'
          : 'Tested on 27 December 2026 with Gemini in its default setting: the AI searches the web with it. With other assistants, switch web search on. Check the sources, not every one backs the number it gives, and check the score in the calculator, an AI can miscalculate.'}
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
          onClick={() => { setValues({}); setName(''); setStartedFrom(null); setShared(false); }}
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
            title="Chain Score"
            description={CAT.chain.description}
            lang={lang}
            criteria={chainCriteria}
            values={values}
            onChange={handleChange}
            color="blue"
          />
          <CriteriaForm
            title="Control Score"
            description={CAT.control.description}
            lang={lang}
            criteria={controlCriteria}
            values={values}
            onChange={handleChange}
            color="purple"
          />
          <CriteriaForm
            title="Fairness Score"
            description={CAT.fairness.description}
            lang={lang}
            criteria={fairnessCriteria}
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
                {(owner.kind === 'variant' || owner.kind === 'own') && <span className="block text-xs text-white/60">{ownLabel(owner.kind, de)}</span>}
              </span>
              <span className="text-xs text-white/50">{rated} / {total}</span>
              <span className={`font-mono text-xl font-semibold ${getScoreTextColor(mid(range))}`}>{fmtRange(lang, range)}</span>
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
                        value={fmtRange(lang, range)}
                        caption={de ? 'von 10' : 'out of 10'}
                        label={`${shownName}, ${de ? 'Dreier-DeFi-Score' : 'Dreier DeFi Score'}: ${fmtRange(lang, range)} ${de ? 'von' : 'out of'} 10`}
                        arc={range.low / 10}
                        arcTo={range.high / 10}
                        arcColor={scoreGlow(mid(range))}
                        detail="small"
                        className="max-w-[220px] mx-auto"
                      />
                      <WhoseNote owner={owner} lang={lang} />
                    </div>
                    <p className="text-center text-sm text-white/70">
                      {de ? `${rated} von ${total} Kriterien bewertet.` : `${rated} of ${total} criteria rated.`}
                      {!enough && (
                        <span className="mt-1 block text-yellow-400">
                          {de ? 'Noch unvollständig: Jede Kategorie braucht mindestens die Hälfte ihrer Kriterien.' : 'Still incomplete: each category needs at least half of its criteria.'}
                        </span>
                      )}
                    </p>
                    <div className="space-y-3">
                      <ScoreRow label="Chain" score={scores.chainScore} color="blue" lang={lang} />
                      <ScoreRow
                        label="Control"
                        score={scores.controlScore}
                        color="purple"
                        lang={lang}
                      />
                      <ScoreRow
                        label="Fairness"
                        score={scores.fairnessScore}
                        color="green"
                        lang={lang}
                      />
                    </div>
                    <div className="text-center">
                      <CopyButton
                        text={`https://notsodefi.com${de ? '/de' : ''}/calculator#${toHash(values, getAllCriteria())}`}
                        label={de ? 'Link zu diesen Werten kopieren' : 'Copy a link to these values'}
                        done={de ? 'Kopiert' : 'Copied'}
                      />
                      <p className="mt-2 text-xs text-white/60">
                        {de ? 'Die Werte stehen nur im Link. Nichts wird gespeichert oder veröffentlicht.' : 'The values are only in the link. Nothing is stored or published.'}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-white/10">
                      <p className="text-xs text-white/40 text-center">
                        {de ? '0,4 × Chain + 0,4 × Control + 0,2 × Fairness' : '0.4 × Chain + 0.4 × Control + 0.2 × Fairness'}
                      </p>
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

const ownLabel = (kind: 'variant' | 'own', de: boolean) =>
  kind === 'variant' ? (de ? 'Deine Variante' : 'Your variant') : de ? 'Deine Einschätzung' : 'Your estimate';

/** The published rating of a listed network, with a link to its page. */
function NetworkRating({ network, lang }: { network: RatedNetwork; lang: Lang }) {
  const de = lang === 'de';
  return (
    <p className="text-sm text-white/80">
      {de ? `NotSoDeFi bewertet ${network.name} mit ` : `NotSoDeFi rates ${network.name} at `}
      <strong className="whitespace-nowrap font-mono text-[#ffe2a0]">{fmtRange(lang, ratings()[network.id])}</strong>
      {de ? ` von 10 (Modell ${MODEL_VERSION}). ` : ` out of 10 (model ${MODEL_VERSION}). `}
      <Link href={localePath(lang, `/projects/${network.id}`)} className="text-[#e8b85a] underline hover:text-[#ffe2a0]">
        {de ? 'Zur Bewertung' : 'See the rating'} →
      </Link>
    </p>
  );
}

/** Says under the result whose rating it is. Results for other coins are never a statement of NotSoDeFi. */
function WhoseNote({ owner, lang }: { owner: ReturnType<typeof whose>; lang: Lang }) {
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
        {de ? `Bewertung von NotSoDeFi, Modell ${MODEL_VERSION}` : `Rating by NotSoDeFi, model ${MODEL_VERSION}`}
        <Link href={localePath(lang, `/projects/${owner.network.id}`)} className="mt-1 block text-[#e8b85a] underline hover:text-[#ffe2a0]">
          {de ? 'Mit Begründung und Quellen' : 'With reasons and sources'} →
        </Link>
      </p>
    );
  }
  return (
    <div className="mt-3 text-center">
      <p className="mb-2 text-sm font-semibold text-white">
        {ownLabel(owner.kind, de)}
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
  color,
  lang,
}: {
  lang: Lang;
  title: string;
  description: string;
  criteria: ReturnType<typeof getAllCriteria>;
  values: Record<string, number>;
  onChange: (id: string, value: number | null) => void;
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
          const scored = v === undefined ? undefined : getScoreFromMapping(v, criterion.mappings);
          return (
          <details key={criterion.id} open={criterion.id === 'A1' || undefined} className="group border-b border-white/10 last:border-0">
            <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 py-2.5 hover:bg-white/5 [&::-webkit-details-marker]:hidden">
              <span className="w-7 flex-none font-mono text-sm text-white/60">{criterion.id}</span>
              <h3 id={`calc-${criterion.id}-name`} className="min-w-0 flex-1 text-[15px] font-medium leading-snug text-white">{criterion.name}</h3>
              {scored !== undefined && (
                <span className={`flex-none font-mono font-bold ${getScoreTextColor(scored)}`}>{fmt1(lang, scored)}</span>
              )}
              <span aria-hidden="true" className="w-4 flex-none text-center font-mono text-lg text-[#e8b85a] transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="space-y-3 pb-5">
            <p className="text-sm text-white/70">{criterion.description}</p>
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
                  value={values[criterion.id] ?? ''}
                  onChange={(e) => onChange(criterion.id, e.target.value === '' ? null : parseFloat(e.target.value))}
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
                      onClick={() => onChange(criterion.id, hit ? null : bandValue(m))}
                      className={`flex min-h-11 items-center justify-between gap-3 rounded-sm border px-3 py-1 text-left text-sm transition-colors sm:min-h-8 ${
                        hit ? 'border-[#e8b85a] bg-[#e8b85a]/15 text-white' : 'border-white/10 text-white/80 hover:border-[#e8b85a]/60'
                      }`}
                    >
                      <span>{m.label}</span>
                      <span className="flex-none font-mono tabular-nums">{sc}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            </div>
          </details>
          );
        })}
      </CardContent>
    </Card>
  );
}

function ScoreRow({
  label,
  score,
  color,
  lang,
}: {
  lang: Lang;
  label: string;
  score: number;
  color: 'blue' | 'purple' | 'green';
}) {
  const textColors = {
    blue: 'text-blue-400',
    purple: 'text-purple-400',
    green: 'text-yellow-400',
  };

  return (
    <div className="flex items-center justify-between">
      <span className={`text-sm ${textColors[color]}`}>{label}</span>
      <span className={`font-bold ${getScoreTextColor(score)}`}>
        {fmt1(lang, score)}
      </span>
    </div>
  );
}
