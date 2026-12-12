import type { Metadata } from 'next';
import { alternates } from '@/lib/i18n/meta';
import { loadHero } from '@/networks/heroData';
import Home from '@/networks/Home';
import { networksJsonLd } from '@/networks/jsonld';

const TITLE = 'Wie zentral sind Bitcoin, Tor, Lightning und Nostr? – NotSoDeFi.com';
const DESCRIPTION = 'Tägliche, offene Daten dazu, wie wenige Hosting-Anbieter und Länder die Bitcoin-Knoten, Tor-Relays, Lightning- und Nostr-Server betreiben: Nakamoto-Koeffizient, HHI, Ausfall-Simulator, Monatsberichte und eine 3D-Karte.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { ...alternates('/networks', 'de'), types: { 'application/atom+xml': 'https://notsodefi.com/networks/feed.xml' } },
  openGraph: { type: 'website', url: 'https://notsodefi.com/de/networks', siteName: 'NotSoDeFi.com', title: TITLE, description: DESCRIPTION, locale: 'de_DE', images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'NotSoDeFi.com' }] },
};

export default function NetworksPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(networksJsonLd('de')) }} />
      <Home initialLang="de" hero={loadHero()} />
    </>
  );
}
