import Link from 'next/link';
import { deMeta } from '@/lib/i18n/meta';

export const metadata = deMeta('Haftungsausschluss', 'Haftungsausschluss und Grundsätze zur Richtigstellung für die Analysen von NotSoDeFi.com zur Dezentralisierung.', '/disclaimer');

export default function DisclaimerPageDe() {
  const year = new Date().getFullYear();
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">

      <h1 className="text-3xl font-bold mb-8">Haftungsausschluss</h1>

      <div className="space-y-8 text-gray-300">
        <section>
          <h2 className="text-xl font-bold text-white mb-4">Art dieser Website</h2>
          <p className="mb-4">
            NotSoDeFi.com bietet Bildungsanalysen und Kommentare zu Kennzahlen der Dezentralisierung in Blockchain-Projekten.
            Alle Inhalte geben die Meinungen und Einschätzungen der Beitragenden wieder, auf Grundlage öffentlich
            verfügbarer Daten und der dokumentierten Methodik.
          </p>
          <div className="mb-4">
            <p className="font-semibold text-white mb-2">Diese Website:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>bietet Bildungsanalysen, keine Tatsachenfeststellungen</li>
              <li>drückt Meinungen aus, die auf der Auslegung öffentlicher Daten beruhen</li>
              <li>bietet ein Modell zur Bewertung von Dezentralisierung, keine Anlageempfehlung</li>
              <li>wird von unabhängigen Beitragenden gepflegt, ohne Verbindung zu den bewerteten Projekten</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white mb-2">Diese Website bietet nicht:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Finanz-, Anlage-, Rechts- oder Steuerberatung</li>
              <li>Empfehlungen, eine Kryptowährung oder einen Token zu kaufen, zu verkaufen oder zu halten</li>
              <li>Vorwürfe von Betrug, Rechtswidrigkeit oder Fehlverhalten</li>
              <li>Garantien für Richtigkeit, Vollständigkeit oder Aktualität der Daten</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">Meinung und Kommentar</h2>
          <p className="mb-4">
            Alle Wertungen, Einschätzungen, Einordnungen und Aussagen auf dieser Website sind Meinungen der
            Beitragenden. Formulierungen wie „zentralisiert“, „hohe Konzentration“ oder ähnliche
            Beschreibungen geben analytische Schlussfolgerungen aus beobachtbaren Daten wieder, keine Aussagen über
            absolute Tatsachen.
          </p>
          <p>
            Wenn gesagt wird, ein Projekt zeige Merkmale von Zentralisierung, dann heißt das: Nach der Einschätzung auf Grundlage
            der Methodik und öffentlich verfügbarer Informationen zeigt das Projekt Merkmale, die als zentralisiert
            gedeutet werden. Andere können diese Deutungen mit guten Gründen anders sehen.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">Zum Dreier-DeFi-Score</h2>
          <p className="mb-4">
            Der Dreier-DeFi-Score auf NotSoDeFi gibt die Einschätzung der Methodik zu Faktoren der Dezentralisierung wieder. Er steht
            nicht für:
          </p>
          <ul className="space-y-2 list-disc list-inside mb-4">
            <li>die Gesamtqualität oder das Potenzial eines Projekts</li>
            <li>Anlageempfehlungen</li>
            <li>Vorwürfe von Fehlverhalten</li>
          </ul>
          <p>
            Ein niedriger Dreier-DeFi-Score weist auf Risiken durch Zentralisierung im Sinne der Methodik hin, nicht darauf, dass ein Projekt
            „schlecht“ ist oder scheitern wird. Projekte können zentralisiert sein, weil es so gewollt ist, weil es nötig ist (frühe Phase) oder aus
            Umständen. Der Zusammenhang zählt.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">Rechner und KI-Prompt</h2>
          <p className="mb-4">
            Mit dem Rechner und dem KI-Prompt kann jede und jeder ein Projekt selbst nach der Methodik einschätzen. Das ist
            ein Werkzeug, keine Bewertung von NotSoDeFi.
          </p>
          <ul className="space-y-2 list-disc list-inside mb-4">
            <li>Der Rechner läuft nur in deinem Browser. Eingaben und Ergebnisse werden nicht gespeichert, nicht übertragen und von NotSoDeFi nicht gesehen.</li>
            <li>Ein selbst berechnetes Ergebnis ist deine eigene Einschätzung. NotSoDeFi prüft, übernimmt und veröffentlicht solche Ergebnisse nicht.</li>
            <li>Wer ein Ergebnis veröffentlicht, ist selbst dafür verantwortlich: Tatsachen nur mit Quelle, Wertungen als Einschätzung, keine Vorwürfe.</li>
            <li>KI-Antworten können falsch sein. Prüf jeden Wert und jede Quelle selbst.</li>
            <li>
              Die Methodik steht unter CC BY 4.0. Die Namensnennung ist Pflicht, sie bedeutet aber keine Billigung durch
              den Urheber (Abschnitt 2(a)(6) der Lizenz). Geänderte Kriterien oder Gewichte bitte als geändert kennzeichnen.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">Keine Haftung</h2>
          <p className="mb-4">NotSoDeFi.com, die Beitragenden, Betreiber und verbundene Personen:</p>
          <ul className="space-y-2 list-disc list-inside mb-4">
            <li>übernehmen keine Haftung für Entscheidungen, die auf Grundlage der hier gezeigten Informationen getroffen werden</li>
            <li>geben keine Zusicherung zu Richtigkeit, Verlässlichkeit oder Vollständigkeit der Inhalte</li>
            <li>sind nicht verantwortlich für Verluste, Schäden oder Folgen, die sich aus der Nutzung dieser Seite ergeben</li>
          </ul>
          <p className="mb-4">
            Das gilt, soweit das Gesetz es zulässt. Die Haftung für Vorsatz und grobe Fahrlässigkeit sowie für Schäden an
            Leben, Körper oder Gesundheit bleibt unberührt.
          </p>
          <p>
            Nutzer sollten selbst recherchieren und qualifizierte Fachleute hinzuziehen, bevor sie finanzielle oder
            Anlageentscheidungen treffen.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">Daten und Quellen</h2>
          <p className="mb-4">
            Alle Daten stammen aus öffentlich verfügbaren Informationen, unter anderem:
          </p>
          <ul className="space-y-2 list-disc list-inside mb-4">
            <li>Blockchain-Explorer und On-Chain-Daten</li>
            <li>Offizielle Dokumentation und Ankündigungen der Projekte</li>
            <li>Öffentliche Governance-Foren und Abstimmungsprotokolle</li>
            <li>Pressemitteilungen und Nachrichtenberichte</li>
            <li>Wissenschaftliche und branchenbezogene Studien</li>
          </ul>
          <p>Quellen werden genannt, wo es passt. Zwischen den Aktualisierungen können Daten veralten.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">Methodik</h2>
          <p>
            Der Dreier-DeFi-Score wird nach einer nachvollziehbaren Methodik berechnet, die öffentlich auf der Seite{' '}
            <Link href="/de/methodology" className="text-blue-400 hover:text-blue-300 underline">
              Methodik
            </Link>
            {' '}dokumentiert ist. Er zeigt messbare Faktoren der Dezentralisierung auf Grundlage der Auslegung öffentlicher Daten.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">Satirische Inhalte</h2>
          <p>
            Einzelne Seiten (darunter „Risikoindikatoren“) enthalten satirische Kommentare, die zum kritischen Denken
            anregen sollen. Diese Inhalte sind klar gekennzeichnet und sind nicht als Tatsachenbehauptungen über einzelne Projekte zu verstehen.
          </p>
        </section>

        <section className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-bold text-white mb-4">Korrekturen und Streitfälle</h2>
          <p className="mb-4">Genauigkeit und Fairness sind verbindliche Ziele.</p>

          <h3 className="font-bold text-white mb-2">Fehler melden</h3>
          <p className="mb-4">
            Wenn du eine Angabe für falsch oder irreführend hältst, reiche bitte{' '}
            <a
              href="https://github.com/maxim91136/notsodefi/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 underline"
            >
              eine Korrektur über GitHub
            </a>{' '}
            mit Belegen ein.
          </p>
          <p className="mb-4">Bitte nenne dabei:</p>
          <ul className="space-y-1 list-disc list-inside mb-4">
            <li>den betroffenen Inhalt genau</li>
            <li>Belege für deine Korrektur (Links, Dokumentation, On-Chain-Daten)</li>
            <li>deine Verbindung zum Projekt (falls vorhanden)</li>
          </ul>

          <h3 className="font-bold text-white mb-2">Was korrigiert wird</h3>
          <ul className="space-y-1 list-disc list-inside mb-4">
            <li>Sachfehler (falsche Zahlen, Daten, Zuordnungen)</li>
            <li>Veraltete Angaben, wenn neuere Daten vorliegen</li>
            <li>Falsch zugeordnete Zitate oder Quellen</li>
          </ul>

          <h3 className="font-bold text-white mb-2">Was nicht entfernt wird</h3>
          <ul className="space-y-1 list-disc list-inside">
            <li>Zutreffende Angaben, die Projekte als unvorteilhaft empfinden</li>
            <li>Meinungen und Analysen auf Grundlage einer soliden Methodik und öffentlicher Daten</li>
            <li>Wertungen, die nach der dokumentierten Methodik berechnet wurden</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">Hinweis zum Rechtsraum</h2>
          <p>
            Diese Website wird zu Bildungszwecken betrieben. Wer sie nutzt, tut das auf eigenes Risiko und
            ist selbst dafür verantwortlich, die geltenden Gesetze einzuhalten.
          </p>
        </section>

        <div className="text-center text-gray-500 text-sm pt-8 border-t border-gray-800">
          <p>&copy; {year} NotSoDeFi.com – Bildungsanalyse – Keine Anlageberatung</p>
        </div>
      </div>
    </div>
  );
}
