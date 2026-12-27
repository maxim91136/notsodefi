import { ObjectionsView } from '@/components/pages/ObjectionsView';
import { alternates } from '@/lib/i18n/meta';

export const metadata = {
  title: 'Objections and answers – NotSoDeFi.com',
  description: 'Why decentralization needs a scale: the strongest objections to the model and the answers.',
  alternates: alternates('/objections', 'en'),
};

export default function ObjectionsPage() {
  return <ObjectionsView lang="en" />;
}
