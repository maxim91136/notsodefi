import { Versions } from '@/components/methodology/Versions';
import { alternates } from '@/lib/i18n/meta';

export const metadata = {
  title: 'Versions of the model – NotSoDeFi.com',
  description: 'What changed in the Dreier DeFi Score, when and why. Earlier versions stay readable in full.',
  alternates: alternates('/methodology/versions', 'en'),
};

export default function VersionsPage() {
  return <Versions lang="en" />;
}
