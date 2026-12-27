import type { Metadata } from 'next';
import { KeysView } from '@/components/pages/KeysView';
import { alternates } from '@/lib/i18n/meta';

export const metadata: Metadata = {
  title: 'Who has the keys? – NotSoDeFi.com',
  description: 'For every rated network: who can halt it, change its rules or speak for it, and what it costs to check or take part.',
  alternates: alternates('/keys', 'en'),
};

export default function KeysPage() {
  return <KeysView lang="en" />;
}
