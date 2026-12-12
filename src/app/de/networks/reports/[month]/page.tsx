import ReportPage, { reportMeta, reportParams } from '@/networks/reports/ReportPage';

type Props = { params: Promise<{ month: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return reportParams();
}

export async function generateMetadata({ params }: Props) {
  return reportMeta('de', (await params).month);
}

export default async function Page({ params }: Props) {
  return <ReportPage lang="de" month={(await params).month} />;
}
