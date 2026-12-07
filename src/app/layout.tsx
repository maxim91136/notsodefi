import type { Metadata, Viewport } from 'next';
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-500.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import '@fontsource/ibm-plex-mono/latin-600.css';
import { Header } from '@/components/layout';
import { Footer } from '@/components/layout';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#150d19',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://notsodefi.com'),
  title: 'NotSoDeFi.com – Measuring Real Decentralization',
  description:
    'A framework for objectively measuring blockchain and protocol decentralization. Chain Score, Control Score, Fairness Score.',
  keywords: ['decentralization', 'blockchain', 'crypto', 'DeFi', 'analysis'],
  openGraph: {
    title: 'NotSoDeFi.com – Measuring Real Decentralization',
    description:
      'A framework for objectively measuring blockchain and protocol decentralization.',
    url: 'https://notsodefi.com',
    siteName: 'NotSoDeFi.com',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NotSoDeFi.com – Measuring Real Decentralization',
    description:
      'A framework for objectively measuring blockchain and protocol decentralization.',
  },
  alternates: {
    types: { 'application/atom+xml': 'https://notsodefi.com/feed.xml' },
  },
  robots: {
    index: true,
    follow: true,
  },
  appleWebApp: { title: "NotSoDeFi" },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://notsodefi.com/#site',
      url: 'https://notsodefi.com/',
      name: 'NotSoDeFi.com',
      description:
        'Open decentralization metrics for blockchain networks and protocols: Chain Score, Control Score, Fairness Score.',
      inLanguage: 'en',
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className="antialiased min-h-screen flex flex-col"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <noscript>
          <p className="p-4 text-center text-sm text-white/80 bg-white/10">
            NotSoDeFi scores how decentralized crypto projects really are. Live data and the calculator load only with JavaScript;
            without it you see the static pages.{' '}
            <span lang="de">Ohne JavaScript sind nur die festen Seiten sichtbar; Live-Daten und Rechner laden erst mit JavaScript.</span>
          </p>
        </noscript>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <script src="/frisch.js" defer />
      </body>
    </html>
  );
}
