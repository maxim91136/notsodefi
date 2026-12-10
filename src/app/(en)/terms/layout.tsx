import type { Metadata } from 'next';
import { alternates } from '@/lib/i18n/meta';

export const metadata: Metadata = {
  title: 'Terms of Service – NotSoDeFi.com',
  description: 'Terms of Service for NotSoDeFi.com decentralization analysis platform.',
  alternates: alternates('/terms', 'en'),
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
