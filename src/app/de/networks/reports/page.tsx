import ReportsIndex, { reportsMeta } from '@/networks/reports/ReportsIndex';

export const metadata = reportsMeta('de');

export default function Page() {
  return <ReportsIndex lang="de" />;
}
