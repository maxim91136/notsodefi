import { HomeView } from '@/components/pages/HomeView';
import { alternates } from '@/lib/i18n/meta';

export const metadata = { alternates: alternates('/', 'de') };

export default function HomePageDe() {
  return <HomeView lang="de" />;
}
