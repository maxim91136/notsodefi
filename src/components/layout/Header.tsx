'use client';

import { useState } from 'react';
import Link from 'next/link';

interface NavItem {
  href: string;
  label: string;
  external?: boolean;
}

const PRIMARY: NavItem[] = [
  { href: '/projects', label: 'Projects' },
  { href: '/learn', label: 'Learn' },
  { href: '/finder', label: 'Finder' },
  { href: '/calculator', label: 'Calculator' },
  { href: '/history', label: 'History' },
];

const MORE: NavItem[] = [
  { href: '/methodology', label: 'Methodology' },
  { href: '/problems', label: 'Known Problems' },
  { href: '/risk-indicators', label: 'Risk Indicators' },
  { href: '/spof', label: 'Single Points of Failure' },
  { href: '/roadmap-tracking', label: 'Roadmaps' },
  { href: 'https://github.com/maxim91136/notsodefi', label: 'GitHub', external: true },
];

const linkClass = 'text-sm text-white/70 hover:text-white transition-colors';

function NavLink({ item, onClick, className = linkClass }: { item: NavItem; onClick?: () => void; className?: string }) {
  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={className}>
        {item.label}
      </a>
    );
  }
  return (
    <Link href={item.href} onClick={onClick} className={className}>
      {item.label}
    </Link>
  );
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <header className="chrome-edge sticky top-0 z-50 bg-black/80 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2.5 font-mono text-xl font-semibold tracking-tight" aria-label="NotSoDeFi.com, home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-mark.svg" width={36} height={36} alt="" className="h-9 w-9 flex-none" />
              <span>
                <span className="text-white">NotSo</span>
                <span style={{ color: '#F05442' }}>DeFi</span>
                <span className="text-white">.com</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Main">
            {PRIMARY.map((item) => (
              <NavLink key={item.href} item={item} />
            ))}
            <div className="relative" onKeyDown={(e) => e.key === 'Escape' && setMoreOpen(false)}>
              <button
                type="button"
                aria-expanded={moreOpen}
                aria-haspopup="true"
                onClick={() => setMoreOpen((v) => !v)}
                className={`${linkClass} inline-flex items-center gap-1`}
              >
                More <span aria-hidden="true">▾</span>
              </button>
              {moreOpen && (
                <>
                  <button
                    type="button"
                    aria-label="Close menu"
                    tabIndex={-1}
                    className="fixed inset-0 z-40 cursor-default"
                    onClick={() => setMoreOpen(false)}
                  />
                  <div className="absolute right-0 z-50 mt-3 w-48 rounded-xl border border-white/10 bg-black/95 p-2 shadow-xl">
                    {MORE.map((item) => (
                      <NavLink
                        key={item.href}
                        item={item}
                        onClick={() => setMoreOpen(false)}
                        className="block rounded px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white transition-colors"
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 text-white/70 hover:text-white"
            aria-label="Toggle menu"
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

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-white/10" aria-label="Main (mobile)">
            <div className="flex flex-col gap-1">
              {[...PRIMARY, ...MORE].map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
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
