import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import { localePath, type Lang } from '@/lib/i18n';

function getVersion(): string {
  const versionPath = path.join(process.cwd(), 'VERSION');
  return fs.readFileSync(versionPath, 'utf-8').trim();
}

export function Footer({ lang = 'en' }: { lang?: Lang }) {
  const version = getVersion();
  const de = lang === 'de';

  return (
    <footer className="mt-8 border-t border-transparent bg-black/50 [border-image:linear-gradient(90deg,transparent,#9CA6AE,#F4F1EA,#9CA6AE,transparent)_1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="text-center text-xs text-white/40 space-y-2">
          <p>{de ? 'Bildungsanalyse. Keine Anlageberatung. Nur Meinungen.' : 'Educational analysis. Not financial advice. Opinions only.'}</p>
          <p className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            <Link href={localePath(lang, '/terms')} className="py-1 text-white/60 hover:text-white underline transition-colors">
              {de ? 'Nutzungsbedingungen' : 'Terms'}
            </Link>
            <Link href={localePath(lang, '/privacy')} className="py-1 text-white/60 hover:text-white underline transition-colors">
              {de ? 'Datenschutz' : 'Privacy'}
            </Link>
            <Link href={localePath(lang, '/disclaimer')} className="py-1 text-white/60 hover:text-white underline transition-colors">
              {de ? 'Haftungsausschluss' : 'Disclaimer'}
            </Link>
          </p>
          <p className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            <span className="whitespace-nowrap py-1">
              <span className="text-white/60 font-medium">NotSoDeFi.com</span> <span className="font-mono text-white/70">v{version}</span>
            </span>
            <span className="whitespace-nowrap py-1 text-white/60">© 2026 Steve Dreier</span>
            <a href="https://dreierlabs.com" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap py-1 text-white/60 hover:text-white transition-colors">
              Dreier Labs™
            </a>
            <a href="https://dreierlabs.com/impressum.html" target="_blank" rel="noopener noreferrer" className="py-1 text-white/60 hover:text-white underline transition-colors">
              Impressum
            </a>
          </p>
          {/* Dreier-360-Siegel: Bild liegt als /dl360.svg auf dieser Seite, täglicher Abgleich per .github/workflows/dl360.yml */}
          <a
            id="dl360-marke"
            href={de ? 'https://dreierlabs.com/audit/#dl360-notsodefi.com' : 'https://dreierlabs.com/en/audit/#dl360-notsodefi.com'}
            target="_blank"
            rel="noopener noreferrer"
            title={de ? 'Dreier-360-Siegel: aktuelles Ergebnis auf dreierlabs.com' : 'Dreier 360 Seal: current result on dreierlabs.com'}
            className="mt-3 inline-flex min-h-[44px] items-center gap-2.5 text-white/60 underline underline-offset-4 transition-colors hover:text-white"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/dl360.svg" width={44} height={44} alt="" className="h-11 w-11 flex-none" />
            {de ? 'Dreier-360-Siegel ↗' : 'Dreier 360 Seal ↗'}
          </a>
        </div>
      </div>
    </footer>
  );
}
