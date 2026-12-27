import { ObjectionsView } from '@/components/pages/ObjectionsView';
import { deMeta } from '@/lib/i18n/meta';

export const metadata = deMeta('Einwände und Antworten', 'Warum Dezentralisierung eine Skala braucht: die stärksten Einwände gegen das Modell und die Antworten.', '/objections');

export default function ObjectionsPageDe() {
  return <ObjectionsView lang="de" />;
}
