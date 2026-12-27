import { Versions } from '@/components/methodology/Versions';
import { deMeta } from '@/lib/i18n/meta';

export const metadata = deMeta('Versionen des Modells', 'Was sich am Dreier-DeFi-Score wann und warum geändert hat. Frühere Versionen bleiben vollständig nachlesbar.', '/methodology/versions');

export default function VersionsPageDe() {
  return <Versions lang="de" />;
}
