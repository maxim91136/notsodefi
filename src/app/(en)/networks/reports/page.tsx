import ReportsIndex, { reportsMeta } from '@/networks/reports/ReportsIndex';

export const metadata = reportsMeta('en');

export default function Page() {
  return <ReportsIndex lang="en" />;
}
