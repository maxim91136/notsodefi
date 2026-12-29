import { stand } from '@/lib/data/modell20';
import { fmtRange } from '@/lib/range-format';
import { notFound } from 'next/navigation';
import { ProjectView } from '@/components/pages/ProjectView';
import { getProjectById, projects } from '@/lib/data';
import { answerSentence } from '@/lib/answer';
import { alternates } from '@/lib/i18n/meta';

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) return { title: 'Projekt nicht gefunden' };

  return {
    title: `${project.name} – NotSoDeFi.com`,
    description: `Analyse der Dezentralisierung von ${project.name}: heute ${fmtRange('de', stand()[project.id].heute)}/10, Start ${fmtRange('de', stand()[project.id].start)}/9, Regeltreue ${fmtRange('de', stand()[project.id].regelAlle)}/10.`,
    alternates: alternates(`/projects/${project.id}`, 'de'),
    openGraph: {
      title: `${project.name} – NotSoDeFi.com`,
      description: answerSentence(project, 'de'),
      url: `https://notsodefi.com/de/projects/${project.id}`,
      siteName: 'NotSoDeFi.com',
      locale: 'de_DE',
      type: 'website',
    },
  };
}

export default async function ProjectPageDe({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  return <ProjectView project={project} lang="de" />;
}
