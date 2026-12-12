import EmbedPage, { embedMeta } from '@/networks/embed/EmbedPage';

export const metadata = embedMeta('en');

export default function Page() {
  return <EmbedPage lang="en" />;
}
