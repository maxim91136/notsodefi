import EmbedPage, { embedMeta } from '@/networks/embed/EmbedPage';

export const metadata = embedMeta('de');

export default function Page() {
  return <EmbedPage lang="de" />;
}
