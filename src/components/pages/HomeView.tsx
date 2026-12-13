import Image from 'next/image';
import Link from 'next/link';
import { getAllCriteria } from '@/lib/framework';
import { bitcoin } from '@/lib/data/projects/bitcoin';
import { VisitDigest, WhatsNew } from '@/components/data';
import { Leaderboard } from '@/components/projects';
import { MissingCoin } from '@/components/missing';
import { CATEGORIES_DE, localizeCriterion } from '@/lib/i18n/de-framework';
import { CATEGORIES } from '@/lib/framework';
import { fmt1, localePath, type Lang } from '@/lib/i18n';
import { formatDate } from '@/lib/utils';
import { loadHero } from '@/networks/heroData';
import { projects } from '@/lib/data/projects';
import { autoValues } from '@/lib/data/auto-values';
import { XrayHero } from '@/components/home/XrayHero';
import { Collapse, VaultDial } from '@/components/ui';

const CAT_COLOR = {
  chain: { text: 'text-[#7cf7ff]', rule: 'border-[#7cf7ff]/50' },
  control: { text: 'text-[#d2b0e6]', rule: 'border-[#d2b0e6]/50' },
  fairness: { text: 'text-[#ffcc4d]', rule: 'border-[#ffcc4d]/50' },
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

  return (
    <>
      {/* Hero „Röntgen“: looks decentralized, the scan shows who it hangs on */}
      <section className="relative isolate overflow-hidden sm:min-h-[640px] sm:h-[calc(100svh-4rem)] sm:max-h-[1000px]" aria-labelledby="hero-heading">
        <XrayHero hubs={pools ?? 3} hubLabel={t('POOL', 'POOL')} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_62%_48%,transparent_28%,#05070d_86%)]" />
        {pools !== null && autoDate && (
          <p className="hidden sm:block absolute right-8 lg:right-12 top-6 z-10 text-right font-mono text-[11px] sm:text-xs leading-[1.9] text-white/60">
            {t('SCAN · BITCOIN', 'SCAN · BITCOIN')}<br />
            {t('BLOCKS BY MINING POOL', 'BLÖCKE NACH MINING-POOL')}<br />
            <b className="text-[15px] text-[#ff3b5c]">{pools} {t('POOLS', 'POOLS')} ≥ 50 %</b><br />
            {t('AS OF', 'STAND')} {formatDate(autoDate, lang)}
          </p>
        )}
        <div className="relative z-10 pt-[340px] pb-12 sm:pt-0 sm:pb-0 sm:absolute sm:inset-x-0 sm:bottom-[7vh]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <p className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.3em] text-[#7cf7ff] mb-5 flex items-center">
              <span aria-hidden="true" className="mr-3 inline-block h-2 w-2 rounded-full bg-[#ff3b5c] shadow-[0_0_12px_#ff3b5c] motion-safe:animate-pulse" />
              {t('X-ray for crypto', 'Röntgenblick auf Krypto')}
            </p>
            <h1 id="hero-heading" className="max-w-[16ch] text-[clamp(3rem,7.4vw,7.4rem)] font-bold leading-[0.92] tracking-[-0.035em]">
              <span className="block text-transparent [-webkit-text-stroke:1.5px_rgb(233_241_255/0.6)]">{t('Looks decentralized.', 'Sieht dezentral aus.')}</span>
              <span className="block bg-gradient-to-r from-[#7cf7ff] to-white bg-clip-text text-transparent">{t('Is it?', 'Ist es das?')}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-white/80">
              {t(
                `Almost every crypto project calls itself decentralized. NotSoDeFi looks through: who really controls the network? ${projects.length} projects, 14 criteria, open data, one Dreier DeFi Score from 0 to 10.`,
                `Fast jedes Krypto-Projekt nennt sich dezentral. NotSoDeFi leuchtet durch: Wer kontrolliert das Netz wirklich? ${projects.length} Projekte, 14 Kriterien, offene Daten, ein Dreier-DeFi-Score von 0 bis 10.`,
              )}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={href('/projects')} className="rounded px-6 py-3.5 font-mono font-bold bg-[#7cf7ff] text-[#001018] shadow-[0_0_40px_rgb(124_247_255/0.35)] hover:bg-white transition-colors">
                {t('Start the scan', 'Scan starten')} ▸
              </Link>
              <Link href={href('/networks')} className="rounded px-6 py-3.5 font-mono font-bold border border-white/25 text-white hover:border-white/60 transition-colors">
                {t('Networks', 'Netze')}
              </Link>
              <Link href={href('/learn')} className="rounded px-6 py-3.5 font-mono font-bold border border-white/25 text-white hover:border-white/60 transition-colors">
                {t('New here? Learn', 'Neu hier? Lernen')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The one number that tells the story: an X-rayed vault, the pools are the keys */}
      {pools !== null && top5 !== null && autoDate && (
        <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-6 grid gap-6 md:gap-14 md:grid-cols-[minmax(0,26rem)_1fr] md:items-center" aria-labelledby="stat-heading">
          <VaultDial
            value={String(pools)}
            caption={t('keys are enough', 'Schlüssel reichen')}
            label={t(`${pools} mining pools build half of all Bitcoin blocks`, `${pools} Mining-Pools bauen die Hälfte aller Bitcoin-Blöcke`)}
            hot={pools}
            className="max-w-[300px] md:max-w-none mx-auto"
          />
          <div>
            <p className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.3em] text-[#7cf7ff] mb-4">{t('Who holds the keys?', 'Wer hat die Schlüssel?')}</p>
            <h2 id="stat-heading" className="text-3xl sm:text-4xl lg:text-5xl leading-[1.1]">
              {t(
                `${pools} mining pools are enough to build half of all Bitcoin blocks.`,
                `${pools} Mining-Pools reichen, um die Hälfte aller Bitcoin-Blöcke zu bauen.`,
              )}
            </h2>
            <p className="mt-5 text-lg text-white/70 max-w-xl">
              {t(
                `Bitcoin is the benchmark for decentralization, with a Dreier DeFi Score of ${fmt1(lang, bitcoin.scores.totalScore)}. Even so, the five largest pools together build ${top5} percent of the blocks.`,
                `Bitcoin ist der Maßstab für Dezentralität, mit einem Dreier-DeFi-Score von ${fmt1(lang, bitcoin.scores.totalScore)}. Trotzdem bauen die fünf größten Pools zusammen ${top5} Prozent der Blöcke.`,
              )}
            </p>
            <p className="mt-4 font-mono text-xs text-white/55">
              {t('Source: mempool.space, blocks by pool', 'Quelle: mempool.space, Blöcke nach Pool')} · {t('as of', 'Stand')} {formatDate(autoDate, lang)} · {t('score reviewed on', 'Wertung geprüft am')} {formatDate(bitcoin.lastUpdated, lang)}
            </p>
          </div>
        </section>
      )}

    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
      {/* Zwei Bereiche: Projekte (Wertungen) und Netze (tägliche Hosting-Messung) */}
      <section className="mb-14 grid gap-4 md:grid-cols-2" aria-label={t('Two sections', 'Zwei Bereiche')}>
        <Link href={href('/projects')} className="block rounded-md border border-white/15 p-5 hover:border-white/40 transition-colors">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#7cf7ff] mb-2">{t('Projects', 'Projekte')}</p>
          <p className="text-white/80">
            {t(
              'Who controls consensus, governance and the money? Eight protocols, each with a Dreier DeFi Score from 0 to 10 on fourteen criteria.',
              'Wer kontrolliert Konsens, Governance und Geld? Acht Protokolle, jedes mit einem Dreier-DeFi-Score von 0 bis 10 nach vierzehn Kriterien.',
            )}
          </p>
        </Link>
        <Link href={href('/networks')} className="block rounded-md border border-white/15 p-5 hover:border-white/40 transition-colors">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#ff3b5c] mb-2">{t('Networks', 'Netze')}</p>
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

      {/* Ranking: the centrepiece */}
      <Leaderboard lang={lang} />
      <div className="mb-14">
        <MissingCoin lang={lang} />
      </div>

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

      {/* Benchmark */}
      <section className="mb-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-white/10 py-6">
        <Image src="/bitcoin-logo.svg" alt="Bitcoin" width={48} height={48} className="flex-shrink-0" />
        <div className="flex-1 min-w-[16rem]">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-orange-400/90 mb-1">{t('The benchmark', 'Der Maßstab')}</p>
          <p className="text-white/80">
            {t(
              'Launched in 2009 without premine, venture capital or foundation. Currently the project with the highest Dreier DeFi Score.',
              '2009 ohne Premine, ohne Risikokapital und ohne Stiftung gestartet. Derzeit das Projekt mit dem höchsten Dreier-DeFi-Score.',
            )}
          </p>
        </div>
        <p className="font-mono text-5xl font-semibold text-orange-400">{fmt1(lang, bitcoin.scores.totalScore)}</p>
      </section>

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
