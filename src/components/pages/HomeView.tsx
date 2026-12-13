import Link from 'next/link';
import { getAllCriteria } from '@/lib/framework';
import { bitcoin } from '@/lib/data/projects/bitcoin';
import { VisitDigest, WhatsNew } from '@/components/data';
import { VaultWall } from '@/components/projects/VaultWall';
import { MissingCoin } from '@/components/missing';
import { CATEGORIES_DE, localizeCriterion } from '@/lib/i18n/de-framework';
import { CATEGORIES } from '@/lib/framework';
import { fmt1, localePath, type Lang } from '@/lib/i18n';
import { formatDate } from '@/lib/utils';
import { loadHero } from '@/networks/heroData';
import { projects } from '@/lib/data/projects';
import { autoValues } from '@/lib/data/auto-values';
import { scoreGlow } from '@/components/ui/ScoreRing';
import { Collapse, VaultDial } from '@/components/ui';

const CAT_COLOR = {
  chain: { text: 'text-[#e8b85a]', rule: 'border-[#e8b85a]/50' },
  control: { text: 'text-[#e8a07a]', rule: 'border-[#e8a07a]/50' },
  fairness: { text: 'text-[#c9d98a]', rule: 'border-[#c9d98a]/50' },
} as const;

/** Startseite in beiden Sprachen: ein Aufbau, Texte je Sprache. */
export function HomeView({ lang }: { lang: Lang }) {
  const de = lang === 'de';
  const t = (en: string, d: string) => (de ? d : en);
  const href = (p: string) => localePath(lang, p);
  const criteria = getAllCriteria().map((c) => localizeCriterion(c, lang));
  const cats = (['chain', 'control', 'fairness'] as const).map((k) => ({
    key: k,
    ...(de ? CATEGORIES_DE[k] : CATEGORIES[k]),
    criteria: criteria.filter((c) => c.category === k),
  }));

  const hero = loadHero();
  const auto = autoValues('bitcoin');
  const pools = auto?.values.A1 ?? null;
  const top5 = auto?.values.A2 ?? null;
  const autoDate = auto?.date ?? null;

  const best = projects.reduce((m, p) => Math.max(m, p.scores.totalScore), 0);

  return (
    <>
      {/* Hero „Tresor“: every project is a vault, the question is who holds the keys */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-4 pb-6 sm:pt-8 sm:pb-8 grid gap-3 md:gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-center" aria-labelledby="hero-heading">
        <div>
          <p className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.3em] text-[#e8b85a] mb-3 sm:mb-5">{t('The decentralization test', 'Der Dezentralitäts-Test')}</p>
          <h1 id="hero-heading" className="text-[clamp(3.4rem,7vw,6.6rem)] leading-[0.92] tracking-[-0.015em]">
            {t('Who holds the ', 'Wer hat die ')}
            <em className="gold-text">{t('keys?', 'Schlüssel?')}</em>
          </h1>
          <p className="mt-5 max-w-[34rem] text-[17px] sm:text-[19px] leading-relaxed text-[#e1d2b3]">
            {t(
              'Every crypto project is a vault. Decentralized means: nobody can open it alone. Check your own coin with the toolkit: 14 criteria, one open formula, result right away.',
              'Jedes Krypto-Projekt ist ein Tresor. Dezentral heißt: Niemand kann ihn allein aufsperren. Prüf deinen eigenen Coin mit dem Baukasten: 14 Kriterien, eine offene Formel, Ergebnis sofort.',
            )}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={href('/calculator')} className="btn-brass rounded-sm px-6 py-3.5 font-semibold">
              {t('Check your coin', 'Deinen Coin prüfen')}
            </Link>
            <a href="#tresorwand" className="btn-ghost rounded-sm px-6 py-3.5 font-semibold">
              {t('To the vault wall', 'Zur Tresorwand')}
            </a>
          </div>
        </div>
        <VaultDial
          value={fmt1(lang, bitcoin.scores.totalScore)}
          caption={`Bitcoin · /10`}
          label={t(`Bitcoin, the top project: Dreier DeFi Score ${fmt1(lang, bitcoin.scores.totalScore)} out of 10`, `Bitcoin, Spitzenreiter: Dreier-DeFi-Score ${fmt1(lang, bitcoin.scores.totalScore)} von 10`)}
          arc={bitcoin.scores.totalScore / 10}
          arcColor={scoreGlow(bitcoin.scores.totalScore)}
          turning
          className="order-first md:order-none max-w-[220px] sm:max-w-[380px] mx-auto"
        />
      </section>

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* The vault wall: every project a vault */}
        <section id="tresorwand" className="scroll-mt-20 border-t border-white/10 pt-8 sm:pt-10 pb-10" aria-labelledby="wall-heading">
          <h2 id="wall-heading" className="text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.05]">
            {t('The ', 'Die ')}<em>{t('vault wall', 'Tresorwand')}</em>
          </h2>
          <p className="mt-2 max-w-2xl text-[16px] text-[#b9a684]">
            {t(
              `The higher the Dreier DeFi Score, the more keys it would take to seize control. None of the ${projects.length} projects reaches 10 out of 10; the best is at ${fmt1(lang, best)}.`,
              `Je höher der Dreier-DeFi-Score, desto mehr Schlüssel bräuchte es, um die Kontrolle zu übernehmen. Keins der ${projects.length} Projekte erreicht 10 von 10, das beste steht bei ${fmt1(lang, best)}.`,
            )}
          </p>
          <VaultWall lang={lang} />
          <p className="mt-4 flex flex-wrap justify-between gap-2 text-xs text-white/55">
            <span>{t('Dreier DeFi Score from 0 to 10. Educational analysis, not financial advice.', 'Dreier-DeFi-Score von 0 bis 10. Bildungsanalyse, keine Anlageberatung.')}</span>
            <Link href={href('/projects')} className="text-blue-400 hover:text-blue-300">{t('Full table', 'Ganze Tabelle')} →</Link>
          </p>
        </section>

        {/* Side note: visible, but it does not carry the page */}
        {pools !== null && top5 !== null && autoDate && (
          <aside className="mb-8 flex flex-col sm:flex-row gap-1.5 sm:gap-4 border-l-[3px] border-[#e8b85a] bg-[#e8b85a]/[0.06] px-5 py-4 text-[15px] leading-relaxed text-[#d9c9a8]" aria-label={t('Good to know', 'Gut zu wissen')}>
            <b className="font-mono text-xs tracking-[0.2em] text-[#e8b85a] whitespace-nowrap pt-1">{t('GOOD TO KNOW', 'GUT ZU WISSEN')}</b>
            <span>
              {t(
                `Even at the top, Bitcoin: ${pools} mining pools currently build more than half of the blocks, the five largest ${top5} percent (mempool.space, as of ${formatDate(autoDate, lang)}). Miners can switch pools at any time, so this is one of 14 criteria and not a knockout.`,
                `Auch beim Spitzenreiter Bitcoin bauen derzeit ${pools} Mining-Pools mehr als die Hälfte der Blöcke, die fünf größten ${top5} Prozent (mempool.space, Stand ${formatDate(autoDate, lang)}). Miner können den Pool jederzeit wechseln, deshalb ist das eines von 14 Kriterien und kein K.-o.`,
              )}
            </span>
          </aside>
        )}
        {/* The toolkit: anyone can score their own coin */}
        <section className="safe mb-14 p-5 sm:p-8" aria-labelledby="toolkit-heading">
          <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,22rem)] lg:gap-10 lg:items-start">
            <div>
              <h2 id="toolkit-heading" className="text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.02]">
                {t('The ', 'Der ')}<em>{t('toolkit', 'Baukasten')}</em>{t(': check your own coin.', ': prüf deinen eigenen Coin.')}
              </h2>
              <ol className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-3 [&>li]:max-w-none [&>li+li]:mt-0">
                {[
                  [t('Rate 14 criteria', '14 Kriterien einschätzen'), t('One value per criterion, from public sources.', 'Für jedes Kriterium ein Wert aus öffentlichen Quellen.')],
                  [t('See the score at once', 'Score sofort sehen'), t('Same formula as the vault wall: 0.4 × Chain + 0.4 × Control + 0.2 × Fairness.', 'Dieselbe Formel wie die Tresorwand: 0,4 × Chain + 0,4 × Control + 0,2 × Fairness.')],
                  [t('Or let an AI draft it', 'Oder KI vorarbeiten lassen'), t('A ready-made prompt collects sources. Checking stays your job.', 'Ein fertiger Prompt sammelt Quellen. Prüfen bleibt deine Aufgabe.')],
                ].map(([h, p], i) => (
                  <li key={h} className="border-t border-[#e8b85a]/25 pt-3">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#e8b85a]">0{i + 1}</span>
                    <h3 className="mt-1 text-[22px] leading-tight">{h}</h3>
                    <p className="mt-1 text-[14px] leading-snug text-[#b9a684]">{p}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="lg:border-l lg:border-[#e8b85a]/20 lg:pl-8 lg:pt-2">
              <MissingCoin lang={lang} compact />
            </div>
          </div>
        </section>
      </div>

    <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-16">
      {/* Zwei Bereiche: Projekte (Wertungen) und Netze (tägliche Hosting-Messung) */}
      <section className="mb-14 grid gap-4 md:grid-cols-2" aria-label={t('Two sections', 'Zwei Bereiche')}>
        <Link href={href('/projects')} className="safe block p-5 sm:p-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#e8b85a] mb-2">{t('Projects', 'Projekte')}</p>
          <p className="text-white/80">
            {t(
              'Who controls consensus, governance and the money? Eight protocols, each with a Dreier DeFi Score from 0 to 10 on fourteen criteria.',
              'Wer kontrolliert Konsens, Governance und Geld? Acht Protokolle, jedes mit einem Dreier-DeFi-Score von 0 bis 10 nach vierzehn Kriterien.',
            )}
          </p>
        </Link>
        <Link href={href('/networks')} className="safe block p-5 sm:p-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#e8b85a] mb-2">{t('Networks', 'Netze')}</p>
          <p className="text-white/80">
            {t(
              'Where do the computers run? How few hosting providers carry half of Bitcoin, Tor, Lightning and Nostr, measured daily.',
              'Wo laufen die Rechner? Wie wenige Hoster die Hälfte von Bitcoin, Tor, Lightning und Nostr tragen, täglich gemessen.',
            )}
          </p>
          {hero && (
            <p className="font-mono text-sm text-white/70 mt-3">
              {t('Bitcoin', 'Bitcoin')}: {hero.btcInfra} · Tor: {hero.torInfra} {t('hosting providers hold half', 'Hoster halten die Hälfte')} ({formatDate(hero.snapshot_date, lang)})
            </p>
          )}
        </Link>
      </section>

      <p className="mb-14 max-w-3xl text-sm text-white/60">
        {t(
          'The framework currently covers open, permissionless protocols. Some have a foundation (Ethereum, for example); the Dreier DeFi Score weighs how much control it actually has. Coverage may expand as the methodology is refined. Decentralization ≠ price.',
          'Das Modell deckt derzeit offene, erlaubnisfreie Protokolle ab. Manche haben eine Stiftung (etwa Ethereum); der Dreier-DeFi-Score misst, wie viel Kontrolle sie tatsächlich hat. Der Umfang kann wachsen, wenn die Methodik weiterentwickelt wird. Dezentralisierung ≠ Kurs.',
        )}
      </p>

      {/* Returning visitors + what's new */}
      <VisitDigest />
      <Collapse className="mb-6" title={t("What's new", 'Was ist neu')} hint={t('The latest changes, with dates', 'Die letzten Änderungen mit Datum')}>
        <div className="[&>section]:max-w-none [&>section]:mx-0 [&>section]:mb-0">
          <WhatsNew lang={lang} />
        </div>
      </Collapse>

      {/* Framework */}
      <section className="mb-14">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/60 mb-2">{t('The framework: Dreier DeFi Score', 'Das Modell: Dreier-DeFi-Score')}</p>
        <h2 className="text-2xl sm:text-3xl font-semibold mb-3">{t('14 criteria in three categories', '14 Kriterien in drei Kategorien')}</h2>
        <p className="text-white/70 mb-6 max-w-2xl">
          {t('Projects with an admin kill switch are capped at 1.0.', 'Projekte mit einem Admin-Kill-Switch werden auf 1,0 begrenzt.')}
        </p>
        <p className="mb-8 inline-block rounded-md border border-white/15 px-4 py-2 font-mono text-sm sm:text-base text-white/85 overflow-x-auto max-w-full">
          {t('Dreier DeFi Score = 0.4 × Chain + 0.4 × Control + 0.2 × Fairness', 'Dreier-DeFi-Score = 0,4 × Chain + 0,4 × Control + 0,2 × Fairness')}
        </p>
        <Collapse title={t('All 14 criteria', 'Alle 14 Kriterien')} hint={t('Chain, Control and Fairness in detail', 'Chain, Control und Fairness im Einzelnen')}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cats.map((c) => (
            <div key={c.key} className={`border-t-2 ${CAT_COLOR[c.key].rule} pt-4`}>
              <h3 className={`font-semibold ${CAT_COLOR[c.key].text}`}>{c.name}</h3>
              <p className="text-sm text-white/65 mb-4">{c.description}</p>
              <ul className="space-y-2">
                {c.criteria.map((k) => (
                  <li key={k.id} className="flex items-baseline gap-3 text-sm">
                    <span className="font-mono text-xs text-white/55 w-7 flex-none">{k.id}</span>
                    <span className="text-white/90">{k.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        </Collapse>
        <p className="mt-6 text-sm">
          <Link href={href('/methodology')} className="text-blue-400 hover:text-blue-300 underline underline-offset-4">
            {t('How the Dreier DeFi Score works', 'So entsteht der Dreier-DeFi-Score')} →
          </Link>
        </p>
      </section>

      {/* Why it matters: three short points, no boxes */}
      <Collapse className="mb-14" title={t('Why it matters', 'Warum das wichtig ist')}>
        <div className="grid gap-8 md:grid-cols-3">
        {[
          [t('Quantifiable metrics', 'Messbare Kennzahlen'), t('14 criteria measuring validator concentration, token distribution, governance power and corporate control.', '14 Kriterien zu Validator-Konzentration, Token-Verteilung, Macht in der Governance und Kontrolle durch Unternehmen.')],
          [t('Concentration data', 'Daten zur Konzentration'), t('The framework surfaces concentration metrics. Users determine relevance for their own use cases.', 'Das Modell macht Konzentration sichtbar. Was davon für den eigenen Fall wichtig ist, entscheidest du.')],
          [t('Track progress', 'Fortschritt verfolgen'), t('Decentralization is a journey. Track how projects evolve over time with consistent measurement.', 'Dezentralisierung ist ein Weg. Mit gleichbleibender Messung siehst du, wie sich Projekte über die Zeit entwickeln.')],
        ].map(([h, p]) => (
          <div key={h} className="border-t border-white/15 pt-4">
            <h3 className="font-semibold mb-2">{h}</h3>
            <p className="text-sm text-white/65">{p}</p>
          </div>
        ))}
        </div>
      </Collapse>

      {/* Notice */}
      <section className="mb-14 rounded-md border border-yellow-500/40 px-5 py-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <p className="font-mono text-sm font-semibold text-yellow-400">{t('Work in progress', 'In Arbeit')}</p>
        <p className="text-sm text-white/75 flex-1 min-w-[16rem]">
          {t('The scores may contain errors. If you spot inaccuracies, please ', 'Die Werte können Fehler enthalten. Wenn dir etwas Ungenaues auffällt, bitte ')}
          <a href="https://github.com/maxim91136/notsodefi/issues" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300 underline font-medium">
            {t('open an issue', 'ein Issue öffnen')}
          </a>
          {t(' or submit a PR.', ' oder einen Pull Request schicken.')}
        </p>
      </section>

      {/* Series */}
      <section>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/55 mb-4">
          {t('Part of a series on network decentralization', 'Teil einer Reihe zur Dezentralisierung von Netzwerken')}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            ['https://satoshisgrid.com', 'SatoshisGrid', t('Bitcoin network visualization', 'Das Bitcoin-Netzwerk sichtbar gemacht')],
            ['https://bittensor-labs.com', 'Bittensor-Labs', t('Bittensor network & subnet dashboard', 'Dashboard für das Bittensor-Netzwerk und seine Subnets')],
          ].map(([u, n, d]) => (
            <a key={u} href={u} target="_blank" rel="noopener noreferrer" className="border-t border-white/15 pt-3 hover:border-white/40 transition-colors">
              <p className="font-semibold text-white">{n}</p>
              <p className="text-sm text-white/60">{d}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
    </>
  );
}
