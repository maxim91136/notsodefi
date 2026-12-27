import { notFound } from 'next/navigation';
import { Archived } from '@/components/methodology/Archived';
import { ARCHIVE, bySlug, slugOf } from '@/lib/archive';
import { alternates } from '@/lib/i18n/meta';

export const dynamicParams = false;
export const generateStaticParams = () => ARCHIVE.map((a) => ({ version: slugOf(a.version) }));

export async function generateMetadata({ params }: { params: Promise<{ version: string }> }) {
  const { version } = await params;
  const v = bySlug(version)?.version ?? '';
  return {
    title: `Model ${v} (old version) – NotSoDeFi.com`,
    description: `Model ${v} of the Dreier DeFi Score in full, as it was. It no longer applies.`,
    alternates: alternates(`/methodology/${version}`, 'en'),
  };
}

export default async function ArchivedPage({ params }: { params: Promise<{ version: string }> }) {
  const data = bySlug((await params).version);
  if (!data) notFound();
  return <Archived lang="en" data={data} />;
}
