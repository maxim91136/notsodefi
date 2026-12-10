import Link from 'next/link';
import { Card, CardContent, CardHeader } from '@/components/ui';
import { deMeta } from '@/lib/i18n/meta';

export const metadata = deMeta('Bekannte Probleme', 'Bekannte Probleme von Blockchain-Systemen und ihre Zielkonflikte.', '/problems');

interface Problem {
  title: string;
  problem: string;
  approach: string | { lead: string; bold: string; text: string }[];
  limit: string;
  approachTitle?: string;
}

const PROBLEMS: Problem[] = [
  {
    title: '1. Zentralisierung der Entwicklung',
    problem:
      'Wenige Maintainer kontrollieren Codeänderungen. Sie setzen Regeln, prüfen Code und entscheiden, was übernommen wird. Oft werden sie von einer Handvoll Organisationen finanziert.',
    approach:
      'Protokollregeln statt menschlicher Governance. Mathematische Vorgaben, die automatisch gelten. Keine Abstimmungen, keine Torwächter.',
    limit:
      'Jemand muss den ersten Code schreiben. Jemand setzt Checkpoints. Eine vollständig dezentrale Entwicklung ist wahrscheinlich unmöglich. Ziel ist, den Einfluss zu verringern, nicht ihn abzuschaffen.',
  },
  {
    title: '2. Zentralisierung durch Mining-Pools',
    problem:
      'Beim Solo-Mining schwanken die Erträge extrem. Ein Solo-Miner in einem großen Netz wartet Jahre auf einen Block. Das treibt Miner in Pools. Pools zentralisieren das Netz.',
    approach:
      'Anteilsbasiertes Mining im Protokoll. Belohnung im Verhältnis zu allen, die Arbeit nachweisen, nicht nur für die, die Blöcke finden. Ein dezentraler Pool direkt im Protokoll. Ergebnis: regelmäßig kleine statt selten große Belohnungen.',
    limit:
      'Verschiebt das Problem, löst es nicht vollständig. Aus „Wer kontrolliert die Pools?“ wird „Wer kontrolliert die Hashrate?“',
  },
  {
    title: '3. Zentralisierung durch Hardware',
    problem:
      'Spezialhardware (ASICs) verdrängt normale Nutzer. Wer die Chipproduktion kontrolliert, kontrolliert das Mining.',
    approach:
      'Dynamisch wachsender Speicherbedarf. Die Speicheranforderungen steigen mit der Zeit automatisch. Spezialhardware ist nach Monaten veraltet. Handelsübliche Hardware bleibt nutzbar.',
    limit:
      'Jede lohnende Tätigkeit zieht Spezialisierung an. Ziel ist nicht „keine ASICs“, sondern „ASICs haben keinen dauerhaften Vorteil“. GPU-Mining bleibt möglich. Die Spezialisierung kommt, sie wird nur teuer und kurzlebig.',
  },
  {
    title: '4. Finanzierung der Sicherheit auf lange Sicht',
    problem:
      'Die Blockbelohnungen halbieren sich in Richtung null. Die Sicherheit hängt dann langfristig von Transaktionsgebühren ab, die unvorhersehbar und möglicherweise zu niedrig sind.',
    approach:
      'Tail Emission. Nach der regulären Ausgabephase gibt es eine minimale, dauerhafte Belohnung. Sie sichert die Anreize für Miner, ohne von schwankenden Gebühren abzuhängen.',
    limit:
      'Es gibt keine feste Obergrenze mehr. Ein Zielkonflikt zwischen absoluter Knappheit und langfristiger Sicherheit.',
  },
  {
    title: '5. Anfälligkeit für Quantencomputer',
    problem:
      'Der Shor-Algorithmus bricht Kryptografie auf elliptischen Kurven (ECDSA, Schnorr). Der Grover-Algorithmus schwächt Hashfunktionen quadratisch. Die kritische Schwachstelle sind die Signaturen, nicht die Hashes.',
    approach:
      'Post-Quanten-Signaturen (SPHINCS+, Dilithium, FALCON). SHA3-512 für Hashfunktionen. Gitterbasierte Kryptografie für den Schlüsselaustausch.',
    limit:
      'Nach heutigen Schätzungen bleiben Jahrzehnte Puffer. Aber Schätzungen lagen schon falsch. Die Umstellung ist aufwendig.',
  },
  {
    title: '6. Reorg- und Double-Spend-Angriffe',
    problem:
      'Umorganisationen der Chain (Reorgs) ermöglichen Double-Spends. Die Sicherheit ist nur wahrscheinlichkeitsbasiert.',
    approachTitle: 'Mögliche Ansätze',
    approach: [
      { lead: 'Reward Vesting:', bold: '', text: 'Belohnungen werden über die Zeit gesperrt. Bei einem Reorg verliert der Angreifer die noch nicht freigegebenen Belohnungen.' },
      { lead: 'Reorg-Strafe:', bold: '', text: 'Quadratisch steigende Kosten für tiefe Reorgs.' },
      { lead: 'Absolute Finalität:', bold: '', text: 'Nach einer festgelegten Zeit lehnen Nodes Reorgs ab.' },
    ],
    limit:
      '51-%-Angriffe gewinnen weiterhin. Mathematik kann sie nur teuer machen, nicht verhindern. Absolute Finalität heißt: Lange Netzwerktrennungen spalten die Chain dauerhaft. Das ist ein Zielkonflikt, kein Fehler.',
  },
  {
    title: '7. Abhängigkeit von der Finanzierung',
    problem:
      'Die Entwicklung wird von wenigen Organisationen finanziert. Indirekter Einfluss ist unvermeidlich.',
    approach:
      'Breit gestreute Finanzierung. Keine einzelne Organisation sollte dominieren.',
    limit:
      'Jemand muss bezahlen. Fraglich ist nur, wer und unter welchen Bedingungen.',
  },
  {
    title: '8. Zentralisierung durch Liquid Staking',
    problem:
      'Liquid-Staking-Protokolle bündeln Stake. Das größte Liquid-Staking-Protokoll auf Ethereum macht rund 30 % des gestakten ETH aus. Nutzer übertragen aus Bequemlichkeit, und so entstehen neue Zentralisierungshebel in Proof-of-Stake-Systemen.',
    approach:
      'Selbstbegrenzende Mechanismen. Obergrenzen für Stake. Verteilte Validator-Technik (DVT). Anreize im Protokoll gegen Konzentration.',
    limit:
      'Bequemlichkeit gewinnt. Nutzer bevorzugen liquide Token gegenüber gesperrtem Stake. Die Marktkräfte begünstigen Konzentration.',
  },
  {
    title: '9. MEV (Maximal Extractable Value)',
    problem:
      'Blockproduzenten ziehen Wert ab, indem sie Transaktionen umsortieren. Versierte Akteure zentralisieren den Blockbau. Das erzeugt Druck zur Zentralisierung bei den Validatoren.',
    approach:
      'Proposer-Builder-Separation (PBS). Verschlüsselte Mempools. Protokolle für faire Reihenfolge. Umverteilung des MEV an die Nutzer.',
    limit:
      'MEV gehört zum Sortieren von Transaktionen dazu. Lösungen verteilen ihn um oder verschleiern ihn, beseitigen ihn aber nicht.',
  },
  {
    title: '10. Geografische Zentralisierung',
    problem:
      'Nodes, Miner und Validatoren konzentrieren sich in bestimmten Rechtsräumen. Das Mining-Verbot in China (2021) zeigte das regulatorische Risiko. Die Konzentration in einem einzigen Land ermöglicht eine koordinierte Abschaltung.',
    approach:
      'Anreize für geografische Verteilung. Konzentration bestrafen. Den Betrieb von Nodes in mehr Rechtsräumen zugänglich machen.',
    limit:
      'Günstiger Strom und freundliche Regulierung ziehen Konzentration an. Die Marktkräfte wirken gegen Verteilung.',
  },
  {
    title: '11. Zentralisierung bei RPC und Infrastruktur',
    problem:
      'Die meisten Nutzer greifen über zentrale RPC-Anbieter (Infura, Alchemy) auf Blockchains zu. Nur wenige betreiben eigene Nodes. Das schafft einzelne Ausfallpunkte und Hebel für Zensur.',
    approach:
      'Light Clients. Dezentrale RPC-Netzwerke. Den Betrieb von Nodes einfacher machen. Die Hardwareanforderungen für die Prüfung senken.',
    limit:
      'Einen Node zu betreiben ist umständlich. Zentrale Dienste bieten bessere Bedienung. Bequemlichkeit gewinnt.',
  },
  {
    title: '12. Zentralisierung bei Orakeln',
    problem:
      'Smart Contracts brauchen Daten von außen. Eine Handvoll Orakel-Netzwerke beherrscht diese Infrastruktur in DeFi. Fällt ein Orakel aus, fällt DeFi aus. Die Konzentration auf wenige Anbieter erzeugt ein Systemrisiko.',
    approach:
      'Mehrere Orakel-Quellen. Preisfindung direkt on-chain (auf Basis von AMMs). Dezentrale Orakel-Netzwerke mit wirtschaftlichen Garantien.',
    limit:
      'Daten von außen setzen immer Vertrauen voraus. Das Orakel-Problem hat keine perfekte Lösung.',
  },
  {
    title: '13. Angriffe auf die soziale Ebene',
    problem:
      'Übernahme der Governance durch Social Engineering. Beeinflussung durch Influencer. Spaltungen der Community (BTC/BCH, ETH/ETC). Koordinierte Angriffe auf Narrative.',
    approach:
      'Die Angriffsfläche der Governance klein halten. Protokollregeln statt sozialem Konsens. Weniger Entscheidungen, die Koordination brauchen, verkleinern die Angriffsfläche.',
    limit:
      'Menschen betreiben die Systeme. Soziale Angriffe sind immer möglich. Ziel ist Widerstandsfähigkeit, nicht Unverwundbarkeit.',
  },
  {
    title: '14. Ansteckung über Sicherheiten',
    problem:
      '„Dezentrale“ Protokolle erben die Zentralisierung ihrer Sicherheiten. Überbesicherte Stablecoins sind oft zum Teil durch zentrale Stablecoins gedeckt – friert der Herausgeber diese Sicherheiten ein, kann das ganze System ins Wanken geraten. Wrapped Assets (WBTC, WETH) hängen von Verwahrern ab.',
    approach:
      'Nur native Sicherheiten, keine zentralen Stablecoins. Breit gemischte Sicherheitenkörbe. Transparente Zusammensetzung der Sicherheiten. Risikogewichtete Bewertung.',
    limit:
      'Nutzer wollen Stabilität und Liquidität. Zentrale Sicherheiten sind oft liquider. Der Marktdruck begünstigt Bequemlichkeit gegenüber Reinheit.',
  },
];

