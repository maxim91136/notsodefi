import type { Metadata } from 'next';
import { alternates } from '@/lib/i18n/meta';

export const metadata: Metadata = {
  title: 'Roadmap Tracking – NotSoDeFi.com',
  description: 'Progressive decentralization roadmaps vs current status for crypto projects.',
  alternates: alternates('/roadmap-tracking', 'en'),
};

export default function BrokenPromisesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
