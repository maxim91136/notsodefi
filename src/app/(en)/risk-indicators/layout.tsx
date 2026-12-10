import type { Metadata } from 'next';
import { alternates } from '@/lib/i18n/meta';

export const metadata: Metadata = {
  title: 'Risk Indicators – NotSoDeFi.com',
  description: 'Common marketing terms and observable patterns in blockchain projects.',
  alternates: alternates('/risk-indicators', 'en'),
};

export default function RiskIndicatorsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
