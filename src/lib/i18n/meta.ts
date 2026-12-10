import type { Metadata } from 'next';

const BASE = 'https://notsodefi.com';

/** hreflang-Verweise zwischen der englischen und der deutschen Fassung einer Seite. */
export function alternates(path: string, lang: 'en' | 'de'): NonNullable<Metadata['alternates']> {
  const en = path === '/' ? `${BASE}/` : `${BASE}${path}`;
  const de = path === '/' ? `${BASE}/de` : `${BASE}/de${path}`;
  return {
    canonical: lang === 'de' ? de : en,
    languages: { en, de, 'x-default': en },
    types: { 'application/atom+xml': `${BASE}/feed.xml` },
  };
}

/** Titel und Beschreibung einer deutschen Seite. */
export function deMeta(title: string, description: string, path: string): Metadata {
  return {
    title: `${title} – NotSoDeFi.com`,
    description,
    alternates: alternates(path, 'de'),
    openGraph: { title: `${title} – NotSoDeFi.com`, description, url: `${BASE}/de${path}`, siteName: 'NotSoDeFi.com', locale: 'de_DE', type: 'website' },
  };
}
