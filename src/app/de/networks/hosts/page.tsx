import HostsIndex, { hostsMeta } from '@/networks/hosts/HostsIndex';

export const metadata = hostsMeta('de');

export default function Page() {
  return <HostsIndex lang="de" />;
}
