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

const CAT_COLOR = {
  chain: { text: 'text-[#6fd6cf]', rule: 'border-[#6fd6cf]/50' },
  control: { text: 'text-[#d2b0e6]', rule: 'border-[#d2b0e6]/50' },
  fairness: { text: 'text-[#f2b544]', rule: 'border-[#f2b544]/50' },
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

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
      {/* Hero */}
      <section className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-center mb-14">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#6fd6cf] mb-4">
            {t('Open decentralization metrics', 'Offene Dezentralisierungs-Kennzahlen')}
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold leading-[1.1] mb-5">
            {t(
              'How decentralized is DeFi, really? In the projects and in the networks underneath.',
              'Wie dezentral ist DeFi wirklich, bei den Projekten und bei den Netzen darunter?',
            )}
          </h1>
          <p className="text-lg text-white/70 mb-4 max-w-xl">
            {t(
              'Three dimensions, fourteen criteria, public data: consensus control, governance power and fund distribution. Each project gets a score from 0 to 10.',
              'Drei Dimensionen, vierzehn Kriterien, öffentliche Daten: Kontrolle über den Konsens, Macht in der Governance und Verteilung der Mittel. Jedes Projekt bekommt eine Wertung von 0 bis 10.',
            )}
          </p>
          <p className="text-sm text-white/60 mb-7 max-w-xl">
            {t(
              'Many crypto projects call themselves “decentralized” (no single person or company in charge). This site checks that claim, so you can see who really holds the power before you trust a project.',
              'Viele Krypto-Projekte nennen sich „dezentral“ (keine einzelne Person und keine einzelne Firma hat das Sagen). Diese Seite prüft das, damit du siehst, wer wirklich die Macht hat, bevor du einem Projekt vertraust.',
            )}
          </p>
          <p className="font-mono text-sm text-white/80 mb-7">
            {t('Benchmark: Bitcoin scores', 'Maßstab: Bitcoin erreicht')} {fmt1(lang, bitcoin.scores.totalScore)} {t('out of 10', 'von 10')}
            {' '}({t('score reviewed on', 'Wertung geprüft am')} {formatDate(bitcoin.lastUpdated, lang)}
            {bitcoin.auto
              ? `; ${t('pool values measured on', 'Pool-Werte gemessen am')} ${formatDate(bitcoin.auto.date, lang)}`
              : `; ${t('network figures update daily', 'Netzzahlen werden täglich aktualisiert')}`}).
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href={href('/projects')} className="px-6 py-3 bg-white text-black font-medium rounded-md font-mono hover:bg-white/90 shadow-[inset_0_-2px_0_rgba(0,0,0,0.18)] transition-colors">
              {t('View projects', 'Projekte ansehen')}
            </Link>
            <Link href={href('/networks')} className="px-6 py-3 border border-white/20 text-white font-medium rounded-md hover:bg-white/10 transition-colors">
              {t('View networks', 'Netze ansehen')}
            </Link>
            <Link href={href('/learn')} className="px-6 py-3 border border-white/20 text-white font-medium rounded-md hover:bg-white/10 transition-colors">
              {t('New here? Learn', 'Neu hier? Lernen')}
            </Link>
            <Link href={href('/calculator')} className="px-6 py-3 text-white/80 font-medium rounded-md hover:text-white underline underline-offset-4 decoration-white/30">
              {t('Score calculator', 'Wertungsrechner')}
            </Link>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/panel.svg"
          width={400}
          height={140}
          alt={t('Instrument panel with three gauges: Chain, Control, Fairness', 'Instrumententafel mit drei Anzeigen: Chain, Control, Fairness')}
          className="w-full max-w-md lg:max-w-none h-auto mx-auto drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)]"
        />
      </section>

      {/* Zwei Bereiche: Projekte (Wertungen) und Netze (tägliche Hosting-Messung) */}
      <section className="mb-14 grid gap-4 md:grid-cols-2" aria-label={t('Two sections', 'Zwei Bereiche')}>
        <Link href={href('/projects')} className="block rounded-md border border-white/15 p-5 hover:border-white/40 transition-colors">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#6fd6cf] mb-2">{t('Projects', 'Projekte')}</p>
          <p className="text-white/80">
            {t(
              'Who controls consensus, governance and the money? Eight protocols scored from 0 to 10 on fourteen criteria.',
              'Wer kontrolliert Konsens, Governance und Geld? Acht Protokolle, bewertet von 0 bis 10 nach vierzehn Kriterien.',
            )}
          </p>
        </Link>
        <Link href={href('/networks')} className="block rounded-md border border-white/15 p-5 hover:border-white/40 transition-colors">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#f2b544] mb-2">{t('Networks', 'Netze')}</p>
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
          'The framework currently covers open, permissionless protocols. Some have a foundation (Ethereum, for example); the score weighs how much control it actually has. Coverage may expand as the methodology is refined. Decentralization ≠ price.',
          'Das Modell deckt derzeit offene, erlaubnisfreie Protokolle ab. Manche haben eine Stiftung (etwa Ethereum); die Wertung misst, wie viel Kontrolle sie tatsächlich hat. Der Umfang kann wachsen, wenn die Methodik weiterentwickelt wird. Dezentralisierung ≠ Kurs.',
        )}{' '}
        {de && (
          <>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- anderes Wurzel-Layout, normaler Link nötig */}
            <a href="/" hrefLang="en" lang="en" className="underline hover:text-white">Read in English</a>
          </>
        )}
      </p>

      {/* Returning visitors + what's new */}
      <div className="mb-14 [&>section]:max-w-none [&>section]:mx-0 [&>section]:mb-6">
        <VisitDigest />
        <WhatsNew lang={lang} />
      </div>

      {/* Benchmark */}
      <section className="mb-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-white/10 py-6">
        <Image src="/bitcoin-logo.svg" alt="Bitcoin" width={48} height={48} className="flex-shrink-0" />
        <div className="flex-1 min-w-[16rem]">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-orange-400/90 mb-1">{t('The benchmark', 'Der Maßstab')}</p>
          <p className="text-white/80">
            {t(
              'Launched in 2009 without premine, venture capital or foundation. Currently the highest-scoring project in this framework.',
              '2009 ohne Premine, ohne Risikokapital und ohne Stiftung gestartet. Derzeit das Projekt mit der höchsten Wertung in diesem Modell.',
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
        <p className="mt-6 text-sm">
          <Link href={href('/methodology')} className="text-blue-400 hover:text-blue-300 underline underline-offset-4">
            {t('How the score works', 'So entsteht die Wertung')} →
          </Link>
        </p>
      </section>

      {/* Why it matters: three short points, no boxes */}
      <section className="mb-14 grid gap-8 md:grid-cols-3">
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
      </section>

      {/* Notice */}
      <section className="mb-14 rounded-md border border-yellow-500/40 px-5 py-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <p className="font-mono text-sm font-semibold text-yellow-400">{t('Work in progress', 'In Arbeit')}</p>
        <p className="text-sm text-white/75 flex-1 min-w-[16rem]">
          {t('Scores may contain errors. If you spot inaccuracies, please ', 'Die Wertungen können Fehler enthalten. Wenn dir etwas Ungenaues auffällt, bitte ')}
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
  );
}
