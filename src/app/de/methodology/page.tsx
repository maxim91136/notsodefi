import { Model10 } from '@/components/scores/Model10';
import { Recalculate } from '@/components/scores/Recalculate';
// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
import { ModelV3 } from '@/components/scores';
import Link from 'next/link';
import { Cite } from '@/components/missing';
import { Card, CardContent, CardHeader } from '@/components/ui';
import { getAllCriteria } from '@/lib/framework';
import { localizeCriterion } from '@/lib/i18n/de-framework';
import { deMeta } from '@/lib/i18n/meta';
import { Collapse } from '@/components/ui';

export const metadata = deMeta('Methodik', 'Warum Dezentralisierung auf diese Weise bewertet wird.', '/methodology');

export default function MethodologyPageDe() {
  const criteria = getAllCriteria().map((c) => localizeCriterion(c, 'de'));
  const chainCriteria = criteria.filter((c) => c.category === 'chain');
  const controlCriteria = criteria.filter((c) => c.category === 'control');
  const fairnessCriteria = criteria.filter((c) => c.category === 'fairness');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      <h1 className="text-4xl font-bold mb-4">Methodik</h1>
      <p className="text-white/60 mb-8">
        Die Überlegungen hinter dem <strong className="text-white/85">Dreier-DeFi-Score</strong>, dem Bewertungsmodell von NotSoDeFi.com, entwickelt von Steve Dreier (Dreier Labs).
      </p>
      <p className="mb-8 border-l-[3px] border-[#e8b85a] pl-4 text-xl leading-snug text-[#ffe2a0]">
        Jede Messung wertet. NotSoDeFi legt die Wertung offen.
      </p>

      {/* Summary */}
      <Card className="mb-8">
        <CardHeader>
          <h2 className="font-semibold">Kurzfassung</h2>
        </CardHeader>
        <CardContent className="space-y-2 text-white/80">
          <p><strong>Formel:</strong> Dreier-DeFi-Score = 0,4 × Chain + 0,4 × Control + 0,2 × Fairness</p>
          <p><strong>Kill-Switch-Deckel:</strong> B5 = 0 begrenzt den Dreier-DeFi-Score auf 1,0</p>
          <p><strong>Ergebnis seit Modell 1.0:</strong> eine Spanne je Netz statt Kommazahl und Platz, siehe unten</p>
        </CardContent>
      </Card>

      <div className="mb-12">
        <Cite lang="de" />
      </div>

      {/* Why 40/40/20 */}
      <Model10 lang="de" />

      <Recalculate lang="de" />

      <Collapse title={"Warum 40/40/20?"}>
        <div className="space-y-4 text-white/80">
          <p>
            <strong>Chain Score (40 %)</strong> misst die technische Dezentralisierung: Übersteht das Netz
            Angriffe? Das ist die Grundlage. Ohne ein widerstandsfähiges Netz zählt alles andere nicht.
          </p>
          <p>
            <strong>Control Score (40 %)</strong> misst die Dezentralisierung der Kontrolle: Wer steuert das
            Protokoll tatsächlich? Ein technisch dezentrales Netz bedeutet wenig, wenn eine einzelne Stelle
            die Regeln ändern, die Chain anhalten oder über Upgrades Gelder abziehen kann.
          </p>
          <p>
            <strong>Fairness Score (20 %)</strong> misst die Fairness von Start und Verteilung. Das wiegt für die
            laufende Dezentralisierung weniger, zeigt aber die Werte des Projekts und die langfristigen Anreize.
            Ein Premine von 70 % für Risikokapital schafft andere Verhältnisse als ein fairer Start.
          </p>
          <p className="text-white/60 italic">
            Chain und Control zählen gleich viel, weil beide notwendige Bedingungen für Dezentralisierung sind.
            Fairness zählt weniger, weil sie eine einmalige Tatsache der Vergangenheit ist, die die laufende
            Dezentralisierung beeinflusst, aber nicht bestimmt.
          </p>
        </div>
      </Collapse>

      {/* Kill Switch Cap */}
      <Collapse title={"Warum der Deckel bei 1,0 f\u00fcr Kill-Switches?"}>
        <div className="space-y-4 text-white/80">
          <p>
            Hat ein Projekt einen Kill-Switch in der Architektur (B5 = 0), ist es
            <strong> grundsätzlich nicht dezentral</strong>, egal wie gut es bei den anderen Kriterien abschneidet.
          </p>
          <div>
            <p className="font-semibold">B5 = 0 gilt für:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Pausenfunktionen in Smart Contracts (Admin-Schlüssel)</li>
              <li>Dokumentierte Notstopps (ausdrücklicher „Safe Mode“)</li>
              <li>Governance mit Recht zum Anhalten (eine Stiftung oder ein Rat kann die Chain nach Konzept stoppen)</li>
              <li>Zentrale Sequencer (L2s, bei denen eine Stelle bestimmt, welche Transaktionen aufgenommen werden)</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">B5 = 0 gilt nicht für:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Abstürze durch Fehler (ungewollte Ausfälle)</li>
              <li>Abgestimmte Neustarts nach Abstürzen</li>
              <li>Geringe Vielfalt bei den Validatoren (wird getrennt in A1 und A2 bewertet)</li>
            </ul>
          </div>
          <p className="text-white/60 italic">
            Ein Absturz durch einen Fehler ist technische Unreife. Ein Kill-Switch ist zentralisierte Architektur.
            Andere Probleme, andere Einordnung.
          </p>
        </div>
      </Collapse>

      {/* Why These 14 Criteria */}
      <Collapse title={"Warum diese 14 Kriterien?"}>
        <div className="space-y-6 text-white/80">
          <p>
            Die Kriterien wurden ausgewählt, weil sie <strong>messbar</strong>, <strong>aussagekräftig</strong>{' '}
            und <strong>schwer zu manipulieren</strong> sind. Jedes Kriterium erfasst einen eigenen Aspekt von
            Dezentralisierung, der sich nicht leicht vortäuschen lässt.
          </p>

          <div>
            <h3 className="text-lg font-semibold text-blue-400 mb-2">Chain Score (A1–A5)</h3>
            <ul className="list-disc space-y-1 pl-6">
              {chainCriteria.map((c) => (
                <li key={c.id}>
                  <strong>{c.id}:</strong> {c.name} – {c.description}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-purple-400 mb-2">Control Score (B1–B6)</h3>
            <ul className="list-disc space-y-1 pl-6">
              {controlCriteria.map((c) => (
                <li key={c.id}>
                  <strong>{c.id}:</strong> {c.name} – {c.description}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-yellow-400 mb-2">Fairness Score (C1–C3)</h3>
            <ul className="list-disc space-y-1 pl-6">
              {fairnessCriteria.map((c) => (
                <li key={c.id}>
                  <strong>{c.id}:</strong> {c.name} – {c.description}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Collapse>

      {/* Scoring Rubric */}
      <Collapse title={"Bewertungsraster"}>
        <div className="space-y-6 text-white/80">
          <p>
            Jedes Kriterium wird von 0 bis 10 bewertet. Innerhalb einer Kategorie zählen alle Kriterien
            <strong> gleich viel</strong>. Das bedeuten die Werte:
          </p>

          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Tabelle, seitlich scrollbar">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left py-2 pr-4">Wert</th>
                  <th className="text-left py-2">Bedeutung</th>
                </tr>
              </thead>
              <tbody className="text-white/70">
                <tr className="border-b border-white/10">
                  <td className="py-2 pr-4 font-mono text-red-400">0</td>
                  <td>Vollständig zentralisiert / einzelner Ausfallpunkt</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-2 pr-4 font-mono text-orange-400">1–3</td>
                  <td>Stark zentralisiert / wenige Beteiligte dominieren</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-2 pr-4 font-mono text-yellow-400">4–6</td>
                  <td>Mäßig dezentral / gewisse Konzentration</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-2 pr-4 font-mono text-green-400">7–9</td>
                  <td>Stark dezentral / gut verteilt</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 font-mono text-emerald-400">10</td>
                  <td>Maximale Dezentralisierung / keine einzelne Kontrollstelle</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 space-y-4">
            <h3 className="text-lg font-semibold">Gewichte der Kategorien</h3>
            <ul className="list-disc space-y-1 pl-6">
              <li><strong>Chain Score:</strong> A1–A5 gleich gewichtet (je 20 % des Chain Score)</li>
              <li><strong>Control Score:</strong> B1–B6 gleich gewichtet (je rund 16,7 % des Control Score)</li>
              <li><strong>Fairness Score:</strong> C1–C3 gleich gewichtet (je rund 33,3 % des Fairness Score)</li>
            </ul>
            <p>
              A1 und A2 lesen dieselben Anteile der Mining-Pools (bei Proof of Stake der Staking-Anbieter), stellen aber zwei
              verschiedene Fragen: Wie viele braucht es für mehr als die Hälfte? Wie viel haben die fünf größten zusammen? Beide zählen.
            </p>
            <p className="text-white/60 italic">
              Kriterien, die nicht zutreffen oder unbekannt sind, fließen nicht in den Durchschnitt ein. Unbekanntes bringt keine Punkte und kostet keine.
            </p>
          </div>

          <div className="mt-6 p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
            <h4 className="font-semibold text-blue-400 mb-2">Rechenbeispiel</h4>
            <p className="text-sm">
              Projekt mit Chain = 7,5, Control = 6,0, Fairness = 8,0:<br />
              <code className="text-white/90">Dreier-DeFi-Score = 0,4 × 7,5 + 0,4 × 6,0 + 0,2 × 8,0 = 3,0 + 2,4 + 1,6 = 7,0</code>
            </p>
          </div>
        </div>
      </Collapse>

      {/* Why Bitcoin is ahead */}
      <Collapse title={"Warum Bitcoin klar vorn liegt"}>
        <div className="space-y-4 text-white/80">
          <p>
            Bitcoin liegt derzeit als einziges Netz klar vor allen anderen. Das ist ein Ergebnis der Kriterien,
            keine vorab getroffene Entscheidung. Diese Eigenschaften tragen dazu bei:
          </p>
          <ul className="list-disc space-y-1 pl-6">
            <li>Kein Premine, keine Zuteilung an Risikokapital, keine Stiftungskasse (C1, C2)</li>
            <li>Keine Stelle kann das Netz allein anhalten; die Eingriffe von 2010 und 2013 zählen in B5</li>
            <li>Wenige Änderungen am Protokoll seit dem Start (B6)</li>
            <li>Das Projekt lief nach dem Ausscheiden des Gründers weiter</li>
          </ul>
          <p className="text-white/60 italic">
            Das kann sich ändern, wenn sich Netze weiterentwickeln oder die Kriterien des Modells verfeinert werden.
          </p>
        </div>
      </Collapse>

      {/* What Is Not Measured */}
      <Collapse title={"Was nicht gemessen wird"}>
        <div className="space-y-4 text-white/80">
          <p>
            Dezentralisierung ist nicht dasselbe wie Qualität. Bewusst nicht gemessen werden:
          </p>
          <ul className="list-disc space-y-1 pl-6">
            <li><strong>Kurs / Marktkapitalisierung</strong> – keine Kennzahl für Dezentralisierung</li>
            <li><strong>TVL</strong> – misst Nutzung, nicht Dezentralisierung</li>
            <li><strong>TPS / Leistung</strong> – wird oft gegen Zentralisierung getauscht</li>
            <li><strong>Bedienbarkeit</strong> – unabhängig von Dezentralisierung</li>
            <li><strong>Ruf des Teams</strong> – subjektiv und manipulierbar</li>
          </ul>
          <p className="text-white/60 italic">
            Das Modell konzentriert sich ausschließlich auf Kennzahlen der Dezentralisierung.
            Für andere Zwecke können andere Faktoren wichtig sein.
          </p>
        </div>
      </Collapse>

      {/* Data Sources & Objectivity */}
      {/* Modellversionen */}
      <Collapse title={"Modellversionen"}>
        <div className="space-y-4 text-white/80">
          <p>
            <strong>Version 1.2, Regeln vom 27. Dezember 2026.</strong> „Unbekannt“ und „trifft nicht zu“ sind getrennt; B1, B2 und B3
            werden gezählt statt geschätzt; A1 und A2 nutzen immer dieselbe Lesart; bei C1 und C2 zählt nur, was nachweislich getan
            wurde. Alle acht Netze wurden neu bewertet. Einzelheiten oben.
          </p>
          <p>
            <strong>Version 1.1, Regeln vom 27. Dezember 2026.</strong> Zwei strittige Zählweisen gehen in die Spanne ein
            (unbekannte Anbieter; bei Proof of Stake die Schwelle von einem Drittel), und B6 zählt Regeländerungen per
            Abstimmung wie Hard Forks. Keine Kriteriennote hat sich
            geändert, ein Eingangswert schon (Ethereum A3, Besu zählt).
          </p>
          <p>
            <strong>Version 1.0, eingefroren am 26. Dezember 2026.</strong> Eine Spanne je Netz statt einer Zahl; B5 und B6
            werden aus datierten Ereignissen gerechnet.
          </p>
          <ModelV3 lang="de" />
          <p>
            <strong>Version 0.2, 10. Dezember 2026.</strong> Zwei Kriterien kommen jetzt aus den täglichen Messungen statt aus einem
            von Hand gepflegten Wert: A1 (Nakamoto-Koeffizient der Mining-Pools) und A2 (Anteil der fünf größten Pools). Beide werden
            aus den Blockzahlen je Pool der letzten sieben Tage berechnet (mempool.space; bis 11. Dezember 2026 Blockchain.info, das zu viele Blöcke keinem Pool zuordnete). A1 ist die kleinste Zahl von Pools, die
            zusammen mehr als 50 % aller Blöcke haben. Blöcke ohne bekannten Pool zählen in der Gesamtzahl mit.
          </p>
          <p>
            <strong>Warum.</strong> Pool-Anteile ändern sich von Woche zu Woche. Ein von Hand eingetragener Wert ist nach wenigen
            Wochen veraltet, und die Seite zeigt dann eine alte Wertung neben frischen Netzwerkzahlen. Gemessene Werte halten beides
            im Gleichschritt.
          </p>
          <p>
            <strong>Geltungsbereich.</strong> Vorerst gilt das nur für Bitcoin, weil die Tagesdaten nur dort die vollständige
            Pool-Aufteilung enthalten. Alle anderen Kriterien und alle anderen Projekte bleiben von Hand bewertet. Ein Messtag zählt nur, wenn höchstens 10 % der Blöcke keinem bekannten Pool zugeordnet sind (sonst fallen die Anteile zu
            niedrig aus), und ein gemessener Wert gilt höchstens 14 Tage; bricht die tägliche Messung ab, gilt wieder der von Hand gepflegte Wert. Die Zuordnung von Wert zu
            Note (das Raster oben) ist unverändert.
          </p>
          <p>
            <strong>Version 0.1.</strong> Alle 14 Kriterien von Hand anhand öffentlicher Quellen bewertet.
          </p>
        </div>
      </Collapse>

      <Collapse title={"Datenquellen und Objektivit\u00e4t"}>
        <div className="space-y-4 text-white/80">
          <p>
            Gemessen wird nur, was sich messen lässt. Wo ein Urteil nötig ist, wird es offen dokumentiert.
            Jedes Kriterium gehört zu einer von drei Gruppen:
          </p>

          <div className="space-y-6 mt-6">
            {/* Chain Score */}
            <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <h3 className="text-lg font-semibold text-blue-400 mb-3">Chain Score (A1–A5)</h3>
              <p className="text-sm text-white/60 mb-3">
                Zählungen und Anteile aus veröffentlichten Messungen, jeweils mit Datum und Quelle. Wo es tägliche Daten gibt, erneuert sich der Wert jeden Tag.
              </p>
              <ul className="list-disc pl-6 space-y-1 text-sm">
                <li><strong>A1</strong> – Nakamoto-Koeffizient</li>
                <li><strong>A2</strong> – Konzentration bei Validatoren/Minern</li>
                <li><strong>A3</strong> – Unabhängigkeit der Clients</li>
                <li><strong>A4</strong> – Standorte und Hosting der Nodes</li>
                <li><strong>A5</strong> – Verteilung der Full Nodes</li>
              </ul>
            </div>

            {/* Control Score - Expert Assessment */}
            <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
              <h3 className="text-lg font-semibold text-yellow-400 mb-3">Control Score (B1–B6) – Einschätzung und Belege</h3>
              <p className="text-sm text-white/60 mb-3">
                B1 bis B4 brauchen menschliches Urteil. Jede Einschätzung ist mit Quellen und Begründung dokumentiert.
                B5 und B6 sind belegt: Sie werden aus datierten Ereignissen mit Quellen berechnet.
              </p>
              <ul className="list-disc pl-6 space-y-1 text-sm">
                <li><strong>B1</strong> – Zugriff durch Unternehmen oder Stiftung – Wer bezahlt, wer führt den Fahrplan, wer hält die Kasse?</li>
                <li><strong>B2</strong> – Eigentum am Repository – Wie viele Personen haben in zwölf Monaten Code ins Hauptprogramm übernommen?</li>
                <li><strong>B3</strong> – Kontrolle über Marke und Frontend – eingetragene Marke, Betreiber der Hauptseite</li>
                <li><strong>B4</strong> – Treasury- und Upgrade-Schlüssel – Zusammensetzung der Multisig, Unabhängigkeit der Unterzeichner</li>
                <li><strong>B5</strong> – Eingriffe in Guthaben und Kette – Wurde bewusst eingegriffen, und kann eine Stelle allein anhalten?</li>
                <li><strong>B6</strong> – Erzwungene Umstiege – Eingriffe seit dem Start und geplante Regeländerungen (Hard Fork oder Abstimmung) je fünf Jahre</li>
              </ul>
            </div>

            {/* Fairness Score */}
            <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
              <h3 className="text-lg font-semibold text-purple-400 mb-3">Fairness Score (C1–C3) – gemischt</h3>
              <p className="text-sm text-white/60 mb-3">
                Historische und aktuelle Verteilungsdaten. Überprüfbar anhand von Tokenomics-Quellen.
              </p>
              <ul className="list-disc pl-6 space-y-1 text-sm">
                <li><strong>C1</strong> – Premine in % – historisch, überprüfbar</li>
                <li><strong>C2</strong> – Token-Konzentration – was nachweislich an Insider ging</li>
                <li><strong>C3</strong> – Kontrolle über die Governance – Verteilung der Stimmrechte</li>
              </ul>
            </div>

            {/* Not counted */}
            <div className="p-4 rounded-lg bg-white/5 border border-white/10">
              <h3 className="text-lg font-semibold text-white/80 mb-3">Was nicht mitzählt</h3>
              <p className="text-sm text-white/60">
                „Trifft nicht zu“ heißt: Eine Quelle zeigt, dass es den Hebel nicht gibt, zum Beispiel keine Schlüssel mit
                Macht über das Protokoll. „Unbekannt“ heißt: Es wurde keine verlässliche Quelle gefunden. Beides zählt nicht mit.
                Welcher Fall vorliegt und wie viele der zutreffenden Kriterien bekannt sind, steht auf der Projektseite. Vollständig
                genug ist ein Ergebnis, wenn in jeder Kategorie mindestens die Hälfte der zutreffenden Kriterien einen Wert hat.
              </p>
            </div>
          </div>

          <p className="mt-6">
            Bei Einschätzungen gehören zu jedem Wert:
          </p>
          <ul className="list-disc space-y-1 pl-6">
            <li>Quellenlinks mit Datum</li>
            <li>Die Begründung für die jeweilige Wertung</li>
            <li>Bekannte Grenzen und Vorbehalte</li>
            <li>Die vollständige Dokumentation in den{' '}
              <a
                href="https://github.com/maxim91136/notsodefi/tree/main/src/lib/data/evidence"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 underline"
              >
                Quelldateien der Projekte
              </a>
            </li>
          </ul>

          <p className="text-white/60 italic mt-4">
            Keine Schnittstelle sagt dir, ob eine Stiftung eine Chain anhalten kann oder ob ein Team die Marke kontrolliert.
            Das braucht ein Urteil. Dieses Urteil ist aber dokumentiert, mit Quellen belegt und kann angefochten werden.
          </p>
        </div>
      </Collapse>

      {/* Limitations */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Grenzen</h2>
        <div className="space-y-4 text-white/80">
          <p>
            Das Modell ist eine Annäherung. Dezentralisierung ist ein Spektrum, kein Entweder-oder.
            Einige Vorbehalte:
          </p>
          <ul className="list-disc space-y-1 pl-6">
            <li>B1 bis B3 und C2 sind Urteile eines einzigen Bewerters; ein zweiter hat sie noch nicht geprüft</li>
            <li>A1 unterscheidet die acht Netze kaum: Alle liegen in der untersten Stufe</li>
            <li>B4 und C3 haben bei keinem der acht einen Wert, und A3 hebt nur Ethereum ab</li>
            <li>Die Daten werden regelmäßig aktualisiert – Momentaufnahmen, keine Echtzeit</li>
            <li>Manche Kriterien brauchen eine manuelle Einschätzung (Eigentum an der Marke, Dynamik der Governance)</li>
            <li>Es können neue Angriffswege entstehen, die die Kriterien nicht erfassen</li>
            <li>Der Dreier-DeFi-Score zeigt den heutigen Stand, nicht die Entwicklung oder das Potenzial</li>
          </ul>
          <p className="text-white/60 italic">
            Nutze das als eine Informationsquelle unter vielen, wenn du Projekte bewertest.
            Keine Anlageberatung.
          </p>
        </div>
      </section>
    </div>
  );
}
