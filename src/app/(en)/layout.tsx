import type { Metadata, Viewport } from 'next';
import { alternates } from '@/lib/i18n/meta';
import { RootShell } from '@/components/layout/RootShell';

export const viewport: Viewport = {
  themeColor: '#0d0a07',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://notsodefi.com'),
  title: 'NotSoDeFi.com – Measuring Real Decentralization',
  description:
    'The Dreier DeFi Score: an open framework for measuring blockchain and protocol decentralization: three figures side by side, Today, Launch and Rule fidelity.',
  keywords: ['decentralization', 'blockchain', 'crypto', 'DeFi', 'analysis'],
  openGraph: {
    title: 'NotSoDeFi.com – Measuring Real Decentralization',
    description:
      'The Dreier DeFi Score: an open framework for measuring blockchain and protocol decentralization.',
    url: 'https://notsodefi.com',
    siteName: 'NotSoDeFi.com',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'NotSoDeFi.com' }],
  },
  alternates: alternates('/', 'en'),
  robots: {
    index: true,
    follow: true,
  },
  appleWebApp: { title: "NotSoDeFi" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RootShell lang="en">{children}</RootShell>;
}
