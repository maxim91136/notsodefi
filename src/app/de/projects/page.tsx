import Link from 'next/link';
import { Card, CardContent } from '@/components/ui';
import { ProjectTable } from '@/components/projects';
import { VaultWall } from '@/components/projects/VaultWall';
import { MissingCoin } from '@/components/missing';
import { ApiStatusCard } from '@/components/data';
import { getProjectsByScore } from '@/lib/data';
import { stand } from '@/lib/data/modell20';
import { deMeta } from '@/lib/i18n/meta';

export const metadata = deMeta('Projekte', 'Blockchain-Projekte im Vergleich: Heute, Start und Regeltreue, je als Spanne.', '/projects');

export default function ProjectsPageDe() {
  const projects = getProjectsByScore('totalScore', 'desc');

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-10">

      <h1 className="text-[clamp(2.8rem,5vw,4.4rem)] leading-none mb-4">Projekte</h1>
      <div className="max-w-2xl space-y-3 text-white/70">
        <p>
          Wichtige Blockchain-Projekte mit drei Angaben nebeneinander: Heute (wer das laufende Netz steuern kann), Start (Vorsprung der Macher) und
          Regeltreue (Eingriffe und Regeländerungen). Eine Gesamtnote gibt es nicht.
        </p>
        <p>
          Ein Klick auf ein Projekt zeigt alle Kriterien mit Grund, Datum und Quelle. Das ist ein Bildungswerkzeug, keine Anlageberatung.
        </p>
      </div>

      <VaultWall lang="de" />

      <h2 className="mt-14 mb-4 text-[clamp(1.9rem,3.2vw,2.8rem)] leading-none">Vergleichen und filtern</h2>
      <Card>
        <CardContent className="!p-0">
          <ProjectTable projects={projects} stand={stand()} />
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
