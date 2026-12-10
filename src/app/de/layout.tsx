import type { Metadata, Viewport } from 'next';
import { alternates } from '@/lib/i18n/meta';
import { RootShell } from '@/components/layout/RootShell';

export const viewport: Viewport = {
  themeColor: '#150d19',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://notsodefi.com'),
  title: 'NotSoDeFi.com – Wie dezentral ist ein Krypto-Projekt wirklich?',
  description:
    'Ein offenes Bewertungsmodell für die Dezentralisierung von Blockchains und Protokollen: Chain Score, Control Score, Fairness Score.',
  keywords: ['Dezentralisierung', 'Blockchain', 'Krypto', 'DeFi', 'Analyse'],
  openGraph: {
    title: 'NotSoDeFi.com – Wie dezentral ist ein Krypto-Projekt wirklich?',
    description:
      'Ein offenes Bewertungsmodell für die Dezentralisierung von Blockchains und Protokollen.',
    url: 'https://notsodefi.com/de',
    siteName: 'NotSoDeFi.com',
    locale: 'de_DE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NotSoDeFi.com – Wie dezentral ist ein Krypto-Projekt wirklich?',
    description:
      'Ein offenes Bewertungsmodell für die Dezentralisierung von Blockchains und Protokollen.',
  },
  alternates: alternates('/', 'de'),
  robots: {
    index: true,
    follow: true,
  },
  appleWebApp: { title: 'NotSoDeFi' },
};

export default function RootLayoutDe({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RootShell lang="de">{children}</RootShell>;
}
