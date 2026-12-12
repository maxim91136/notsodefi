import Link from 'next/link';
import { Card, CardContent } from '@/components/ui';
import { ProjectTable } from '@/components/projects';
import { MissingCoin } from '@/components/missing';
import { ApiStatusCard } from '@/components/data';
import { getProjectsByScore } from '@/lib/data';
import { deMeta } from '@/lib/i18n/meta';

export const metadata = deMeta('Projekte', 'Der Dreier-DeFi-Score von Blockchain-Projekten im Vergleich: Dezentralisierung von 0 bis 10.', '/projects');

export default function ProjectsPageDe() {
  const projects = getProjectsByScore('totalScore', 'desc');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      <h1 className="text-4xl font-bold mb-4">Projekte</h1>
      <div className="mb-8 max-w-2xl space-y-3 text-white/60">
        <p>
          Der Dreier-DeFi-Score für wichtige Blockchain-Projekte. Er fasst 14 Kriterien in drei Kategorien zusammen:
          Chain (technisch), Control (Governance) und Fairness (Premine, Token-Konzentration, Kontrolle über die Governance).
        </p>
        <p>
          Projekte mit einem Admin-Kill-Switch werden auf 1,0 begrenzt. Ein Klick auf ein Projekt zeigt alle 14 Kriterien.
          Das ist ein Bildungswerkzeug, keine Anlageberatung.
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
          <ProjectTable projects={projects} />
        </CardContent>
      </Card>

      <div className="mt-8">
        <MissingCoin lang="de" />
      </div>

      <div className="mt-8">
        <ApiStatusCard />
      </div>
    </div>
  );
}
