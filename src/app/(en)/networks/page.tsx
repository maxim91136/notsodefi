import type { Metadata } from 'next';
import { alternates } from '@/lib/i18n/meta';
import { loadHero } from '@/networks/heroData';
import Home from '@/networks/Home';
import { networksJsonLd } from '@/networks/jsonld';

const TITLE = 'How centralized are Bitcoin, Tor, Lightning and Nostr? – NotSoDeFi.com';
const DESCRIPTION = 'Daily, open data on how few hosting providers and countries run Bitcoin nodes, Tor relays, Lightning and Nostr: Nakamoto coefficient, HHI, an outage simulator, monthly reports and a 3D map.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { ...alternates('/networks', 'en'), types: { 'application/atom+xml': 'https://notsodefi.com/networks/feed.xml' } },
  openGraph: { type: 'website', url: 'https://notsodefi.com/networks', siteName: 'NotSoDeFi.com', title: TITLE, description: DESCRIPTION, locale: 'en_US', images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'NotSoDeFi.com' }] },
};

export default function NetworksPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(networksJsonLd('en')) }} />
      <Home initialLang="en" hero={loadHero()} />
    </>
  );
}
