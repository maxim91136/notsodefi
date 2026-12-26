import { projects } from '@/lib/data/projects';
import { ratings } from '@/lib/data/ranges';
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
  return new Response(badgeSvg(project.name, ratings()[project.id]), {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
