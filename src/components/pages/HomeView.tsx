import Link from 'next/link';
import { VisitDigest, WhatsNew } from '@/components/data';
import { VaultWall } from '@/components/projects/VaultWall';
import { MissingCoin } from '@/components/missing';
import { localePath, type Lang } from '@/lib/i18n';
import { formatDate } from '@/lib/utils';
import { stand } from '@/lib/data/modell20';
import { fmtRange, mid } from '@/lib/range-format';
import { loadHero } from '@/networks/heroData';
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
  const hero = loadHero();
  const auto = autoValues('bitcoin');
  const pools = auto?.values.A1 ?? null;
  const top5 = auto?.values.A2 ?? null;
  const autoDate = auto?.date ?? null;

  const btc = stand().bitcoin.heute;

  return (
    <>
      {/* The argument first: decentralization needs a scale */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-3 sm:pt-5">
        <aside className="border-l-[3px] border-[#e8b85a] bg-[#e8b85a]/[0.07] px-4 py-3 sm:px-6 sm:py-4" aria-label={t('Why a score', 'Warum ein Score')}>
          <p className="font-display text-[25px] sm:text-[34px] leading-tight text-[#ffe2a0]">{t('How decentralized? No answer without a scale.', 'Wie dezentral? Ohne Skala keine Antwort.')}</p>
          <p className="!max-w-none mt-2 text-[17px] sm:text-[20px] font-semibold leading-snug text-white">
            {t(
              'Research shows how decentralization can be measured. NotSoDeFi makes it understandable for everyone who has money in crypto or is thinking of putting it in.',
              'Forschung zeigt, wie sich Dezentralisierung messen lässt. NotSoDeFi macht es verständlich für alle, die Geld in Krypto haben oder hineinstecken wollen.',
            )}
          </p>
          <p className="!max-w-none mt-1.5 text-[14px] sm:text-[16px] leading-snug text-[#e1d2b3]">
            {t(
              'As with temperature: without a scale there is only “warmer” or “colder”. That is already a judgement, just a rough one. A scale makes it more precise and open to checking.',
              'Wie bei der Temperatur: Ohne Skala bleibt nur „wärmer“ oder „kälter“. Schon das ist ein Urteil, nur ein ungenaues. Die Skala macht es genauer und nachprüfbar.',
            )}{' '}
            <Link href={href('/objections')} className="font-semibold text-[#e8b85a] hover:text-[#ffe2a0] underline underline-offset-4 whitespace-nowrap">
              {t('Objections and answers', 'Einwände und Antworten')} →
            </Link>
          </p>
        </aside>
      </div>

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
              'Every crypto project is a vault. Decentralized means: nobody can open it alone. Check your own coin with the toolkit: open rules, result right away.',
              'Jedes Krypto-Projekt ist ein Tresor. Dezentral heißt: Niemand kann ihn allein aufsperren. Prüf deinen eigenen Coin mit dem Baukasten: offene Regeln, Ergebnis sofort.',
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
          value={fmtRange(lang, btc)}
          caption={t('BTC today /10', 'BTC heute /10')}
          label={t(`Bitcoin, today: ${fmtRange(lang, btc)} out of 10`, `Bitcoin, heute: ${fmtRange(lang, btc)} von 10`)}
          arc={btc.low / 10}
          arcTo={btc.high / 10}
          arcColor={scoreGlow(mid(btc))}
          turning
          className="order-first md:order-none max-w-[220px] sm:max-w-[380px] mx-auto"
        />
      </section>

      {/* Second door: the Networks section, visible right below the hero */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 mb-8">
        <Link href={href('/networks')} className="safe group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 px-5 py-4 sm:px-6">
          <b className="font-mono text-xs tracking-[0.2em] text-[#e8b85a] whitespace-nowrap">{t('NETWORKS', 'NETZE')}</b>
          <span className="flex-1 text-[15px] sm:text-base text-[#e1d2b3]">
            {t('Where do the computers run? ', 'Wo laufen die Rechner? ')}
            {hero ? (
              <>
                <span className="font-display text-[22px] text-white">{hero.btcInfra}</span> {t('hosting providers carry half of Bitcoin, ', 'Hoster tragen die Hälfte von Bitcoin, ')}
                <span className="font-display text-[22px] text-white">{hero.torInfra}</span> {t('half of Tor. Measured daily, also Lightning and Nostr.', 'die Hälfte von Tor. Täglich gemessen, dazu Lightning und Nostr.')}
              </>
            ) : t('Hosting concentration of Bitcoin, Tor, Lightning and Nostr, measured daily.', 'Hoster-Konzentration von Bitcoin, Tor, Lightning und Nostr, täglich gemessen.')}
          </span>
          <span className="font-semibold text-[#e8b85a] whitespace-nowrap group-hover:text-[#ffe2a0]">{t('To the networks', 'Zu den Netzen')} →</span>
        </Link>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* The vault wall: every project a vault */}
        <section id="tresorwand" className="scroll-mt-20 pb-8" aria-labelledby="wall-heading">
          <h2 id="wall-heading" className="text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.05]">
            {t('The ', 'Die ')}<em>{t('vault wall', 'Tresorwand')}</em>
          </h2>
          <p className="mt-2 max-w-2xl text-[16px] text-[#b9a684]">
            {t(
              'Three answers per network instead of one score: how it stands today, how fair the launch was and whether the rules were kept. Each figure is a range. It shows how the result changes with the assumptions.',
              'Drei Angaben je Netz statt einer Note: wie es heute steht, wie fair der Start war und ob die Regeln gehalten haben. Jede Angabe ist eine Spanne. Sie zeigt, wie sich das Ergebnis je nach Annahmen verändert.',
            )}
          </p>
          <VaultWall lang={lang} />
          <p className="mt-4 flex flex-wrap justify-between gap-2 text-xs text-white/55">
            <span>{t('Scale 0 to 10, launch 0 to 9. Educational analysis, not financial advice.', 'Skala 0 bis 10, Start 0 bis 9. Bildungsanalyse, keine Anlageberatung.')}</span>
            <Link href={href('/projects')} className="text-blue-400 hover:text-blue-300">{t('Full table', 'Ganze Tabelle')} →</Link>
          </p>
        </section>

        {/* Side note: visible, but it does not carry the page */}
        {pools !== null && top5 !== null && autoDate && (
          <aside className="mb-8 flex flex-col sm:flex-row gap-1.5 sm:gap-4 border-l-[3px] border-[#e8b85a] bg-[#e8b85a]/[0.06] px-5 py-4 text-[15px] leading-relaxed text-[#d9c9a8]" aria-label={t('Good to know', 'Gut zu wissen')}>
            <b className="font-mono text-xs tracking-[0.2em] text-[#e8b85a] whitespace-nowrap pt-1">{t('GOOD TO KNOW', 'GUT ZU WISSEN')}</b>
            <span>
              {t(
                `Take Bitcoin: ${pools} mining pools currently build more than half of the blocks, the five largest ${top5} percent (mempool.space, as of ${formatDate(autoDate, lang)}). Miners can switch pools at any time. The first number shows how many pools make a majority, the second the share of the five largest. Both count in “Today”, next to other criteria, and neither decides alone.`,
                `Beispiel Bitcoin: Hier bauen derzeit ${pools} Mining-Pools mehr als die Hälfte der Blöcke, die fünf größten ${top5} Prozent (mempool.space, Stand ${formatDate(autoDate, lang)}). Miner können den Pool jederzeit wechseln. Die erste Zahl zeigt, wie viele Pools zusammen die Mehrheit erreichen, die zweite den Anteil der fünf größten. Beide zählen bei „Heute“, neben anderen Kriterien, und keine entscheidet allein.`,
              )}
            </span>
          </aside>
        )}
        {/* The toolkit: anyone can score their own coin */}
        <section className="safe mb-10 p-5 sm:p-8" aria-labelledby="toolkit-heading">
          <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,22rem)] lg:gap-10 lg:items-start">
            <div>
              <h2 id="toolkit-heading" className="text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.02]">
                {t('The ', 'Der ')}<em>{t('toolkit', 'Baukasten')}</em>{t(': check your own coin.', ': prüf deinen eigenen Coin.')}
              </h2>
              <ol className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-3 wide-list">
                {[
                  [t('Enter the values', 'Werte eintragen'), t('One value per criterion, from public sources.', 'Für jedes Kriterium ein Wert aus öffentlichen Quellen.')],
                  [t('See the result at once', 'Ergebnis sofort sehen'), t('Same calculation as the vault wall, given as a range.', 'Dieselbe Rechnung wie die Tresorwand, als Spanne.')],
                  [t('Or let an AI draft it', 'Oder KI vorarbeiten lassen'), t('With this template an AI searches for sources. Checking stays your job.', 'Mit dieser Vorlage sucht eine KI nach Quellen. Prüfen bleibt deine Aufgabe.')],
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

    <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-12">
      {/* Returning visitors + what's new */}
      <VisitDigest />
      <Collapse title={t("What's new", 'Was ist neu')} hint={t('The latest changes, with dates', 'Die letzten Änderungen mit Datum')}>
        <div className="[&>section]:max-w-none [&>section]:mx-0 [&>section]:mb-0">
          <WhatsNew lang={lang} />
        </div>
      </Collapse>

      {/* The model in one fold: what the three answers are */}
      <Collapse
        title={t('The model: today, launch, rule fidelity', 'Das Modell: Heute, Start, Regeltreue')}
        hint={t('Three separate answers, no total score', 'Drei getrennte Angaben, keine Gesamtnote')}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {([
            ['chain', t('Today', 'Heute'), t('Who can stop or control the network today: block production, software, nodes and powers over the rules. Unknown counts as the worst value.', 'Wer das Netz heute anhalten oder lenken kann: Blockproduktion, Software, Knoten und Macht über die Regeln. Unbekanntes zählt wie der schlechteste Wert.')],
            ['control', t('Launch', 'Start'), t('Advantages of the creators at launch: reserved shares or early own mining, and whether launch time and software were public. 9 points at most.', 'Vorteile der Macher beim Start: reservierte Anteile oder früh selbst Geschürftes, und ob Starttermin und Software öffentlich waren. Höchstens 9 Punkte.')],
            ['fairness', t('Rule fidelity', 'Regeltreue'), t('Interventions in balances or the chain and mandatory updates, over the whole history and over the last ten years.', 'Eingriffe in Guthaben oder Kette und Pflicht-Updates, über die ganze Geschichte und über die letzten zehn Jahre.')],
          ] as const).map(([k, name, text]) => (
            <div key={k} className={`border-t-2 ${CAT_COLOR[k].rule} pt-4`}>
              <h3 className={CAT_COLOR[k].text}>{name}</h3>
              <p className="text-sm text-white/65">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-white/65">
          {t(
            'The model covers open, permissionless protocols. Some have a foundation (Ethereum, for example); the model looks at how much control it actually has. Decentralization ≠ price.',
            'Das Modell deckt offene, erlaubnisfreie Protokolle ab. Manche haben eine Stiftung (etwa Ethereum); das Modell schaut, wie viel Kontrolle sie tatsächlich hat. Dezentralisierung ≠ Kurs.',
          )}
        </p>
        <p className="mt-3 text-sm">
          <Link href={href('/methodology')} className="text-blue-400 hover:text-blue-300 underline underline-offset-4">
            {t('How it is calculated', 'So wird gerechnet')} →
          </Link>
        </p>
      </Collapse>

      {/* Small print in one row: corrections welcome, sister projects */}
      <p className="mt-10 text-sm text-white/60 flex flex-wrap gap-x-6 gap-y-2">
        <span>
          <b className="font-mono text-xs tracking-[0.18em] text-[#e8b85a] mr-2">{t('CORRECTIONS', 'KORREKTUREN')}</b>
          {t('Spot an error? ', 'Fehler entdeckt? ')}
          <a href="https://github.com/maxim91136/notsodefi/issues" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline">
            {t('Open an issue', 'Issue öffnen')}
          </a>
        </span>
        <span>
          {t('Also: ', 'Aus derselben Reihe: ')}
          <a href="https://satoshisgrid.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline">SatoshisGrid</a>
          {' · '}
          <a href="https://bittensor-labs.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline">Bittensor-Labs</a>
        </span>
      </p>
    </div>
    </>
  );
}
