import SharePage, { shareMeta } from '@/networks/share/SharePage';

export const metadata = shareMeta('de');

export default function Page() {
  return <SharePage lang="de" />;
}
