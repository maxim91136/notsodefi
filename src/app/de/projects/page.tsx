import Link from 'next/link';
import { Card, CardContent } from '@/components/ui';
import { ProjectTable } from '@/components/projects';
import { VaultWall } from '@/components/projects/VaultWall';
import { MissingCoin } from '@/components/missing';
import { ApiStatusCard } from '@/components/data';
import { getProjectsByScore } from '@/lib/data';
import { ratings } from '@/lib/data/ranges';
import { deMeta } from '@/lib/i18n/meta';

export const metadata = deMeta('Projekte', 'Der Dreier-DeFi-Score von Blockchain-Projekten im Vergleich: Dezentralisierung von 0 bis 10.', '/projects');

export default function ProjectsPageDe() {
  const projects = getProjectsByScore('totalScore', 'desc');

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-10">

      <h1 className="text-[clamp(2.8rem,5vw,4.4rem)] leading-none mb-4">Projekte</h1>
      <div className="max-w-2xl space-y-3 text-white/70">
        <p>
          Der Dreier-DeFi-Score für wichtige Blockchain-Projekte. Er fasst 14 Kriterien in drei Kategorien zusammen:
          Chain (technisch), Control (Governance) und Fairness (Premine, Token-Konzentration, Kontrolle über die Governance).
        </p>
        <p>
          Projekte mit einem Admin-Kill-Switch werden auf 1,0 begrenzt. Ein Klick auf ein Projekt zeigt alle 14 Kriterien mit Grund, Datum und Quelle.
          Das ist ein Bildungswerkzeug, keine Anlageberatung.
        </p>
      </div>

      <VaultWall lang="de" />

      <h2 className="mt-14 mb-4 text-[clamp(1.9rem,3.2vw,2.8rem)] leading-none">Vergleichen und filtern</h2>
      <Card>
        <CardContent className="!p-0">
          <ProjectTable projects={projects} ratings={ratings()} />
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
