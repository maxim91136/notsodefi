'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { localePath, type Lang } from '@/lib/i18n';

/**
 * Leiste unter dem Kopf auf jeder Unterseite: „Zurück“ und Pfad (Start › Netze › Hoster › …).
 * Als Web-App vom Home-Bildschirm fehlt die Zurück-Taste des Browsers. „Zurück“ springt deshalb
 * an die vorige Stelle (Verlauf, Scrollposition bleibt), und wer direkt auf eine Unterseite kam,
 * landet eine Ebene höher.
 */

const LABELS: Record<Lang, Record<string, string>> = {
  en: {
    '': 'Home',
    projects: 'Projects',
    networks: 'Networks',
    guide: 'Guide',
    reports: 'Reports',
    hosts: 'Providers',
    embed: 'Embed',
    share: 'Share',
    learn: 'Learn',
    finder: 'Finder',
    calculator: 'Calculator',
    history: 'History',
    keys: 'Who has the keys?',
    methodology: 'Methodology',
    objections: 'Objections and answers',
    problems: 'Known problems',
    'risk-indicators': 'Risk indicators',
    spof: 'Single points of failure',
    'roadmap-tracking': 'Roadmaps',
    privacy: 'Privacy',
    terms: 'Terms',
    disclaimer: 'Disclaimer',
  },
  de: {
    '': 'Start',
    projects: 'Projekte',
    networks: 'Netze',
    guide: 'Einführung',
    reports: 'Berichte',
    hosts: 'Hoster',
    embed: 'Einbinden',
    share: 'Teilen',
    learn: 'Lernen',
    finder: 'Finder',
    calculator: 'Rechner',
    history: 'Verlauf',
    keys: 'Wer hat die Schlüssel?',
    methodology: 'Methodik',
    objections: 'Einwände und Antworten',
    problems: 'Bekannte Probleme',
    'risk-indicators': 'Risikoindikatoren',
    spof: 'Einzelne Ausfallpunkte',
    'roadmap-tracking': 'Roadmaps',
    privacy: 'Datenschutz',
    terms: 'Nutzungsbedingungen',
    disclaimer: 'Haftungsausschluss',
  },
};

export interface Crumb {
  href: string;
  label: string;
}

function monthLabel(lang: Lang, ym: string): string | null {
  const m = /^(\d{4})-(\d{2})$/.exec(ym);
  if (!m) return null;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, 1));
  return new Intl.DateTimeFormat(lang === 'de' ? 'de-DE' : 'en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
}

/** Pfad als Brotkrumen. Reine Funktion, damit sie ohne Browser testbar ist. */
export function crumbsFor(lang: Lang, pathname: string, names: Record<string, string> = {}): Crumb[] {
  const rest = lang === 'de' ? pathname.replace(/^\/de(?=\/|$)/, '') : pathname;
  const parts = rest.split('/').filter(Boolean);
  const crumbs: Crumb[] = [{ href: localePath(lang, '/'), label: LABELS[lang][''] }];
  let path = '';
  parts.forEach((seg, i) => {
    path += `/${seg}`;
    const parent = parts[i - 1];
    let label = LABELS[lang][seg];
    if (parent === 'projects') label = names[seg] ?? seg;
    else if (parent === 'hosts') label = seg.toUpperCase();
    else if (parent === 'reports') label = monthLabel(lang, seg) ?? seg;
    crumbs.push({ href: localePath(lang, path), label: label ?? decodeURIComponent(seg) });
  });
  return crumbs;
}

export function BackBar({ lang, names }: { lang: Lang; names: Record<string, string> }) {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const steps = useRef(0);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    steps.current += 1;
  }, [pathname]);

  const crumbs = crumbsFor(lang, pathname, names);
  if (crumbs.length < 2) return null;
  const parent = crumbs[crumbs.length - 2];
  const back = lang === 'de' ? 'Zurück' : 'Back';

  const onBack = (e: React.MouseEvent) => {
    let fromSite = false;
    try {
      fromSite = !!document.referrer && new URL(document.referrer).origin === window.location.origin;
    } catch {
      fromSite = false;
    }
    if (steps.current > 0 || fromSite) {
      e.preventDefault();
      router.back();
    }
  };

  return (
    <nav aria-label={lang === 'de' ? 'Zurück und Pfad' : 'Back and breadcrumb'} className="backbar border-b border-white/10 bg-black/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4 h-11 text-sm">
        <a
          href={parent.href}
          onClick={onBack}
          className="flex-none inline-flex items-center gap-1.5 rounded border border-white/20 px-2.5 py-1 text-white/85 hover:bg-white/10 hover:text-white transition-colors"
        >
          <span aria-hidden="true">←</span> {back}
        </a>
        <div className="min-w-0 overflow-x-auto">
          <ol className="flex items-center gap-1.5 whitespace-nowrap text-white/55">
            {crumbs.map((c, i) => {
              const last = i === crumbs.length - 1;
              return (
                <li key={c.href} className="flex items-center gap-1.5">
                  {i > 0 && <span aria-hidden="true" className="text-white/30">›</span>}
                  {last ? (
                    <span aria-current="page" className="text-white/85 truncate">
                      {c.label}
                    </span>
                  ) : (
                    <Link href={c.href} className="hover:text-white transition-colors">
                      {c.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </nav>
  );
}
