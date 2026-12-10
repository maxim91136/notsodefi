import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader } from '@/components/ui';
import { getAllCriteria } from '@/lib/framework';
import { bitcoin } from '@/lib/data/projects/bitcoin';
import { VisitDigest, WhatsNew } from '@/components/data';
import { Leaderboard } from '@/components/projects';
import { CATEGORIES_DE, localizeCriterion } from '@/lib/i18n/de-framework';

import { alternates } from '@/lib/i18n/meta';

export const metadata = { alternates: alternates('/', 'de') };

export default function HomePageDe() {
  const criteria = getAllCriteria();
  const chainCriteria = criteria.filter((c) => c.category === 'chain');
  const controlCriteria = criteria.filter((c) => c.category === 'control');
  const fairnessCriteria = criteria.filter((c) => c.category === 'fairness');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Hero */}
      <section className="text-center mb-12">
        <h1 className="sr-only">NotSoDeFi.com: Dezentralisierung messen</h1>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/panel.svg"
          width={400}
          height={140}
          alt="Instrumententafel mit drei Anzeigen: Chain, Control, Fairness"
          className="mx-auto mb-8 w-full max-w-md h-auto drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)]"
        />
        <p className="text-lg text-white/50 max-w-3xl mx-auto mb-6">
          <span className="text-white/80 font-semibold">Dieses Modell misst Dezentralisierung in drei Dimensionen:</span>{' '}
          Kontrolle über den Konsens, Macht in der Governance und Verteilung der Mittel. Ein Projekt bekommt Punkte danach, ob einzelne Beteiligte in diesen Bereichen unverhältnismäßig viel Einfluss haben.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/de/projects"
            className="px-6 py-3 bg-white text-black font-medium rounded-lg font-mono hover:bg-white/90 shadow-[inset_0_-2px_0_rgba(0,0,0,0.18)] transition-colors"
          >
            Projekte ansehen
          </Link>
          <Link
            href="/de/calculator"
            className="px-6 py-3 bg-white/10 text-white font-medium rounded-lg hover:bg-white/20 transition-colors border border-white/20"
          >
            Wertungsrechner
          </Link>
          <Link
            href="/de/learn"
            className="px-6 py-3 bg-white/10 text-white font-medium rounded-lg hover:bg-white/20 transition-colors border border-white/20"
          >
            Neu hier? Lernen
          </Link>
        </div>
      </section>

      {/* Live ranking */}
      <Leaderboard lang="de" />

      <div className="mb-12 text-center">
        <p className="text-sm text-white/40 max-w-2xl mx-auto mb-4">
          Das Modell deckt derzeit Protokolle ohne kontrollierende Rechtsperson ab. Der Umfang kann wachsen, wenn die Methodik weiterentwickelt wird.
        </p>
        <div className="flex flex-wrap justify-center gap-3 ">
          <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-mono text-white/80">
            Daten selbst prüfen
          </span>
          <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-mono text-white/80">
            Messbare Kennzahlen
          </span>
          <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-mono text-white/80">
            Dezentralisierung ≠ Kurs
          </span>
        </div>
      </div>

      {/* Returning visitors: what changed since the last visit (browser-local) */}
      <VisitDigest />

      {/* What's new */}
      <WhatsNew lang="de" />

      {/* Bitcoin Benchmark */}
      <section className="mb-12">
        <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-orange-500/10 to-orange-500/0 border border-orange-500/20">
          <p className="text-orange-400/80 text-sm font-mono uppercase tracking-wider mb-4">Der Maßstab</p>
          <div className="flex items-center justify-center gap-6 mb-4">
            <Image
              src="/bitcoin-logo.svg"
              alt="Bitcoin"
              width={64}
              height={64}
              className="flex-shrink-0"
            />
            <span className="text-5xl font-bold text-orange-400">{String(bitcoin.scores.totalScore).replace('.', ',')}</span>
            <div className="text-left">
              <p className="text-2xl font-bold text-white">Bitcoin</p>
              <p className="text-white/50 text-sm">Über 15 Jahre, kein Premine, keine Stiftung, kein Kill-Switch</p>
            </div>
          </div>
          <p className="text-white/40 text-sm max-w-xl mx-auto">
            2009 ohne Premine, ohne Risikokapital und ohne Stiftung gestartet. Derzeit das Projekt mit der höchsten Wertung in diesem Modell.
          </p>
        </div>
      </section>

      {/* Plain-language intro */}
      <section aria-labelledby="intro-heading" className="mb-12 max-w-3xl mx-auto rounded-xl bg-white/5 border border-white/10 p-6">
        <h2 id="intro-heading" className="text-sm font-mono uppercase tracking-wider text-white/60 mb-3">In einfachen Worten</h2>
        <p className="text-white/80 mb-3">
          Viele Krypto-Projekte nennen sich &bdquo;dezentral&ldquo; (keine einzelne Person und keine einzelne Firma hat das Sagen). Diese Seite
          prüft das mit öffentlichen Daten und gibt jedem Projekt eine Wertung von 0 bis 10. So siehst du, wer wirklich die Macht hat, bevor du einem Projekt vertraust.
        </p>
        <p className="text-white/60 text-sm mb-3">
          Zwei Begriffe, die dir begegnen: Ein <strong className="text-white/80">Premine</strong> bedeutet, dass Coins für die Gründer
          entstanden sind, bevor die Öffentlichkeit welche bekommen konnte. Ein <strong className="text-white/80">Kill-Switch</strong> bedeutet, dass eine
          einzelne Stelle das Netz allein anhalten oder ändern kann.
        </p>
        <p className="text-white/60 text-sm">
          Bildungsanalyse, keine Anlageberatung.{' '}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- anderes Wurzel-Layout, normaler Link nötig */}
          <a href="/" hrefLang="en" lang="en" className="underline hover:text-white">Read in English</a>
        </p>
      </section>

      {/* Framework Overview */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-center mb-4">Das Modell</h2>
        <p className="text-center text-white/60 mb-12 max-w-2xl mx-auto">
          14 Kriterien in drei Kategorien. Projekte mit einem Admin-Kill-Switch werden auf 1,0 begrenzt.
        </p>

        {/* Formula */}
        <div className="text-center mb-12 p-6 rounded-xl bg-white/5 border border-white/10">
          <code className="text-lg font-mono text-white/80">
            Gesamtwertung = 0,4 × Chain + 0,4 × Control + 0,2 × Fairness
          </code>
        </div>

        {/* Score Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ScoreSection category="chain" criteria={chainCriteria} color="blue" />
          <ScoreSection category="control" criteria={controlCriteria} color="purple" />
          <ScoreSection category="fairness" criteria={fairnessCriteria} color="green" />
        </div>
      </section>

      {/* Why This Matters */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-center mb-12">Warum das wichtig ist</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent>
              <h3 className="font-semibold text-white mb-2">Messbare Kennzahlen</h3>
              <p className="text-sm text-white/60">
                14 Kriterien zu Validator-Konzentration, Token-Verteilung,
                Macht in der Governance und Kontrolle durch Unternehmen.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <h3 className="font-semibold text-white mb-2">Daten zur Konzentration</h3>
              <p className="text-sm text-white/60">
                Das Modell macht Konzentration sichtbar. Was davon für den eigenen
                Fall wichtig ist, entscheidest du.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <h3 className="font-semibold text-white mb-2">Fortschritt verfolgen</h3>
              <p className="text-sm text-white/60">
                Dezentralisierung ist ein Weg. Mit gleichbleibender Messung siehst du,
                wie sich Projekte über die Zeit entwickeln.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-16 px-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10">
        <h2 className="text-2xl font-bold mb-4">Schau dir die Daten an.</h2>
        <p className="text-white/60 mb-8">
          Sieh dir bewertete Projekte an oder berechne die Wertung für neue.
        </p>
        <Link
          href="/de/projects"
          className="px-8 py-3 bg-white text-black font-medium rounded-lg font-mono hover:bg-white/90 shadow-[inset_0_-2px_0_rgba(0,0,0,0.18)] transition-colors"
        >
          Projekte ansehen
        </Link>
      </section>

      {/* Notice */}
      <section className="mt-20">
        <div className="p-4 rounded-lg bg-yellow-500/15 border border-yellow-500/40 text-center">
          <p className="text-yellow-400 font-bold text-lg mb-1">
            🚧 In Arbeit
          </p>
          <p className="text-white/70 text-sm max-w-2xl mx-auto">
            Die Wertungen können Fehler enthalten. Wenn dir etwas Ungenaues auffällt, bitte{' '}
            <a
              href="https://github.com/maxim91136/notsodefi/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-400 hover:text-yellow-300 underline font-medium"
            >
              ein Issue öffnen
            </a>{' '}
            oder einen Pull Request schicken. Beiträge aus der Community machen das Modell besser.
          </p>
        </div>
      </section>

      {/* Series */}
      <section className="mt-20">
        <p className="text-white/40 text-xs font-mono uppercase tracking-wider mb-4">
          Teil einer Reihe zur Dezentralisierung von Netzwerken
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href="https://nosinglepoint.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-lg border border-white/10 hover:border-white/20 hover:bg-white/5 transition-colors"
          >
            <p className="font-semibold text-white">NoSinglePoint</p>
            <p className="text-sm text-white/50">Analyse der Zentralisierung von Netzwerken</p>
          </a>
          <a
            href="https://satoshisgrid.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-lg border border-white/10 hover:border-white/20 hover:bg-white/5 transition-colors"
          >
            <p className="font-semibold text-white">SatoshisGrid</p>
            <p className="text-sm text-white/50">Das Bitcoin-Netzwerk sichtbar gemacht</p>
          </a>
          <a
            href="https://bittensor-labs.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-lg border border-white/10 hover:border-white/20 hover:bg-white/5 transition-colors"
          >
            <p className="font-semibold text-white">Bittensor-Labs</p>
            <p className="text-sm text-white/50">Dashboard für das Bittensor-Netzwerk und seine Subnets</p>
          </a>
        </div>
      </section>
    </div>
  );
}

function ScoreSection({
  category,
  criteria,
  color,
}: {
  category: 'chain' | 'control' | 'fairness';
  criteria: ReturnType<typeof getAllCriteria>;
  color: 'blue' | 'purple' | 'green';
}) {
  const { name, description } = CATEGORIES_DE[category];
  const borderColors = {
    blue: 'border-blue-500/30',
    purple: 'border-purple-500/30',
    green: 'border-green-500/30',
  };
  const textColors = {
    blue: 'text-blue-400',
    purple: 'text-purple-400',
    green: 'text-green-400',
  };

  return (
    <Card className={borderColors[color]}>
      <CardHeader>
        <h3 className={`font-semibold ${textColors[color]}`}>{name}</h3>
        <p className="text-sm text-white/50">{description}</p>
      </CardHeader>
      <CardContent className="space-y-3">
        {criteria.map((c) => (
          <div key={c.id} className="flex items-start gap-3">
            <span className="flex-shrink-0 w-8 h-8 rounded bg-white/5 flex items-center justify-center text-xs font-mono text-white/60">
              {c.id}
            </span>
            <div>
              <p className="text-sm font-medium text-white">{localizeCriterion(c, 'de').name}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
