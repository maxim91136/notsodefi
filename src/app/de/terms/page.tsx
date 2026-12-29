import Link from 'next/link';
import { deMeta } from '@/lib/i18n/meta';

export const metadata = deMeta('Nutzungsbedingungen', 'Nutzungsbedingungen der Analyseplattform NotSoDeFi.com zur Dezentralisierung.', '/terms');

export default function TermsPageDe() {
  const year = new Date().getFullYear();
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">

      <h1 className="text-3xl font-bold mb-8">Nutzungsbedingungen</h1>

      <p className="text-sm text-gray-500 mb-6">
        Dies ist eine deutsche Übersetzung. Maßgeblich ist die{' '}
        <Link href="/terms" hrefLang="en" lang="en" className="underline hover:text-white">englische Fassung</Link>.
      </p>

      <div className="space-y-8 text-gray-300">
        <section>
          <h2 className="text-xl font-bold text-white mb-4">1. Annahme der Bedingungen</h2>
          <p>
            Mit dem Aufruf von NotSoDeFi.com („die Website“) stimmst du diesen Nutzungsbedingungen zu. Wenn du nicht
            zustimmst, nutze diese Website nicht.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">2. Art des Angebots</h2>
          <p>
            Die Website bietet Bildungsanalysen und Kommentare zur Dezentralisierung von Blockchains. Alle Inhalte
            sind Meinungen auf Grundlage öffentlich verfügbarer Daten und der dokumentierten Methodik. Die Website bietet
            keine Finanz-, Anlage-, Rechts- oder Steuerberatung.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">3. Keine Gewährleistung</h2>
          <p>
            DIE WEBSITE WIRD „WIE BESEHEN“ BEREITGESTELLT, OHNE JEDE AUSDRÜCKLICHE ODER STILLSCHWEIGENDE GEWÄHRLEISTUNG, INSBESONDERE
            OHNE GEWÄHRLEISTUNG FÜR MARKTGÄNGIGKEIT, EIGNUNG FÜR EINEN BESTIMMTEN ZWECK, RICHTIGKEIT ODER
            FREIHEIT VON RECHTEN DRITTER.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">4. Haftungsbeschränkung</h2>
          <p>
            NOTSODEFI.COM, SEINE BEITRAGENDEN ODER BETREIBER HAFTEN IN KEINEM FALL FÜR DIREKTE, INDIREKTE,
            ZUFÄLLIGE, BESONDERE, FOLGE- ODER STRAFSCHÄDEN, DIE AUS DER NUTZUNG DER WEBSITE ODER DEM VERTRAUEN AUF
            BEREITGESTELLTE INFORMATIONEN ENTSTEHEN. DAS GILT, SOWEIT DAS GESETZ ES ZULÄSST; DIE HAFTUNG FÜR VORSATZ UND GROBE
            FAHRLÄSSIGKEIT SOWIE FÜR SCHÄDEN AN LEBEN, KÖRPER ODER GESUNDHEIT BLEIBT UNBERÜHRT.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">5. Pflichten der Nutzer</h2>
          <p className="mb-4">Du verpflichtest dich:</p>
          <ul className="space-y-2 list-disc pl-6">
            <li>die Website nur für rechtmäßige Zwecke zu nutzen</li>
            <li>Informationen von dieser Website nicht verfälscht wiederzugeben</li>
            <li>selbst zu recherchieren, bevor du finanzielle Entscheidungen triffst</li>
            <li>die Website nicht zu überlasten, etwa durch automatisierte Systeme</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">6. Geistiges Eigentum</h2>
          <p>
            Methodik, Formel, Kriterien und Projektanalysen stehen unter CC BY 4.0 (Namensnennung Pflicht, auch kommerziell
            nutzbar), der Code unter der MIT-Lizenz. Von Dritten übernommene Zahlen sind davon nicht erfasst und bleiben unter den
            Bedingungen ihrer Quelle, zum Beispiel Daten von Coin Metrics (CC BY-NC 4.0, nicht kommerziell). Einzelheiten im Repository. Name und Erscheinungsbild von NotSoDeFi sind
            davon nicht erfasst. Ergebnisse, die du mit eigenen Werten im Rechner oder mit dem KI-Prompt erstellst, sind deine eigenen Aussagen,
            keine Bewertungen von NotSoDeFi.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">7. Links zu Dritten</h2>
          <p>
            Die Website kann auf externe Quellen verweisen. Für Inhalt, Richtigkeit oder Praktiken von Websites
            Dritter besteht keine Verantwortung.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">8. Korrekturen und Streitfälle</h2>
          <p>
            Anträge auf Korrektur stehen auf der Seite{' '}
            <Link href="/de/disclaimer" className="text-blue-400 hover:text-blue-300 underline">
              Haftungsausschluss
            </Link>
            . Für rechtliche Mitteilungen oder Streitfälle{' '}
            <a
              href="https://github.com/maxim91136/notsodefi/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 underline"
            >
              öffne bitte ein Issue auf GitHub
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">9. Änderungen</h2>
          <p>
            Diese Bedingungen können jederzeit geändert werden. Wer die Website weiter nutzt, stimmt den geänderten
            Bedingungen zu.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">10. Salvatorische Klausel</h2>
          <p>
            Ist eine Bestimmung dieser Bedingungen nicht durchsetzbar, bleiben die übrigen Bestimmungen in Kraft.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">11. Anwendbares Recht</h2>
          <p>
            Diese Website wird zu Bildungszwecken betrieben und weltweit bereitgestellt. Nutzer sind selbst dafür
            verantwortlich, dass ihre Nutzung der Website den für sie geltenden Gesetzen entspricht. Soweit zwingendes
            Verbraucherschutzrecht deines Wohnsitzlandes gilt, schränken diese Bedingungen
            diese Rechte nicht ein.
          </p>
        </section>

        <div className="text-center text-gray-500 text-sm pt-8 border-t border-gray-800">
          <p>&copy; {year} NotSoDeFi.com – Bildungsanalyse – Keine Anlageberatung</p>
        </div>
      </div>
    </div>
  );
}
