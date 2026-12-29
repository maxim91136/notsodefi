import { Methodology } from '@/components/methodology/Methodology';
import { alternates } from '@/lib/i18n/meta';

export const metadata = {
  title: 'Methodology – NotSoDeFi.com',
  description: 'Every rule and criterion of the Dreier DeFi Score 2.0, with reasons and examples.',
  alternates: alternates('/methodology', 'en'),
};

export default function MethodologyPage() {
  return <Methodology lang="en" />;
}
