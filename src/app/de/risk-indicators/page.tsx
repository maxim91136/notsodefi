import Link from 'next/link';
import { deMeta } from '@/lib/i18n/meta';

export const metadata = deMeta('Risikoindikatoren', 'Gängige Marketingbegriffe und beobachtbare Muster in Blockchain-Projekten.', '/risk-indicators');

const marketingPatterns = [
  { marketing: 'Von der Community getragen', pattern: 'Stiftung oder Kernteam trifft die wichtigen Entscheidungen' },
  { marketing: 'Governance-Token', pattern: 'Stimmen im Token-Voting liegen bei wenigen großen Haltern' },
  { marketing: 'Dezentrales Netzwerk', pattern: 'Mehrere Nodes werden von verbundenen Stellen betrieben' },
  { marketing: 'Trustless (ohne Vertrauen)', pattern: 'Vertrauen wird von einer Stelle auf eine andere verlagert' },
  { marketing: 'Permissionless (ohne Erlaubnis)', pattern: 'Für die Validatoren braucht es eine Freigabe oder eine Mindesteinlage' },
  { marketing: 'Open Source', pattern: 'Code ist öffentlich, Governance ist es nicht' },
  { marketing: 'Schrittweise Dezentralisierung', pattern: 'Zeitplan nicht genannt oder mehrfach verschoben' },
  { marketing: 'Fairer Start', pattern: 'Frühe Teilnehmer hatten einen Informationsvorsprung' },
  { marketing: 'Kein Premine', pattern: 'Das Team hatte beim Start einen Vorsprung beim Mining' },
  { marketing: 'Dezentrale Governance', pattern: 'Wenige Adressen kontrollieren die Mehrheit der Stimmen' },
  { marketing: 'Praxiserprobt', pattern: 'Bisher keine öffentlich bekannten Exploits' },
  { marketing: 'Unveränderlich', pattern: 'Über Governance oder Admin-Schlüssel änderbar' },
  { marketing: 'Zensurresistent', pattern: 'Sequencer oder Validator-Set kann die Reihenfolge der Transaktionen bestimmen' },
  { marketing: 'Dezentraler Stablecoin', pattern: 'Zu den Sicherheiten gehören zentrale Vermögenswerte' },
  { marketing: 'Von einer DAO gesteuert', pattern: 'Abstimmung nach Token-Gewicht bei konzentrierten Beständen' },
  { marketing: 'Non-custodial (ohne Verwahrung)', pattern: 'Smart Contract lässt sich vom Admin ändern' },
  { marketing: 'Validator-Netzwerk', pattern: 'Das Validator-Set wird von der Stiftung ausgewählt oder freigegeben' },
  { marketing: 'Layer-2-Lösung', pattern: 'Eigene Chain mit Brücke zum Mainnet' },
];

export default function RiskIndicatorsPageDe() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <Link href="/de" className="text-blue-400 hover:text-blue-300 text-sm">
          &larr; Startseite
        </Link>
      </div>

      <h1 className="text-3xl font-bold mb-2">Risikoindikatoren</h1>
      <p className="text-gray-400 mb-8">
        Gängige Marketingbegriffe und beobachtbare Muster. Vergleiche die Versprechen mit den Kennzahlen.
      </p>

      <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 mb-8">
        <p className="text-gray-300 text-sm">
          <strong>Hinweis:</strong> Marketingsprache weicht oft von der technischen Umsetzung ab.
          Diese Muster sind Verallgemeinerungen, einzelne Projekte unterscheiden sich. Prüfe Aussagen immer mit
          On-Chain-Daten auf der{' '}
          <Link href="/de/projects" className="underline hover:text-white">
            Projektseite
          </Link>.
        </p>
      </div>

      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Tabelle, seitlich scrollbar">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="text-left py-4 px-4 text-gray-400 font-medium">
                Marketingbegriff
              </th>
              <th className="text-left py-4 px-4 text-gray-400 font-medium">
                Beobachtbares Muster
              </th>
            </tr>
          </thead>
          <tbody>
            {marketingPatterns.map((item, index) => (
              <tr
                key={index}
                className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors"
              >
                <td className="py-4 px-4">
                  <span className="text-white font-mono">&bdquo;{item.marketing}&ldquo;</span>
                </td>
                <td className="py-4 px-4">
                  <span className="text-gray-300">{item.pattern}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-12 p-6 bg-gray-800/50 rounded-lg">
        <h2 className="text-xl font-bold mb-4">Prüfmethoden</h2>
        <ul className="space-y-3 text-gray-300">
          <li className="flex items-start gap-2">
            <span className="text-gray-400">1.</span>
            <span><strong>Nakamoto-Koeffizient prüfen:</strong> Wie viele Beteiligte könnten das Netz anhalten?</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gray-400">2.</span>
            <span><strong>Token-Verteilung:</strong> Wer hält wie viel? Wer hatte vor dem Start Zugang?</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gray-400">3.</span>
            <span><strong>Upgrade-Mechanismus:</strong> Kann jemand die Regeln ändern? Wer?</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gray-400">4.</span>
            <span><strong>Möglichkeit zum Anhalten:</strong> Lässt sich das Netz stoppen? Von wem?</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gray-400">5.</span>
            <span><strong>Quellen und Dokumentation:</strong> Marketing mit der technischen Dokumentation vergleichen</span>
          </li>
        </ul>
      </div>

      <div className="mt-8 text-center text-gray-500 text-sm">
        <p>
          Du kennst weitere Muster?{' '}
          <a
            href="https://github.com/maxim91136/notsodefi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 underline"
          >
            Schick einen Pull Request
          </a>
        </p>
      </div>
    </div>
  );
}
