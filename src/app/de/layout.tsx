import type { Metadata, Viewport } from 'next';
import { alternates } from '@/lib/i18n/meta';
import { RootShell } from '@/components/layout/RootShell';

export const viewport: Viewport = {
  themeColor: '#0d0a07',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://notsodefi.com'),
  title: 'NotSoDeFi.com – Wie dezentral ist ein Krypto-Projekt wirklich?',
  description:
    'Der Dreier-DeFi-Score: ein offenes Modell für die Dezentralisierung von Blockchains und Protokollen: drei Angaben nebeneinander, Heute, Start und Regeltreue.',
  keywords: ['Dezentralisierung', 'Blockchain', 'Krypto', 'DeFi', 'Analyse'],
  openGraph: {
    title: 'NotSoDeFi.com – Wie dezentral ist ein Krypto-Projekt wirklich?',
    description:
      'Der Dreier-DeFi-Score: ein offenes Modell für die Dezentralisierung von Blockchains und Protokollen.',
    url: 'https://notsodefi.com/de',
    siteName: 'NotSoDeFi.com',
    locale: 'de_DE',
    type: 'website',
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'NotSoDeFi.com' }],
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
