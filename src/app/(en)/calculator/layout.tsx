import type { Metadata } from 'next';
import { alternates } from '@/lib/i18n/meta';

export const metadata: Metadata = {
  title: 'Calculator – NotSoDeFi.com',
  description: 'Calculate the Dreier DeFi Score yourself: enter the 14 criteria and get Chain, Control and Fairness Score.',
  alternates: alternates('/calculator', 'en'),
};

export default function CalculatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
