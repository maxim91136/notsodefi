import { KeysView } from '@/components/pages/KeysView';
import { deMeta } from '@/lib/i18n/meta';

export const metadata = deMeta('Wer hat die Schlüssel?', 'Für jedes bewertete Netz: Wer kann es anhalten, die Regeln ändern oder für es sprechen, und was kostet es, zu prüfen oder mitzubestimmen.', '/keys');

export default function KeysPageDe() {
  return <KeysView lang="de" />;
}
