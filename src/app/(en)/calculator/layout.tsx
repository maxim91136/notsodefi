import type { Metadata } from 'next';
import { alternates } from '@/lib/i18n/meta';

export const metadata: Metadata = {
  title: 'Calculator – NotSoDeFi.com',
  description: 'Calculate decentralization scores using the NotSoDeFi framework. Input metrics and get Chain, Control, and Fairness scores.',
  alternates: alternates('/calculator', 'en'),
};

export default function CalculatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
