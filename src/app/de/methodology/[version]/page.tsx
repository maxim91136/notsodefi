import { notFound } from 'next/navigation';
import { Archived } from '@/components/methodology/Archived';
import { ARCHIVE, bySlug, slugOf } from '@/lib/archive';
import { deMeta } from '@/lib/i18n/meta';

export const dynamicParams = false;
export const generateStaticParams = () => ARCHIVE.map((a) => ({ version: slugOf(a.version) }));

export async function generateMetadata({ params }: { params: Promise<{ version: string }> }) {
  const { version } = await params;
  const v = bySlug(version)?.version ?? '';
  return deMeta(`Modell ${v} (alte Version)`, `Modell ${v} des Dreier-DeFi-Scores vollständig, so wie es war. Es gilt nicht mehr.`, `/methodology/${version}`);
}

export default async function ArchivedPageDe({ params }: { params: Promise<{ version: string }> }) {
  const data = bySlug((await params).version);
  if (!data) notFound();
  return <Archived lang="de" data={data} />;
}
