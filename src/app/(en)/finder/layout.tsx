import type { Metadata } from 'next';
import { alternates } from '@/lib/i18n/meta';

export const metadata: Metadata = {
  title: 'Finder – NotSoDeFi.com',
  description: 'Sort blockchain projects by what you care about: network, control or fair launch. A personal view next to the official Dreier DeFi Score ranges.',
  alternates: alternates('/finder', 'en'),
};

export default function FinderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
