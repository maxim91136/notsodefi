import Link from 'next/link';
import { NakamotoGame } from '@/components/data';

const LEVELS = [
  { title: 'Nobody', text: 'No key, no switch, no admin. The rules can only change if almost everybody agrees.' },
  { title: 'Many', text: 'A large, independent group has to agree before anything can be paused or changed.' },
  { title: 'A few', text: 'A small group of key holders (a multisig) can pause, upgrade or move funds.' },
  { title: 'One', text: 'A single company or person can stop or rewrite the system. That is the kill switch the framework caps at 1.0.' },
];

export default function LearnPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <Link href="/" className="text-blue-400 hover:text-blue-300 text-sm">
          &larr; Home
        </Link>
      </div>

      <h1 className="text-4xl font-bold mb-4">Decentralization in five minutes</h1>
      <p className="text-white/70 mb-2">
        &ldquo;Decentralized&rdquo; sounds like a yes-or-no label. It is not. It is a question: <em>how many parties would have to cooperate
        to stop, change or take over this network?</em> The bigger that number, the harder it is to push the network around.
      </p>
      <p lang="de" className="text-sm text-white/50 mb-10">
        Auf Deutsch: Dezentral ist kein Ja-oder-Nein. Die Frage ist, wie viele Beteiligte zusammenspielen müssten, um ein Netzwerk zu stoppen,
        zu ändern oder zu übernehmen. Die Seite ist auf Englisch und keine Anlageberatung.
      </p>

      <section aria-labelledby="game-heading" className="mb-12">
        <h2 id="game-heading" className="text-2xl font-semibold mb-2">1. Try it: the Nakamoto coefficient</h2>
        <p className="text-white/60 mb-4">
          The Nakamoto coefficient is the smallest number of parties that together control more than half of a network&rsquo;s power
          (for example mining pools or validators). Take over parties until you pass 50 %, then switch the scenario.
        </p>
        <NakamotoGame />
        <p className="mt-3 text-xs text-white/40">Teaching numbers, not a real project. Real values are on the project pages.</p>
      </section>

      <section aria-labelledby="nodes-heading" className="mb-12">
        <h2 id="nodes-heading" className="text-2xl font-semibold mb-2">2. A thousand nodes can still be one point of failure</h2>
        <p className="text-white/60 mb-4">
          A node is a computer that checks the network&rsquo;s rules. More nodes sound safer. But what counts is <strong className="text-white/80">who
          runs them and where</strong>. A thousand nodes rented from the same cloud company can disappear with one decision or one outage.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm font-mono text-white/50 mb-1">Looks safe</p>
            <p className="text-3xl font-bold">1,000 nodes</p>
          </div>
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
            <p className="text-sm font-mono text-amber-400/80 mb-1">Looks different up close</p>
            <p className="text-3xl font-bold">3 hosting companies</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-white/50">
          That is why the framework looks at hosting and geography, not just the node count (criterion A4). See the numbers for each
          project on its page and the daily <Link href="/history" className="underline hover:text-white/80">history</Link>.
        </p>
      </section>

      <section aria-labelledby="stop-heading" className="mb-12">
        <h2 id="stop-heading" className="text-2xl font-semibold mb-2">3. Who can press stop?</h2>
        <p className="text-white/60 mb-4">Every project sits somewhere on this ladder. Find out where before you trust the word &ldquo;unstoppable&rdquo;.</p>
        <ol className="space-y-2">
          {LEVELS.map((l, i) => (
            <li key={l.title} className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
              <span className="font-mono text-white/40 w-6">{i + 1}</span>
              <div>
                <p className="font-semibold">{l.title}</p>
                <p className="text-sm text-white/60">{l.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="next-heading">
        <h2 id="next-heading" className="text-2xl font-semibold mb-3">Where to go next</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/projects" className="px-5 py-2.5 bg-white text-black font-medium rounded-lg hover:bg-white/90">See the ranking</Link>
          <Link href="/finder" className="px-5 py-2.5 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20">Rank by what you care about</Link>
          <Link href="/methodology" className="px-5 py-2.5 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20">How the score works</Link>
        </div>
        <p className="mt-6 text-xs text-white/40">Educational content, not financial advice.</p>
      </section>
    </div>
  );
}
