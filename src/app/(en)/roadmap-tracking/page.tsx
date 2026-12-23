'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useLang } from '@/components/layout/LangProvider';
import { localePath, type Lang } from '@/lib/i18n';

type Verdict = 'broken' | 'pending' | 'delivered' | 'never_promised' | 'honest';

interface PromiseEntry {
  id: string;
  project: string;
  symbol: string;
  promise: string;
  date: string;
  currentState: string;
  verdict: Verdict;
  source?: string;
  de?: { promise: string; currentState: string };
}

const promisesData: PromiseEntry[] = [
  // DELIVERED - Actually decentralized (rare)
  {
    project: 'Bitcoin',
    id: 'bitcoin',
    symbol: 'BTC',
    de: { promise: 'Elektronisches Bargeld von Teilnehmer zu Teilnehmer', currentState: 'Eingelöst. Satoshi ist verschwunden. Wirklich dezentral.' },
    promise: 'Peer-to-peer electronic cash',
    source: 'https://bitcoin.org/bitcoin.pdf',
    date: '2009',
    currentState: 'Delivered. Satoshi disappeared. Truly decentralized.',
    verdict: 'delivered',
  },
  {
    project: 'Monero',
    id: 'monero',
    symbol: 'XMR',
    de: { promise: 'Privates, dezentrales Geld', currentState: 'Eingelöst. Keine Stiftung, von der Community getragen.' },
    promise: 'Private, decentralized money',
    date: '2014',
    currentState: 'Delivered. No foundation, community-driven.',
    verdict: 'delivered',
  },
  {
    project: 'Litecoin',
    id: 'litecoin',
    symbol: 'LTC',
    de: { promise: 'Leichtgewichtige Alternative zu Bitcoin', currentState: 'Fairer Start, kein Premine. Lee verkaufte 2017 seinen Anteil, ist aber weiterhin Direktor der Stiftung.' },
    promise: 'Lightweight Bitcoin alternative',
    date: '2011',
    currentState: 'Fair launch, no premine. Lee sold stake 2017 but still Foundation Director.',
    verdict: 'delivered',
  },
  {
    project: 'Dogecoin',
    id: 'dogecoin',
    symbol: 'DOGE',
    de: { promise: 'Eine unterhaltsame, von der Community getragene Kryptowährung', currentState: 'Meme-Coin mit fairem Start. Keine Kontrolle durch eine Stiftung.' },
    promise: 'Fun, community-driven cryptocurrency',
    date: '2013',
    currentState: 'Fair launch meme coin. No foundation control.',
    verdict: 'delivered',
  },
  {
    project: 'Bitcoin Cash',
    id: 'bitcoincash',
    symbol: 'BCH',
    de: { promise: 'Elektronisches Bargeld von Teilnehmer zu Teilnehmer', currentState: 'Der Fork hat das Versprechen größerer Blöcke eingelöst. Von der Community getragen.' },
    promise: 'Peer-to-peer electronic cash',
    date: '2017',
    currentState: 'Fork delivered on bigger blocks promise. Community-driven.',
    verdict: 'delivered',
  },
  {
    project: 'Kaspa',
    id: 'kaspa',
    symbol: 'KAS',
    de: { promise: 'Proof-of-Work mit fairem Start', currentState: 'Gründer: „Kaspa is neither attempting nor pretending to be a fair launch coin.“ Das früh von Risikokapital finanzierte Entwicklerteam schürfte beim Start mit Kapitalvorsprung rund 3 %.' },
    promise: 'Fair launch PoW',
    source: 'https://hashdag.medium.com/in-which-i-love-my-truly-truly-fair-60e74cbaaf7b',
    date: '2021',
    currentState: 'Founder: “Kaspa is neither attempting nor pretending to be a fair launch coin.” Early VC-backed development team mined ~3% at launch with capital advantage.',
    verdict: 'honest',
  },
  {
    project: 'Ethereum Classic',
    id: 'etc',
    symbol: 'ETC',
    de: { promise: 'Unveränderliche Fortsetzung von Ethereum', currentState: 'Die ursprüngliche Chain nach dem DAO-Fork weitergeführt. Keine Kontrolle durch eine Stiftung.' },
    promise: 'Immutable Ethereum continuation',
    date: '2016',
    currentState: 'Maintained original chain after DAO fork. No foundation control.',
    verdict: 'delivered',
  },
  {
    project: 'Ethereum',
    id: 'ethereum',
    symbol: 'ETH',
    de: { promise: 'Weltcomputer', currentState: 'Teilweise eingelöst. Die Gründungsstiftung behält Einfluss, ihre Rolle wird aber kleiner.' },
    promise: 'World computer',
    date: '2015',
    currentState: 'Partially delivered. Founding foundation retains influence, but its role is diminishing.',
    verdict: 'pending',
  },
];

