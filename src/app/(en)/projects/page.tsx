import Link from 'next/link';
import { Card, CardContent } from '@/components/ui';
import { ProjectTable } from '@/components/projects';
import { MissingCoin } from '@/components/missing';
import { ApiStatusCard } from '@/components/data';
import { getProjectsByScore } from '@/lib/data';
import { alternates } from '@/lib/i18n/meta';

export const metadata = {
  title: 'Projects – NotSoDeFi.com',
  description: 'Compare decentralization scores across blockchain projects.',
  alternates: alternates('/projects', 'en'),
};

export default function ProjectsPage() {
  const projects = getProjectsByScore('totalScore', 'desc');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <Link href="/" className="text-blue-400 hover:text-blue-300 text-sm">
          &larr; Home
        </Link>
      </div>

      <h1 className="text-4xl font-bold mb-4">Projects</h1>
      <div className="mb-8 max-w-2xl space-y-3 text-white/60">
        <p>
          Decentralization scores for major blockchain projects. Each score combines 14 criteria in three categories:
          Chain (technical), Control (governance) and Fairness (premine, token concentration, governance control).
        </p>
        <p>
          Projects with an admin kill switch are capped at 1.0. Click any project for the detailed breakdown.
          This is an educational tool, not financial advice.
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
          <ProjectTable projects={projects} />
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
