import Link from 'next/link';
import { NakamotoGame } from '@/components/data';
import { deMeta } from '@/lib/i18n/meta';

export const metadata = deMeta('Lernen', 'Dezentralisierung in fünf Minuten: was sie bedeutet, warum die Zahl der Nodes täuschen kann, und ein Spiel zum Nakamoto-Koeffizienten.', '/learn');

const LEVELS = [
  { title: 'Niemand', text: 'Kein Schlüssel, kein Schalter, kein Admin. Die Regeln ändern sich nur, wenn sich fast alle einig sind.' },
  { title: 'Viele', text: 'Eine große, unabhängige Gruppe muss zustimmen, bevor etwas angehalten oder geändert werden kann.' },
  { title: 'Wenige', text: 'Eine kleine Gruppe von Schlüsselinhabern (eine Multisig) kann anhalten, Updates einspielen oder Mittel bewegen.' },
  { title: 'Einer', text: 'Ein einzelnes Unternehmen oder eine einzelne Person kann das System stoppen oder umschreiben. Das ist der Kill-Switch, den das Modell auf 1,0 begrenzt.' },
];

export default function LearnPageDe() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <Link href="/de" className="text-blue-400 hover:text-blue-300 text-sm">
          &larr; Startseite
        </Link>
      </div>

      <h1 className="text-4xl font-bold mb-4">Dezentralisierung in fünf Minuten</h1>
      <p className="text-white/70 mb-2">
        &bdquo;Dezentral&ldquo; klingt nach einem Ja-oder-Nein-Etikett. Das stimmt nicht. Es ist eine Frage: <em>Wie viele Beteiligte müssten zusammenarbeiten,
        um dieses Netzwerk zu stoppen, zu ändern oder zu übernehmen?</em> Je größer diese Zahl, desto schwerer lässt sich das Netz herumschubsen.
      </p>
      <p className="text-sm text-white/50 mb-10">
        <a href="/learn" hrefLang="en" lang="en" className="underline hover:text-white">Read in English</a>
      </p>

      <section aria-labelledby="game-heading" className="mb-12">
        <h2 id="game-heading" className="text-2xl font-semibold mb-2">1. Probier es aus: der Nakamoto-Koeffizient</h2>
        <p className="text-white/60 mb-4">
          Der Nakamoto-Koeffizient ist die kleinste Zahl von Beteiligten, die zusammen mehr als die Hälfte der Macht in einem Netzwerk haben
          (zum Beispiel Mining-Pools oder Validatoren). Übernimm Beteiligte, bis du über 50 % kommst, und wechsle dann das Szenario.
        </p>
        <NakamotoGame />
        <p className="mt-3 text-xs text-white/40">Übungszahlen, kein echtes Projekt. Echte Werte stehen auf den Projektseiten.</p>
      </section>

      <section aria-labelledby="nodes-heading" className="mb-12">
        <h2 id="nodes-heading" className="text-2xl font-semibold mb-2">2. Tausend Nodes können trotzdem ein einzelner Ausfallpunkt sein</h2>
        <p className="text-white/60 mb-4">
          Ein Node ist ein Computer, der die Regeln des Netzwerks prüft. Mehr Nodes klingen sicherer. Entscheidend ist aber, <strong className="text-white/80">wer
          sie betreibt und wo</strong>. Tausend Nodes, die bei derselben Cloud-Firma gemietet sind, können mit einer Entscheidung oder einem Ausfall verschwinden.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm font-mono text-white/50 mb-1">Sieht sicher aus</p>
            <p className="text-3xl font-bold">1.000 Nodes</p>
          </div>
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
            <p className="text-sm font-mono text-amber-400/80 mb-1">Von Nahem anders</p>
            <p className="text-3xl font-bold">3 Hosting-Firmen</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-white/50">
          Deshalb schaut das Modell auf Hosting und Standorte, nicht nur auf die Zahl der Nodes (Kriterium A4). Die Zahlen zu jedem
          Projekt stehen auf dessen Seite, dazu der tägliche <Link href="/de/history" className="underline hover:text-white/80">Verlauf</Link>.
        </p>
      </section>

      <section aria-labelledby="stop-heading" className="mb-12">
        <h2 id="stop-heading" className="text-2xl font-semibold mb-2">3. Wer kann auf Stopp drücken?</h2>
        <p className="text-white/60 mb-4">Jedes Projekt steht irgendwo auf dieser Leiter. Finde heraus, wo, bevor du dem Wort &bdquo;unaufhaltbar&ldquo; vertraust.</p>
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
        <h2 id="next-heading" className="text-2xl font-semibold mb-3">Wie es weitergeht</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/de/projects" className="px-5 py-2.5 bg-white text-black font-medium rounded-lg hover:bg-white/90">Zur Rangliste</Link>
          <Link href="/de/finder" className="px-5 py-2.5 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20">Ordnen nach dem, was dir wichtig ist</Link>
          <Link href="/de/methodology" className="px-5 py-2.5 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20">So entsteht die Wertung</Link>
        </div>
        <p className="mt-6 text-xs text-white/40">Bildungsinhalt, keine Anlageberatung.</p>
      </section>
    </div>
  );
}
