import { Methodology } from '@/components/methodology/Methodology';
import { deMeta } from '@/lib/i18n/meta';

export const metadata = deMeta('Methodik', 'Jede Regel und alle 14 Kriterien des Dreier-DeFi-Scores, mit Grund und Beispiel.', '/methodology');

export default function MethodologyPageDe() {
  return <Methodology lang="de" />;
}
