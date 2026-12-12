import { netMeta } from '@/networks/meta';
import Guide from '@/networks/Guide';

export const metadata = netMeta('de', '/networks/guide', 'Zwei-Minuten-Einführung: Bündelung von Netzen', 'Was der Bereich Netze misst, in einfachen Worten: Knoten und Relays, Hoster, Nakamoto-Koeffizient und HHI.');

export default function GuidePage() {
  return <Guide lang="de" />;
}
