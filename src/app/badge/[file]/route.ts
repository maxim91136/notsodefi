import { projects } from '@/lib/data/projects';
import { stand } from '@/lib/data/modell20';
import { badgeSvg } from '@/lib/badge';

export const dynamic = 'force-static';
export const dynamicParams = false;

// Static export: one file per project, e.g. /badge/bitcoin.svg
export function generateStaticParams() {
  return projects.map((p) => ({ file: `${p.id}.svg` }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const project = projects.find((p) => `${p.id}.svg` === file);
  if (!project) return new Response('Not found', { status: 404 });
  return new Response(badgeSvg(project.name, stand()[project.id].heute), {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
