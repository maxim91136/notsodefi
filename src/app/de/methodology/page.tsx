import { Methodology } from '@/components/methodology/Methodology';
import { deMeta } from '@/lib/i18n/meta';

export const metadata = deMeta('Methodik', 'Jede Regel und jedes Kriterium des Dreier-DeFi-Scores 2.0, mit Grund und Beispiel.', '/methodology');

export default function MethodologyPageDe() {
  return <Methodology lang="de" />;
}
