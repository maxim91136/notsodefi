import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-500.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-500.css';
import '@fontsource/jetbrains-mono/latin-700.css';
import '@fontsource/space-grotesk/latin-500.css';
import '@fontsource/space-grotesk/latin-700.css';
import '@/app/globals.css';
import { Header } from './Header';
import { Footer } from './Footer';
import { LangProvider } from './LangProvider';
import { BackBar } from './BackBar';
import { projects } from '@/lib/data/projects';
import type { Lang } from '@/lib/i18n';

const SITE = {
  en: {
    description:
      'The Dreier DeFi Score: open decentralization metrics for blockchain networks and protocols from Chain Score, Control Score and Fairness Score.',
    noscript:
      'NotSoDeFi scores how decentralized crypto projects really are. Live data and the calculator load only with JavaScript; without it you see the static pages.',
  },
  de: {
    description:
      'Der Dreier-DeFi-Score: offene Dezentralisierungs-Kennzahlen für Blockchain-Netze und Protokolle aus Chain Score, Control Score und Fairness Score.',
    noscript:
      'NotSoDeFi bewertet, wie dezentral Krypto-Projekte wirklich sind. Live-Daten und der Rechner laden erst mit JavaScript; ohne siehst du nur die festen Seiten.',
  },
} as const;

/** Gemeinsame Hülle beider Sprachen: <html lang>, JSON-LD, Kopf, Fuß. */
export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://notsodefi.com/#site',
        url: lang === 'de' ? 'https://notsodefi.com/de' : 'https://notsodefi.com/',
        name: 'NotSoDeFi.com',
        description: SITE[lang].description,
        inLanguage: lang,
        publisher: { '@id': 'https://dreierlabs.com/#steve' },
      },
      {
        '@type': 'Person',
        '@id': 'https://dreierlabs.com/#steve',
        name: 'Steve Dreier',
        url: 'https://dreierlabs.com/',
      },
    ],
  };
  return (
    <html lang={lang} className="dark">
      <body className="antialiased min-h-screen flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <noscript>
          <p className="p-4 text-center text-sm text-white/80 bg-white/10">{SITE[lang].noscript}</p>
        </noscript>
        <LangProvider lang={lang}>
          <Header lang={lang} />
          <BackBar lang={lang} names={Object.fromEntries(projects.map((p) => [p.id, p.name]))} />
          <main className="flex-1">{children}</main>
          <Footer lang={lang} />
        </LangProvider>
        <script src="/frisch.js" defer />
      </body>
    </html>
  );
}