export default function ProblemsPageDe() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <Link href="/de" className="text-blue-400 hover:text-blue-300 text-sm">
          &larr; Startseite
        </Link>
      </div>

      <h1 className="text-4xl font-bold mb-4">Bekannte Probleme</h1>
      <p className="text-white/60 mb-8">
        Ehrliche Analyse der Grenzen und Zielkonflikte von Blockchains.
      </p>

      {/* The Trilemma */}
      <Card className="mb-8 border-yellow-500/30 bg-yellow-500/5">
        <CardHeader>
          <h3 className="text-lg font-semibold text-yellow-400">Das Blockchain-Trilemma</h3>
        </CardHeader>
        <CardContent className="space-y-4 text-white/80">
          <div className="flex justify-center">
            <div className="text-center">
              <div className="flex flex-wrap justify-center gap-3 sm:gap-8 mb-4">
                <span className="px-3 py-1 rounded bg-blue-500/20 text-blue-400 font-mono text-sm">Skalierbarkeit</span>
                <span className="px-3 py-1 rounded bg-green-500/20 text-green-400 font-mono text-sm">Sicherheit</span>
                <span className="px-3 py-1 rounded bg-purple-500/20 text-purple-400 font-mono text-sm">Dezentralisierung</span>
              </div>
              <p className="text-white/60 text-sm italic">Zwei von dreien. Alle drei zugleich zu optimieren, ist weiterhin ungelöst.</p>
            </div>
          </div>
          <p className="text-sm">
            Jede Blockchain wägt zwischen diesen drei Eigenschaften ab. Hoher Durchsatz verlangt oft weniger Validatoren.
            Starke Dezentralisierung bremst in der Regel die Geschwindigkeit der Transaktionen. Sicherheitsgarantien kosten Rechenleistung.
          </p>
        </CardContent>
      </Card>

      {/* Introduction */}
      <Card className="mb-8">
        <CardHeader>
          <h3 className="text-lg font-semibold">Kein System ist perfekt</h3>
        </CardHeader>
        <CardContent className="space-y-3 text-white/80">
          <p>
            Dezentralisierung ist ein Ideal, das sich wahrscheinlich nie vollständig erreichen lässt. Jedes System hat Zielkonflikte.
            Die Frage lautet nicht „Ist es perfekt?“, sondern „Sind die Probleme bekannt und werden sie ehrlich benannt?“
          </p>
          <p className="text-white/60 italic">
            Diese Seite dokumentiert bekannte Probleme von Blockchain-Systemen und bespricht mögliche Lösungen.
          </p>
        </CardContent>
      </Card>

      {PROBLEMS.map((p) => (
        <section key={p.title} className="mb-10">
          <h2 className="text-2xl font-bold mb-4">{p.title}</h2>
          <div className="space-y-4 text-white/80">
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
              <h4 className="font-semibold text-red-400 mb-2">Problem</h4>
              <p className="text-sm">{p.problem}</p>
            </div>
            <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
              <h4 className="font-semibold text-green-400 mb-2">{p.approachTitle ?? 'Möglicher Ansatz'}</h4>
              {typeof p.approach === 'string' ? (
                <p className="text-sm">{p.approach}</p>
              ) : (
                <ul className="list-disc list-inside space-y-1 text-sm mt-2">
                  {p.approach.map((a) => (
                    <li key={a.lead}><strong>{a.lead}</strong> {a.text}</li>
                  ))}
                </ul>
              )}
            </div>
            <p className="text-white/60 italic text-sm">
              <strong>Ehrliche Grenze:</strong> {p.limit}
            </p>
          </div>
        </section>
      ))}

      {/* Conclusion */}
      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold">Fazit</h3>
        </CardHeader>
        <CardContent className="text-white/80">
          <p>
            Perfekte Dezentralisierung gibt es nicht. Jede Lösung schafft neue Zielkonflikte.
            Den Unterschied zwischen guten und schlechten Systemen macht nicht Perfektion, sondern Ehrlichkeit über die eigenen Grenzen.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
