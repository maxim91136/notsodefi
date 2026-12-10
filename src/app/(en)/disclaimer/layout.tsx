import type { Metadata } from 'next';
import { alternates } from '@/lib/i18n/meta';

export const metadata: Metadata = {
  title: 'Disclaimer – NotSoDeFi.com',
  description: 'Legal disclaimer and corrections policy for NotSoDeFi.com decentralization analysis.',
  alternates: alternates('/disclaimer', 'en'),
};

export default function DisclaimerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
