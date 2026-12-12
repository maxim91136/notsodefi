import ReportPage, { reportMeta, reportParams } from '@/networks/reports/ReportPage';

type Props = { params: Promise<{ month: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return reportParams();
}

export async function generateMetadata({ params }: Props) {
  return reportMeta('en', (await params).month);
}

export default async function Page({ params }: Props) {
  return <ReportPage lang="en" month={(await params).month} />;
}
