import Link from 'next/link';
import { Card, CardContent } from '@/components/ui';
import { ProjectTable } from '@/components/projects';
import { VaultWall } from '@/components/projects/VaultWall';
import { MissingCoin } from '@/components/missing';
import { ApiStatusCard } from '@/components/data';
import { getProjectsByScore } from '@/lib/data';
import { ratings } from '@/lib/data/ranges';
import { alternates } from '@/lib/i18n/meta';

export const metadata = {
  title: 'Projects – NotSoDeFi.com',
  description: 'Compare the Dreier DeFi Score of blockchain projects: decentralization from 0 to 10.',
  alternates: alternates('/projects', 'en'),
};

export default function ProjectsPage() {
  const projects = getProjectsByScore('totalScore', 'desc');

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-10">

      <h1 className="text-[clamp(2.8rem,5vw,4.4rem)] leading-none mb-4">Projects</h1>
      <div className="max-w-2xl space-y-3 text-white/70">
        <p>
          The Dreier DeFi Score for major blockchain projects. Each score combines 14 criteria in three categories:
          Chain (technical), Control (governance) and Fairness (premine, token concentration, governance control).
        </p>
        <p>
          Projects with an admin kill switch are capped at 1.0. Click any project to see all 14 criteria with reason, date and source.
          This is an educational tool, not financial advice.
        </p>
      </div>

      <VaultWall lang="en" />

      <h2 className="mt-14 mb-4 text-[clamp(1.9rem,3.2vw,2.8rem)] leading-none">Compare and filter</h2>
      <Card>
        <CardContent className="!p-0">
          <ProjectTable projects={projects} ratings={ratings()} />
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
