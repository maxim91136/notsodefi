import type { Metadata } from 'next';
import { alternates } from '@/lib/i18n/meta';

export const metadata: Metadata = {
  title: 'SPOF Analysis – NotSoDeFi.com',
  description: 'Who can stop each network, who stands behind it and who maintains the code, with sources.',
  alternates: alternates('/spof', 'en'),
};

export default function SPOFLayout({ children }: { children: React.ReactNode }) {
  return children;
}
