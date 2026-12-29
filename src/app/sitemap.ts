import type { MetadataRoute } from 'next';
import { projects } from '@/lib/data/projects';
import { loadHosts } from '@/networks/hosts/data';
import { loadReports } from '@/networks/reports/data';

export const dynamic = 'force-static';

const BASE_URL = 'https://notsodefi.com';

type Freq = 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';

// Jede Seite gibt es auf Englisch (/) und Deutsch (/de); hreflang-Verweise stehen in beiden Einträgen.
const STATIC: [string, Freq, number][] = [
  ['/', 'weekly', 1.0],
  ['/projects', 'weekly', 0.9],
  ['/networks', 'daily', 0.9],
  ['/networks/guide', 'monthly', 0.7],
  ['/networks/reports', 'monthly', 0.6],
  ['/networks/hosts', 'daily', 0.6],
  ['/networks/embed', 'monthly', 0.4],
  ['/networks/share', 'daily', 0.4],
  ['/methodology', 'monthly', 0.8],
  ['/methodology/versions', 'monthly', 0.5],
  ['/methodology/v1-3', 'yearly', 0.3],
  ['/methodology/v1-2', 'yearly', 0.3],
  ['/methodology/v1-1', 'yearly', 0.3],
  ['/methodology/v1-0', 'yearly', 0.3],
  ['/methodology/v0-3', 'yearly', 0.2],
  ['/methodology/v0-2', 'yearly', 0.2],
  ['/keys', 'monthly', 0.8],
  ['/objections', 'monthly', 0.8],
  ['/calculator', 'monthly', 0.7],
  ['/finder', 'monthly', 0.7],
  ['/history', 'daily', 0.7],
  ['/learn', 'monthly', 0.8],
  ['/spof', 'weekly', 0.7],
  ['/roadmap-tracking', 'monthly', 0.6],
  ['/risk-indicators', 'monthly', 0.6],
  ['/problems', 'monthly', 0.5],
  ['/disclaimer', 'yearly', 0.3],
  ['/terms', 'yearly', 0.3],
  ['/privacy', 'yearly', 0.3],
];

function entry(path: string, changeFrequency: Freq, priority: number): MetadataRoute.Sitemap {
  const en = path === '/' ? BASE_URL : `${BASE_URL}${path}`;
  const de = path === '/' ? `${BASE_URL}/de` : `${BASE_URL}/de${path}`;
  const alternates = { languages: { en, de } };
  const lastModified = new Date();
  return [
    { url: en, lastModified, changeFrequency, priority, alternates },
    { url: de, lastModified, changeFrequency, priority, alternates },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = STATIC.flatMap(([path, freq, prio]) => entry(path, freq, prio));
  const projectPages = projects.flatMap((project) => entry(`/projects/${project.id}`, 'weekly', 0.8));
  const reportPages = loadReports().flatMap((r) => entry(`/networks/reports/${r.month}`, 'yearly', 0.5));
  const hostPages = loadHosts().flatMap((h) => entry(`/networks/hosts/${h.slug}`, 'daily', 0.4));
  return [...staticPages, ...projectPages, ...reportPages, ...hostPages];
}
