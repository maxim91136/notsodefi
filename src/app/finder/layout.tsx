import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Finder – NotSoDeFi.com',
  description: 'Rank blockchain projects by what you care about: network, control or fair launch. A personal view next to the official decentralization score.',
};

export default function FinderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
