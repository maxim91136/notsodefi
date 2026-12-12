import HostPage, { hostMeta, hostParams } from '@/networks/hosts/HostPage';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return hostParams();
}

export async function generateMetadata({ params }: Props) {
  return hostMeta('en', (await params).slug);
}

export default async function Page({ params }: Props) {
  return <HostPage lang="en" slug={(await params).slug} />;
}
