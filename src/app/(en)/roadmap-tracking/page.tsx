'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useLang } from '@/components/layout/LangProvider';
import { localePath, type Lang } from '@/lib/i18n';

type Verdict = 'broken' | 'pending' | 'delivered' | 'unrated';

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
  // Wording follows the source of an entry or src/lib/data/evidence
  {
    project: 'Bitcoin',
    id: 'bitcoin',
    symbol: 'BTC',
    de: { promise: 'Elektronisches Bargeld von Teilnehmer zu Teilnehmer', currentState: 'Eingelöst. Keine Firma und keine Stiftung ist Eigentümer; der Gründer zog sich um 2010 zurück.' },
    promise: 'Peer-to-peer electronic cash',
    source: 'https://bitcoin.org/bitcoin.pdf',
    date: '2009',
    currentState: 'Delivered. No company and no foundation owns the project; the founder left around 2010.',
    verdict: 'delivered',
  },
  {
    project: 'Monero',
    id: 'monero',
    symbol: 'XMR',
    de: { promise: 'Private, dezentrale Kryptowährung', currentState: 'Eingelöst. Keine Firma und keine Stiftung; bezahlt wird die Arbeit aus öffentlichen Spenden.' },
    promise: 'Private, decentralized cryptocurrency',
    source: 'https://www.getmonero.org/',
    date: '2014',
    currentState: 'Delivered. No company and no foundation; work is paid through public donations.',
    verdict: 'delivered',
  },
  {
    project: 'Litecoin',
    id: 'litecoin',
    symbol: 'LTC',
    de: { promise: 'Eine leichtere Version von Bitcoin', currentState: 'Kein Premine. Keine Firma ist Eigentümer des Netzes; die Litecoin Foundation unterstützt es, hat aber keine Macht über das Protokoll.' },
    promise: 'A lite version of Bitcoin',
    source: 'https://bitcointalk.org/index.php?topic=47417.0',
    date: '2011',
    currentState: 'No premine. No company owns the network; the Litecoin Foundation supports it but has no power over the protocol.',
    verdict: 'delivered',
  },
  {
    project: 'Dogecoin',
    id: 'dogecoin',
    symbol: 'DOGE',
    de: { promise: 'Eine Währung des Volkes, für das Volk', currentState: 'Kein Premine. Die Gründer gingen früh, keine Firma ist Eigentümer des Netzes; die Dogecoin Foundation unterstützt es, betreibt es aber nicht.' },
    promise: 'A currency of the people, for the people',
    source: 'https://dogecoin.com/dogepedia/articles/what-is-dogecoin/',
    date: '2013',
    currentState: 'No premine. The founders left early and no company owns the network; the Dogecoin Foundation supports it but does not run it.',
    verdict: 'delivered',
  },
  {
    project: 'Bitcoin Cash',
    id: 'bitcoincash',
    symbol: 'BCH',
    de: { promise: 'Besseres Geld für die Welt', currentState: 'Übernahm 2017 den Kontostand von Bitcoin. Mehrere unabhängige Teams, keines hat das Sagen.' },
    promise: 'Better money for the world',
    source: 'https://bitcoincash.org/',
    date: '2017',
    currentState: 'Took over Bitcoin’s ledger in 2017. Several independent teams, none in charge.',
    verdict: 'delivered',
  },
  {
    project: 'Kaspa',
    id: 'kaspa',
    symbol: 'KAS',
    de: { promise: 'Proof-of-Work mit fairem Start', currentState: 'Die Quellen widersprechen sich: Ein Beitrag unter dem Namen Kaspa nennt den Start fair, der Gründer schrieb im Dezember 2020, vor dem Start: „Kaspa is neither attempting nor pretending to be a fair launch coin.“ Kein Premine; die von Investoren finanzierte Firma DAGlabs schürfte nach dem Start laut Kaspa-Wiki bis zu 3 % der maximalen Menge.' },
    promise: 'Fair launch PoW',
    source: 'https://hashdag.medium.com/in-which-i-love-my-truly-truly-fair-60e74cbaaf7b',
    date: '2021',
    currentState: 'Sources differ: an article published under Kaspa’s name calls the launch fair, while the founder wrote in December 2020, before the start: “Kaspa is neither attempting nor pretending to be a fair launch coin.” No premine; DAGlabs, funded by investors, mined up to 3% of the maximum supply after the start, according to the Kaspa wiki.',
    verdict: 'unrated',
  },
  {
    project: 'Ethereum Classic',
    id: 'etc',
    symbol: 'ETC',
    de: { promise: 'Die ursprüngliche Ethereum-Chain, weitergeführt', currentState: 'Führt die ursprüngliche Chain nach dem DAO-Fork weiter. Mehrere kleine Organisationen unterstützen das Netz, keine hat das Sagen.' },
    promise: 'The original Ethereum chain, continued',
    source: 'https://ethereumclassic.org/why-classic/genesis',
    date: '2016',
    currentState: 'Continues the original chain after the DAO fork. Several small organizations support the network, none of them is in charge.',
    verdict: 'delivered',
  },
  {
    project: 'Ethereum',
    id: 'ethereum',
    symbol: 'ETH',
    de: { promise: 'Weltcomputer', currentState: 'Nicht bewertet. Die Ethereum Foundation finanziert Forschung und stimmt Upgrades ab; nach eigener Aussage ist sie weder Eigentümer noch Herrscher und kann Protokolländerungen nicht erzwingen.' },
    promise: 'The World Computer',
    source: 'https://ethereum.org/foundation/mandate/',
    date: '2015',
    currentState: 'Not rated. The Ethereum Foundation funds research and coordinates upgrades; by its own account it is neither owner nor ruler and cannot force protocol changes.',
    verdict: 'unrated',
  },
];

const VERDICT_DE: Record<string, string> = { 'Timeline passed': 'Frist verstrichen', 'In progress': 'In Arbeit', Delivered: 'Eingelöst', 'Not rated': 'Nicht bewertet' };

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
    default:
      return { label: 'Not rated', color: 'text-gray-400', bg: 'bg-gray-800/50', border: 'border-gray-700/50' };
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
  const unrated = filteredData.filter(p => p.verdict === 'unrated');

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
        {de ? 'Womit jedes Netz angetreten ist, mit Quelle, und wie es heute steht.' : 'What each network set out to be, with its source, and how it stands today.'}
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
          <option value="unrated">{de ? 'Nicht bewertet' : 'Not rated'}</option>
        </select>
      </div>

      <div className="mb-8 flex gap-3 sm:gap-4">
        {([['pending', pending], ['delivered', delivered], ['unrated', unrated], ['broken', broken]] as const).filter(([, list]) => list.length > 0).map(([key, list]) => {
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
      {renderGroup(unrated, 'unrated')}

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
            <span>{de ? <><strong>Stand einordnen</strong> – eingelöst, in Arbeit, Frist verstrichen oder nicht bewertet</> : <><strong>Categorize status</strong> – Delivered, In Progress, Timeline Passed, or Not Rated</>}</span>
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
