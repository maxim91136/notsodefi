import Link from 'next/link';
import { Card, CardContent } from '@/components/ui';
import { ProjectTable } from '@/components/projects';
import { VaultWall } from '@/components/projects/VaultWall';
import { MissingCoin } from '@/components/missing';
import { ApiStatusCard } from '@/components/data';
import { getProjectsByScore } from '@/lib/data';
import { stand } from '@/lib/data/modell20';
import { alternates } from '@/lib/i18n/meta';

export const metadata = {
  title: 'Projects – NotSoDeFi.com',
  description: 'Blockchain projects compared: Today, Launch and Rule fidelity, each as a range.',
  alternates: alternates('/projects', 'en'),
};

export default function ProjectsPage() {
  const projects = getProjectsByScore('totalScore', 'desc');

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-10">

      <h1 className="text-[clamp(2.8rem,5vw,4.4rem)] leading-none mb-4">Projects</h1>
      <div className="max-w-2xl space-y-3 text-white/70">
        <p>
          Major blockchain projects with three figures side by side: Today (who can steer the running network), Launch (lead of the creators) and
          Rule fidelity (interventions and rule changes). There is no total score.
        </p>
        <p>
          Click any project to see all criteria with reason, date and source. This is an educational tool, not financial advice.
        </p>
      </div>

      <VaultWall lang="en" />

      <h2 className="mt-14 mb-4 text-[clamp(1.9rem,3.2vw,2.8rem)] leading-none">Compare and filter</h2>
      <Card>
        <CardContent className="!p-0">
          <ProjectTable projects={projects} stand={stand()} />
        </CardContent>
      </Card>

      <div className="mt-8">
        <MissingCoin lang="en" />
      </div>

      <div className="mt-8">
        <ApiStatusCard />
      </div>
    </div>
  );
}
