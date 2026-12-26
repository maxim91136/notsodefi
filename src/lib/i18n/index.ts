/**
 * Zwei Sprachen: Englisch liegt unter /, Deutsch unter /de.
 * Gleiche Seiten, gleiche Zahlen; nur die Texte unterscheiden sich.
 */
export type Lang = 'en' | 'de';

export const LANGS: Lang[] = ['en', 'de'];

/** Link in die gewählte Sprache: localePath('de', '/projects') → '/de/projects'. */
export function localePath(lang: Lang, path: string): string {
  if (lang === 'en' || /^https?:/.test(path)) return path;
  return path === '/' ? '/de' : `/de${path}`;
}

/**
 * Gleiche Seite in der anderen Sprache. Zur englischen Startseite mit "?lang=en": Sie ist der Eingang,
 * an dem sonst nach der Browsersprache umgeleitet wird; nicht jeder Browser meldet den Klick als intern.
 */
export function switchPath(lang: Lang, pathname: string): string {
  if (lang === 'de') {
    const rest = pathname.replace(/^\/de(?=\/|$)/, '');
    return rest === '' ? '/?lang=en' : rest;
  }
  return pathname === '/' ? '/de' : `/de${pathname}`;
}

export const pick = <T,>(lang: Lang, en: T, de: T): T => (lang === 'de' ? de : en);

export const LOCALE_TAG: Record<Lang, string> = { en: 'en-US', de: 'de-DE' };

/** Zahl mit einer Nachkommastelle: 7.7 (en) oder 7,7 (de). */
export function fmt1(lang: Lang, n: number, digits = 1): string {
  const t = n.toFixed(digits);
  return lang === 'de' ? t.replace('.', ',') : t;
}
