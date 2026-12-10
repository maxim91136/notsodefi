import Link from 'next/link';
import { deMeta } from '@/lib/i18n/meta';

export const metadata = deMeta('Datenschutz', 'Datenschutzerklärung für NotSoDeFi.com: ein gemeinsamer Text für alle Projekte von Dreier Labs.', '/privacy');

export default function PrivacyPageDe() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <Link href="/de" className="text-blue-400 hover:text-blue-300 text-sm">
          &larr; Zurück zur Startseite
        </Link>
      </div>

      <h1 className="text-3xl font-bold mb-8">Datenschutzerklärung</h1>

      <div className="space-y-6 text-gray-300">
        <p>
          NotSoDeFi ist ein Projekt von Dreier Labs. Die Datenschutzerklärung für diese Seite und alle Projekte von Dreier Labs
          (auf Deutsch und Englisch) steht an einer einzigen Stelle:
        </p>
        <p>
          <a
            href="https://dreierlabs.com/datenschutz.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 underline"
          >
            dreierlabs.com/datenschutz.html
          </a>
        </p>
        <p>
          Der Verantwortliche ist im{' '}
          <a
            href="https://dreierlabs.com/impressum.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 underline"
          >
            Impressum
          </a>
          {' '}genannt.
        </p>
        <p>
          Speicher im Browser: Der Kasten „Seit deinem letzten Besuch“ auf der Startseite legt einen kleinen Schnappschuss öffentlicher Netzwerkzahlen
          (zum Beispiel die Zahl der Nodes) im lokalen Speicher deines Browsers ab, damit er zeigen kann, was sich geändert hat. Der Schnappschuss bleibt auf
          deinem Gerät, wird nie an einen Server gesendet, und du kannst ihn dort mit der Schaltfläche „Vergessen“ löschen.
        </p>
      </div>
    </div>
  );
}
