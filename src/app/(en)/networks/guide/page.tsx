import { netMeta } from '@/networks/meta';
import Guide from '@/networks/Guide';

export const metadata = netMeta('en', '/networks/guide', 'A two-minute guide to network concentration', 'What the Networks section measures, in plain words: nodes and relays, hosting providers, the Nakamoto coefficient and HHI.');

export default function GuidePage() {
  return <Guide lang="en" />;
}
