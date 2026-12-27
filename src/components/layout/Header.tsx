'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { localePath, switchPath, type Lang } from '@/lib/i18n';

interface NavItem {
  href: string;
  label: string;
  external?: boolean;
}

const NAV: Record<Lang, { primary: NavItem[]; more: NavItem[]; moreLabel: string; closeMenu: string; toggleMenu: string; home: string; main: string; mainMobile: string; switchTo: string }> = {
  en: {
    primary: [
      { href: '/projects', label: 'Projects' },
      { href: '/networks', label: 'Networks' },
      { href: '/learn', label: 'Learn' },
      { href: '/finder', label: 'Finder' },
      { href: '/calculator', label: 'Calculator' },
      { href: '/history', label: 'History' },
    ],
    more: [
      { href: '/keys', label: 'Who has the keys?' },
      { href: '/methodology', label: 'Methodology' },
      { href: '/objections', label: 'Objections and answers' },
      { href: '/problems', label: 'Known Problems' },
      { href: '/risk-indicators', label: 'Risk Indicators' },
      { href: '/spof', label: 'Single Points of Failure' },
      { href: '/roadmap-tracking', label: 'Roadmaps' },
      { href: 'https://github.com/maxim91136/notsodefi', label: 'GitHub', external: true },
    ],
    moreLabel: 'More',
    closeMenu: 'Close menu',
    toggleMenu: 'Toggle menu',
    home: 'NotSoDeFi.com, home',
    main: 'Main',
    mainMobile: 'Main (mobile)',
    switchTo: 'Deutsch',
  },
  de: {
    primary: [
      { href: '/projects', label: 'Projekte' },
      { href: '/networks', label: 'Netze' },
      { href: '/learn', label: 'Lernen' },
      { href: '/finder', label: 'Finder' },
      { href: '/calculator', label: 'Rechner' },
      { href: '/history', label: 'Verlauf' },
    ],
    more: [
      { href: '/keys', label: 'Wer hat die Schlüssel?' },
      { href: '/methodology', label: 'Methodik' },
      { href: '/objections', label: 'Einwände und Antworten' },
      { href: '/problems', label: 'Bekannte Probleme' },
      { href: '/risk-indicators', label: 'Risikoindikatoren' },
      { href: '/spof', label: 'Einzelne Ausfallpunkte' },
      { href: '/roadmap-tracking', label: 'Roadmaps' },
      { href: 'https://github.com/maxim91136/notsodefi', label: 'GitHub', external: true },
    ],
    moreLabel: 'Mehr',
    closeMenu: 'Menü schließen',
    toggleMenu: 'Menü umschalten',
    home: 'NotSoDeFi.com, Startseite',
    main: 'Hauptmenü',
    mainMobile: 'Hauptmenü (Handy)',
    switchTo: 'English',
  },
};

const linkClass = 'text-sm text-white/70 hover:text-white transition-colors';

function NavLink({ item, lang, onClick, className = linkClass }: { item: NavItem; lang: Lang; onClick?: () => void; className?: string }) {
  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={className}>
        {item.label}
      </a>
    );
  }
  return (
    <Link href={localePath(lang, item.href)} onClick={onClick} className={className}>
      {item.label}
    </Link>
  );
}

function LangSwitch({ lang }: { lang: Lang }) {
  const pathname = usePathname() || '/';
  const href = switchPath(lang, pathname);
  const on = 'bg-white text-black font-semibold';
  const off = 'text-white/80 hover:bg-white/15 hover:text-white';
  const base = 'px-2.5 py-1.5 transition-colors';
  return (
    <div className="inline-flex items-center overflow-hidden rounded border border-white/40 font-mono text-xs" role="group" aria-label={lang === 'de' ? 'Sprache' : 'Language'}>
      <a
        href={lang === 'en' ? undefined : href}
        hrefLang="en"
        lang="en"
        aria-current={lang === 'en' ? 'true' : undefined}
        aria-label={lang === 'en' ? 'EN, English (current)' : 'EN, this page in English'}
        className={`${base} ${lang === 'en' ? on : off}`}
      >
        EN
      </a>
      <span aria-hidden="true" className="select-none self-stretch w-px bg-white/40" />
      <a
        href={lang === 'de' ? undefined : href}
        hrefLang="de"
        lang="de"
        aria-current={lang === 'de' ? 'true' : undefined}
        aria-label={lang === 'de' ? 'DE, Deutsch (aktuell)' : 'DE, diese Seite auf Deutsch'}
        className={`${base} ${lang === 'de' ? on : off}`}
      >
        DE
      </a>
    </div>
  );
}

export function Header({ lang = 'en' }: { lang?: Lang }) {
  const nav = NAV[lang];
  const PRIMARY = nav.primary;
  const MORE = nav.more;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <header className="chrome-edge sticky top-0 z-50 bg-black/80 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Link href={localePath(lang, '/')} className="flex items-center gap-2.5 font-display italic text-[26px] tracking-normal" aria-label={nav.home}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-mark.svg?v=4" width={36} height={36} alt="" className="h-9 w-9 flex-none" />
              <span>
                <span className="text-white">NotSo</span>
                <span style={{ color: '#e8b85a' }}>DeFi</span>
                <span className="text-white/60 not-italic font-mono text-sm font-normal">.com</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6" aria-label={nav.main}>
            {PRIMARY.map((item) => (
              <NavLink key={item.href} item={item} lang={lang} />
            ))}
            <div className="relative" onKeyDown={(e) => e.key === 'Escape' && setMoreOpen(false)}>
              <button
                type="button"
                aria-expanded={moreOpen}
                aria-haspopup="true"
                onClick={() => setMoreOpen((v) => !v)}
                className={`${linkClass} inline-flex items-center gap-1`}
              >
                {nav.moreLabel} <span aria-hidden="true">▾</span>
              </button>
              {moreOpen && (
                <>
                  <button
                    type="button"
                    aria-label={nav.closeMenu}
                    tabIndex={-1}
                    className="fixed inset-0 z-40 cursor-default"
                    onClick={() => setMoreOpen(false)}
                  />
                  <div className="absolute right-0 z-50 mt-3 w-56 rounded-xl border border-white/10 bg-[#120d08]/95 p-2 shadow-xl">
                    {MORE.map((item) => (
                      <NavLink
                        key={item.href}
                        item={item}
                        lang={lang}
                        onClick={() => setMoreOpen(false)}
                        className="block rounded px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white transition-colors"
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
            <LangSwitch lang={lang} />
          </nav>

          {/* Mobile: language switch + menu button */}
          <div className="md:hidden flex items-center gap-2">
          <LangSwitch lang={lang} />
          <button
            type="button"
            className="p-2 text-white/70 hover:text-white"
            aria-label={nav.toggleMenu}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-white/10" aria-label={nav.mainMobile}>
            <div className="flex flex-col gap-1">
              {[...PRIMARY, ...MORE].map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
                  lang={lang}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-2 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded transition-colors"
                />
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