const VERDICT_DE: Record<string, string> = { 'Timeline passed': 'Frist verstrichen', 'In progress': 'In Arbeit', Delivered: 'Eingelöst', 'No promise': 'Kein Versprechen', Unknown: 'Unbekannt' };

const getVerdictInfo = (verdict: Verdict, lang: Lang = 'en') => {
  const r = getVerdictInfoEn(verdict);
  return lang === 'de' ? { ...r, label: VERDICT_DE[r.label] ?? r.label } : r;
};

const getVerdictInfoEn = (verdict: Verdict) => {
  switch (verdict) {
    case 'broken':
      return { label: 'Timeline passed', color: 'text-red-400', bg: 'bg-red-900/20', border: 'border-red-700/50' };
    case 'pending':
      return { label: 'In progress', color: 'text-yellow-400', bg: 'bg-yellow-900/20', border: 'border-yellow-700/50' };
    case 'delivered':
      return { label: 'Delivered', color: 'text-green-400', bg: 'bg-green-900/20', border: 'border-green-700/50' };
    case 'honest':
      return { label: 'No promise', color: 'text-gray-400', bg: 'bg-gray-800/50', border: 'border-gray-700/50' };
    default:
      return { label: 'Unknown', color: 'text-gray-400', bg: 'bg-gray-800/50', border: 'border-gray-700/50' };
  }
};

