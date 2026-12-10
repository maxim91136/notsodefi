import type { Metadata } from 'next';
import { alternates } from '@/lib/i18n/meta';

export const metadata: Metadata = {
  title: 'Learn – NotSoDeFi.com',
  description: 'Decentralization in five minutes: what it means, why node counts can mislead, and an interactive Nakamoto coefficient game.',
  alternates: alternates('/learn', 'en'),
};

export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return children;
}
