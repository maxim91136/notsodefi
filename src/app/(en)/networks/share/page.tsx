import SharePage, { shareMeta } from '@/networks/share/SharePage';

export const metadata = shareMeta('en');

export default function Page() {
  return <SharePage lang="en" />;
}
