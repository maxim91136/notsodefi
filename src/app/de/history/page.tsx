import { HistoryView } from '@/components/pages/HistoryView';
import { deMeta } from '@/lib/i18n/meta';

export const metadata = deMeta('Verlauf', 'Täglicher Verlauf der öffentlichen Netzwerkzahlen hinter den Wertungen: Nodes, Anteile der Mining-Pools, Cloud-Hosting, Hashrate.', '/history');

export default function HistoryPageDe() {
  return <HistoryView lang="de" />;
}
