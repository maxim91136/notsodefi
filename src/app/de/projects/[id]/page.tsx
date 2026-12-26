import { ratings } from '@/lib/data/ranges';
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
    description: `Analyse der Dezentralisierung von ${project.name}. Dreier-DeFi-Score: ${fmtRange('de', ratings()[project.id])}/10`,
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
