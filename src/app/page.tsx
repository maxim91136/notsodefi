import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader } from '@/components/ui';
import { getAllCriteria, CATEGORIES } from '@/lib/framework';
import { bitcoin } from '@/lib/data/projects/bitcoin';
import { VisitDigest, WhatsNew } from '@/components/data';
import { Leaderboard } from '@/components/projects';

export default function HomePage() {
  const criteria = getAllCriteria();
  const chainCriteria = criteria.filter((c) => c.category === 'chain');
  const controlCriteria = criteria.filter((c) => c.category === 'control');
  const fairnessCriteria = criteria.filter((c) => c.category === 'fairness');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Hero */}
      <section className="text-center mb-12">
        <h1 className="sr-only">NotSoDeFi.com: measuring real decentralization</h1>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/panel.svg"
          width={400}
          height={140}
          alt="Instrument panel with three gauges: Chain, Control, Fairness"
          className="mx-auto mb-8 w-full max-w-md h-auto drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)]"
        />
        <p className="text-lg text-white/50 max-w-3xl mx-auto mb-6">
          <span className="text-white/80 font-semibold">This framework measures decentralization across three dimensions:</span>{' '}
          consensus control, governance power, and fund distribution. Projects are scored based on whether single entities hold disproportionate influence in these areas.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/projects"
            className="px-6 py-3 bg-white text-black font-medium rounded-lg font-mono hover:bg-white/90 shadow-[inset_0_-2px_0_rgba(0,0,0,0.18)] transition-colors"
          >
            View Projects
          </Link>
          <Link
            href="/calculator"
            className="px-6 py-3 bg-white/10 text-white font-medium rounded-lg hover:bg-white/20 transition-colors border border-white/20"
          >
            Score Calculator
          </Link>
          <Link
            href="/learn"
            className="px-6 py-3 bg-white/10 text-white font-medium rounded-lg hover:bg-white/20 transition-colors border border-white/20"
          >
            New here? Learn
          </Link>
        </div>
      </section>

      {/* Live ranking */}
      <Leaderboard />

      <div className="mb-12 text-center">
        <p className="text-sm text-white/40 max-w-2xl mx-auto mb-4">
          This framework currently covers protocols without a controlling legal entity. Coverage may expand as methodology is refined.
        </p>
        <div className="flex flex-wrap justify-center gap-3 ">
          <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-mono text-white/80">
            Verify the data
          </span>
          <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-mono text-white/80">
            Data-driven metrics
          </span>
          <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-mono text-white/80">
            Decentralization ≠ Price
          </span>
        </div>
      </div>

      {/* Returning visitors: what changed since the last visit (browser-local) */}
      <VisitDigest />

      {/* What's new: latest hand-written entries, also in /feed.xml */}
      <WhatsNew />


      {/* Bitcoin Benchmark */}
      <section className="mb-12">
        <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-orange-500/10 to-orange-500/0 border border-orange-500/20">
          <p className="text-orange-400/80 text-sm font-mono uppercase tracking-wider mb-4">The Benchmark</p>
          <div className="flex items-center justify-center gap-6 mb-4">
            <Image
              src="/bitcoin-logo.svg"
              alt="Bitcoin"
              width={64}
              height={64}
              className="flex-shrink-0"
            />
            <span className="text-5xl font-bold text-orange-400">{bitcoin.scores.totalScore}</span>
            <div className="text-left">
              <p className="text-2xl font-bold text-white">Bitcoin</p>
              <p className="text-white/50 text-sm">15+ years, no premine, no foundation, no kill switch</p>
            </div>
          </div>
          <p className="text-white/40 text-sm max-w-xl mx-auto">
            Launched in 2009 without premine, VC funding, or foundation structure. Currently the highest-scoring project in this framework.
          </p>
        </div>
      </section>

      {/* Plain-language intro */}
      <section aria-labelledby="intro-heading" className="mb-12 max-w-3xl mx-auto rounded-xl bg-white/5 border border-white/10 p-6">
        <h2 id="intro-heading" className="text-sm font-mono uppercase tracking-wider text-white/60 mb-3">In plain words</h2>
        <p className="text-white/80 mb-3">
          Many crypto projects call themselves &ldquo;decentralized&rdquo; (no single person or company in charge). This site checks that claim
          with public data and gives each project a score from 0 to 10. So you can see who really holds the power before you trust a project.
        </p>
        <p className="text-white/60 text-sm mb-3">
          Two terms you will see: a <strong className="text-white/80">premine</strong> means coins were created for the founders
          before the public could get any, and a <strong className="text-white/80">kill switch</strong> means one party can stop or
          change the network on its own.
        </p>
        <p lang="de" className="text-white/60 text-sm">
          Auf Deutsch: Viele Krypto-Projekte nennen sich &bdquo;dezentral&ldquo;. Diese Seite prüft das mit öffentlichen Daten und bewertet
          jedes Projekt von 0 bis 10. So siehst du, wer wirklich die Macht hat, bevor du einem Projekt vertraust. Die Seite ist
          auf Englisch und keine Anlageberatung.
        </p>
      </section>


      {/* Framework Overview */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-center mb-4">The Framework</h2>
        <p className="text-center text-white/60 mb-12 max-w-2xl mx-auto">
          14 criteria across three categories. Projects with admin kill switches are capped at 1.0.
        </p>

        {/* Formula */}
        <div className="text-center mb-12 p-6 rounded-xl bg-white/5 border border-white/10">
          <code className="text-lg font-mono text-white/80">
            TotalScore = 0.4 × Chain + 0.4 × Control + 0.2 × Fairness
          </code>
        </div>

        {/* Score Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ScoreSection
            category="chain"
            criteria={chainCriteria}
            color="blue"
          />
          <ScoreSection
            category="control"
            criteria={controlCriteria}
            color="purple"
          />
          <ScoreSection
            category="fairness"
            criteria={fairnessCriteria}
            color="green"
          />
        </div>
      </section>

      {/* Why This Matters */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-center mb-12">Why This Matters</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent>
              <h3 className="font-semibold text-white mb-2">Quantifiable Metrics</h3>
              <p className="text-sm text-white/60">
                14 criteria measuring validator concentration, token distribution,
                governance power, and corporate control.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <h3 className="font-semibold text-white mb-2">Concentration Data</h3>
              <p className="text-sm text-white/60">
                The framework surfaces concentration metrics. Users determine
                relevance for their own use cases.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <h3 className="font-semibold text-white mb-2">Track Progress</h3>
              <p className="text-sm text-white/60">
                Decentralization is a journey. Track how projects evolve over
                time with consistent measurement.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-16 px-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10">
        <h2 className="text-2xl font-bold mb-4">Explore the data.</h2>
        <p className="text-white/60 mb-8">
          Explore scored projects or calculate scores for new ones.
        </p>
        <Link
          href="/projects"
          className="px-8 py-3 bg-white text-black font-medium rounded-lg font-mono hover:bg-white/90 shadow-[inset_0_-2px_0_rgba(0,0,0,0.18)] transition-colors"
        >
          Explore Projects
        </Link>
      </section>

      {/* Notice */}
      <section className="mt-20">
        <div className="p-4 rounded-lg bg-yellow-500/15 border border-yellow-500/40 text-center">
          <p className="text-yellow-400 font-bold text-lg mb-1">
            🚧 Work in Progress
          </p>
          <p className="text-white/70 text-sm max-w-2xl mx-auto">
            Scores may contain errors. If you spot inaccuracies, please{' '}
            <a
              href="https://github.com/maxim91136/notsodefi/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-400 hover:text-yellow-300 underline font-medium"
            >
              open an issue
            </a>{' '}
            or submit a PR. Community contributions make this framework better.
          </p>
        </div>
      </section>

      {/* Series */}
      <section className="mt-20">
        <p className="text-white/40 text-xs font-mono uppercase tracking-wider mb-4">
          Part of a series on network decentralization
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href="https://nosinglepoint.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-lg border border-white/10 hover:border-white/20 hover:bg-white/5 transition-colors"
          >
            <p className="font-semibold text-white">NoSinglePoint</p>
            <p className="text-sm text-white/50">Network centralization analyzer</p>
          </a>
          <a
            href="https://satoshisgrid.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-lg border border-white/10 hover:border-white/20 hover:bg-white/5 transition-colors"
          >
            <p className="font-semibold text-white">SatoshisGrid</p>
            <p className="text-sm text-white/50">Bitcoin network visualization</p>
          </a>
          <a
            href="https://bittensor-labs.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-lg border border-white/10 hover:border-white/20 hover:bg-white/5 transition-colors"
          >
            <p className="font-semibold text-white">Bittensor-Labs</p>
            <p className="text-sm text-white/50">Bittensor network &amp; subnet dashboard</p>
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
  const { name, description } = CATEGORIES[category];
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
              <p className="text-sm font-medium text-white">{c.name}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
