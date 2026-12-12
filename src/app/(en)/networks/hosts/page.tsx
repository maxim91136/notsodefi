import HostsIndex, { hostsMeta } from '@/networks/hosts/HostsIndex';

export const metadata = hostsMeta('en');

export default function Page() {
  return <HostsIndex lang="en" />;
}
