import type { Metadata } from 'next';
import { alternates } from '@/lib/i18n/meta';

export const metadata: Metadata = {
  title: 'Calculator – NotSoDeFi.com',
  description: 'Calculate the Dreier DeFi Score yourself: enter the values and get Today, Launch and Rule fidelity.',
  alternates: alternates('/calculator', 'en'),
};

export default function CalculatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
