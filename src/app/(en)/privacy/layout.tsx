import type { Metadata } from 'next';
import { alternates } from '@/lib/i18n/meta';

export const metadata: Metadata = {
  title: 'Privacy Policy – NotSoDeFi.com',
  description: 'Privacy Policy for NotSoDeFi.com decentralization analysis platform.',
  alternates: alternates('/privacy', 'en'),
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