export default function BrokenPromisesPage() {
  const lang = useLang();
  const de = lang === 'de';
  const [search, setSearch] = useState('');
  const [verdictFilter, setVerdictFilter] = useState<Verdict | 'all'>('all');

  const filteredData = useMemo(() => {
    return promisesData.filter(entry => {
      const matchesSearch = search === '' ||
        entry.project.toLowerCase().includes(search.toLowerCase()) ||
        entry.symbol.toLowerCase().includes(search.toLowerCase());
      const matchesVerdict = verdictFilter === 'all' || entry.verdict === verdictFilter;
      return matchesSearch && matchesVerdict;
    });
  }, [search, verdictFilter]);

  const broken = filteredData.filter(p => p.verdict === 'broken');
  const pending = filteredData.filter(p => p.verdict === 'pending');
  const delivered = filteredData.filter(p => p.verdict === 'delivered');
  const honest = filteredData.filter(p => p.verdict === 'honest');

  const renderGroup = (entries: PromiseEntry[], verdictType: Verdict) => {
    if (entries.length === 0) return null;
    const info = getVerdictInfo(verdictType, lang);
    return (
      <div className={`${info.bg} border ${info.border} rounded-lg p-4 mb-6`}>
        <h2 className={`text-xl font-bold mb-2 ${info.color}`}>
          {info.label} ({entries.length})
        </h2>
        <ul className="divide-y divide-white/10 wide-list">
          {entries.map((entry) => (
            <li key={entry.symbol} className="grid gap-x-6 gap-y-1 py-3.5 md:grid-cols-[1fr_1.618fr]">
              <div>
                <Link href={localePath(lang, `/projects/${entry.id}`)} className="font-medium text-white hover:text-blue-300">
                  {entry.project} <span className="text-gray-500">({entry.symbol})</span>
                </Link>
                <p className="text-sm text-gray-400">
                  {de ? <>&bdquo;{entry.de?.promise ?? entry.promise}&ldquo;</> : <>&ldquo;{entry.promise}&rdquo;</>}
                  <span className="font-mono"> · {entry.date}</span>
                </p>
              </div>
              <p className="text-[15px] text-gray-300">
                {de && entry.de ? entry.de.currentState : entry.currentState}
                {entry.source && (
                  <>
                    {' '}
                    <a href={entry.source} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-blue-400 hover:text-blue-300 underline">
                      {de ? 'Quelle' : 'Source'}
                    </a>
                  </>
                )}
              </p>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">

      <h1 className="text-3xl font-bold mb-2">{de ? 'Roadmap-Verfolgung' : 'Roadmap Tracking'}</h1>
      <p className="text-gray-400 mb-4">
        {de ? 'Angekündigte Roadmaps zur Dezentralisierung im Vergleich mit dem heute beobachtbaren Stand.' : 'Comparing stated decentralization roadmaps against current observable status.'}
      </p>

      <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 mb-8">
        <p className="text-gray-300 text-sm">
          {de ? (
            <>
              <strong>Hintergrund:</strong> &bdquo;Progressive Decentralization&ldquo; (schrittweise Dezentralisierung, geprägt im Januar 2020) beschreibt ein Modell
              in drei Stufen: Projekte starten zentral und geben die Kontrolle mit der Zeit an die Community ab.
              Diese Seite vergleicht angekündigte Zeitpläne mit dem heutigen Stand.
            </>
          ) : (
            <>
              <strong>Context:</strong> &ldquo;Progressive Decentralization&rdquo; (coined January 2020) describes a 3-stage model
              where projects launch centralized, then transition to community control over time.
              This page tracks stated timelines against current status.
            </>
          )}
        </p>
      </div>

      <div className="bg-yellow-900/20 border border-yellow-700/50 rounded-lg p-4 mb-8">
        <p className="text-yellow-200 text-sm">
          {de ? (
            <>
              <strong>Haftungsausschluss:</strong> Diese Seite dokumentiert öffentlich angekündigte Roadmaps und ihren heutigen Stand auf Grundlage
              beobachtbarer Daten. „Frist verstrichen“ heißt: Ein angekündigter Zeitplan ist abgelaufen, ohne dass geliefert wurde. Das ist kein Vorwurf einer Absicht.
              Strukturen von Projekten entwickeln sich weiter. Das ist eine Bildungsanalyse, keine Anlageberatung.{' '}
              <a href="https://github.com/maxim91136/notsodefi" target="_blank" rel="noopener noreferrer" className="underline">
                Korrekturen mit Belegen einreichen
              </a>.
            </>
          ) : (
            <>
              <strong>Disclaimer:</strong> This page documents publicly stated roadmaps and their current status based on
              observable data. &ldquo;Timeline passed&rdquo; indicates a stated timeline has passed without delivery – not accusations of intent.
              Project structures evolve. This is educational analysis, not financial advice.{' '}
              <a href="https://github.com/maxim91136/notsodefi" target="_blank" rel="noopener noreferrer" className="underline">
                Submit corrections with evidence
              </a>.
            </>
          )}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          aria-label={de ? 'Projekt suchen' : 'Search project'}
          placeholder={de ? 'Projekt suchen …' : 'Search project …'}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 min-h-11 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-base sm:text-sm focus:outline-none focus:border-blue-500"
        />
        <select
          aria-label={de ? 'Nach Stand filtern' : 'Filter by verdict'}
          value={verdictFilter}
          onChange={(e) => setVerdictFilter(e.target.value as Verdict | 'all')}
          className="min-h-11 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-base sm:text-sm focus:outline-none focus:border-blue-500"
        >
          <option value="all">{de ? 'Alle Stände' : 'All'}</option>
          <option value="broken">{de ? 'Frist verstrichen' : 'Timeline passed'}</option>
          <option value="pending">{de ? 'In Arbeit' : 'In progress'}</option>
          <option value="delivered">{de ? 'Eingelöst' : 'Delivered'}</option>
          <option value="honest">{de ? 'Kein Versprechen' : 'No promise'}</option>
        </select>
      </div>

      <div className="mb-8 flex gap-3 sm:gap-4">
        {([['pending', pending], ['delivered', delivered], ['honest', honest], ['broken', broken]] as const).filter(([, list]) => list.length > 0).map(([key, list]) => {
          const info = getVerdictInfo(key, lang);
          return (
            <div key={key} className={`${info.bg} border ${info.border} flex-1 rounded-lg p-3 text-center sm:p-4`}>
              <div className={`text-3xl font-bold ${info.color}`}>{list.length}</div>
              <div className="text-sm leading-tight text-gray-400">{info.label}</div>
            </div>
          );
        })}
      </div>

      {renderGroup(broken, 'broken')}
      {renderGroup(pending, 'pending')}
      {renderGroup(delivered, 'delivered')}
      {renderGroup(honest, 'honest')}

      <div className="mt-12 p-8 bg-gray-800/50 border border-gray-700/50 rounded-lg text-center">
        <p className="text-lg md:text-xl font-medium text-gray-300">
          {de ? <>Versprechen sind Aussagen über die Zukunft.<br className="hidden md:block" /> Kennzahlen zeigen die Gegenwart.</> : <>Promises are statements about the future.<br className="hidden md:block" /> Metrics reflect the present.</>}
        </p>
      </div>

      <div className="mt-8 p-6 bg-gray-800/50 rounded-lg">
        <h2 className="text-xl font-bold mb-4">{de ? 'So wird dokumentiert' : 'Documentation Approach'}</h2>
        <ul className="space-y-3 text-gray-300">
          <li className="flex items-start gap-2">
            <span className="text-gray-400">1.</span>
            <span>{de ? <><strong>Angekündigte Zusagen festhalten</strong> – aus offiziellen Quellen</> : <><strong>Record stated commitments</strong> – From official sources</>}</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gray-400">2.</span>
            <span>{de ? <><strong>Zieltermine notieren</strong> – wenn genannt</> : <><strong>Note target dates</strong> – When provided</>}</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gray-400">3.</span>
            <span>{de ? <><strong>Mit dem heutigen Stand vergleichen</strong> – beobachtbare Kennzahlen</> : <><strong>Compare to current state</strong> – Observable metrics</>}</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gray-400">4.</span>
            <span>{de ? <><strong>Stand einordnen</strong> – eingelöst, in Arbeit oder Frist verstrichen</> : <><strong>Categorize status</strong> – Delivered, In Progress, or Timeline Passed</>}</span>
          </li>
        </ul>
      </div>

      <div className="mt-8 p-6 bg-yellow-900/20 border border-yellow-700/50 rounded-lg">
        <h2 className="text-xl font-bold mb-4 text-yellow-400">{de ? 'Häufige Muster' : 'Common Patterns'}</h2>
        <ul className="space-y-2 text-gray-300 text-sm">
          <li>&bull; {de ? '„Wir dezentralisieren, sobald wir skaliert haben“ – Zeitplan prüfen' : <>&ldquo;We will decentralize once we scale&rdquo; – Check timeline</>}</li>
          <li>&bull; {de ? '„Sicherheit braucht vorübergehend Zentralisierung“ – Dauer prüfen' : <>&ldquo;Security requires temporary centralization&rdquo; – Check duration</>}</li>
          <li>&bull; {de ? '„Roadmap zur Dezentralisierung folgt bald“ – Termine prüfen' : <>&ldquo;Decentralization roadmap coming soon&rdquo; – Check dates</>}</li>
          <li>&bull; {de ? '„Governance durch die Community“ + Mehrheit beim Risikokapital – Stimmrechte prüfen' : <>&ldquo;Community governance&rdquo; + VC majority stake – Check voting power</>}</li>
          <li>&bull; {de ? '„Schrittweise Dezentralisierung“ – konkrete Meilensteine prüfen' : <>&ldquo;Progressive decentralization&rdquo; – Check concrete milestones</>}</li>
        </ul>
      </div>

      <div className="mt-8 text-center text-gray-500 text-sm">
        <p>
          {de ? 'Du hast weitere Daten?' : 'Have additional data?'}{' '}
          <a
            href="https://github.com/maxim91136/notsodefi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 underline"
          >
            {de ? 'Schick einen Pull Request' : 'Submit a Pull Request'}
          </a>
        </p>
      </div>
    </div>
  );
}
