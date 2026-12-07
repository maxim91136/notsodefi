import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Learn – NotSoDeFi.com',
  description: 'Decentralization in five minutes: what it means, why node counts can mislead, and an interactive Nakamoto coefficient game.',
};

export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return children;
}
