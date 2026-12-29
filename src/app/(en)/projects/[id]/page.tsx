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
  if (!project) return { title: 'Project Not Found' };

  return {
    title: `${project.name} – NotSoDeFi.com`,
    description: `Decentralization analysis for ${project.name}: today ${fmtRange('en', stand()[project.id].heute)}/10, launch ${fmtRange('en', stand()[project.id].start)}/9, rule fidelity ${fmtRange('en', stand()[project.id].regelAlle)}/10.`,
    alternates: alternates(`/projects/${project.id}`, 'en'),
    openGraph: {
      title: `${project.name} – NotSoDeFi.com`,
      description: answerSentence(project),
      url: `https://notsodefi.com/projects/${project.id}`,
      siteName: 'NotSoDeFi.com',
      type: 'website',
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  return <ProjectView project={project} lang="en" />;
}
