import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'History – NotSoDeFi.com',
  description: 'Daily history of the public network numbers behind the scores: nodes, mining pool shares, cloud hosting, hashrate.',
};

export default function HistoryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
