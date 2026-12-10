import type { Metadata, Viewport } from 'next';
import { alternates } from '@/lib/i18n/meta';
import { RootShell } from '@/components/layout/RootShell';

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
