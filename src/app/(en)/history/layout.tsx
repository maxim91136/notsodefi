import type { Metadata } from 'next';
import { alternates } from '@/lib/i18n/meta';

export const metadata: Metadata = {
  title: 'History – NotSoDeFi.com',
  description: 'Daily history of the public network numbers next to the Dreier DeFi Score: nodes, mining pool shares, cloud hosting, hashrate.',
  alternates: alternates('/history', 'en'),
};

export default function HistoryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
