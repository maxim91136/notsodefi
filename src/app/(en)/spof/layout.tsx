import type { Metadata } from 'next';
import { alternates } from '@/lib/i18n/meta';

export const metadata: Metadata = {
  title: 'SPOF Analysis – NotSoDeFi.com',
  description: 'Single Point of Failure analysis. What could kill each crypto project?',
  alternates: alternates('/spof', 'en'),
};

export default function SPOFLayout({ children }: { children: React.ReactNode }) {
  return children;
}
