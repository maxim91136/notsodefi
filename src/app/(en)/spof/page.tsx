'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { projects } from '@/lib/data/projects';
import { useLang } from '@/components/layout/LangProvider';
import { localePath, type Lang } from '@/lib/i18n';
import { ratings } from '@/lib/data/ranges';
import { fmtRange, mid } from '@/lib/range-format';
import { ModelStatus } from '@/components/scores/ModelStatus';
import type { Rated } from '@/lib/framework/range';

const DE: Record<string, string> = {
  'No single party can stop it': 'Niemand kann es allein anhalten',
  'Small developer team': 'Kleines Entwicklerteam',
  'Open source: others can continue the code': 'Open Source: Andere können den Code weiterführen',
  'Small community': 'Kleine Community',
  'Keeps running, with less development': 'Läuft weiter, mit weniger Entwicklung',
  'Foundation and founder (informal influence)': 'Stiftung und Gründer (informeller Einfluss)',
  'Keeps running, coordination gets harder': 'Läuft weiter, Abstimmung wird schwieriger',
};

type SPOFType = 'none' | 'dependency' | 'influence';

interface SPOFData {
  symbol: string;
  spofType: SPOFType;
  element: string;
  scenario: string;
}

interface SPOFEntry extends SPOFData {
  id: string;
  project: string;
  range: Rated;
}

const NO_SPOF = 'No single party can stop it';

// SPOF-specific data only - scores come from projects dynamically
const spofDataRaw: SPOFData[] = [
  // No single point of failure identified
  { symbol: 'BTC', spofType: 'none', element: '–', scenario: NO_SPOF },
  { symbol: 'XMR', spofType: 'none', element: '–', scenario: NO_SPOF },
  { symbol: 'DOGE', spofType: 'none', element: '–', scenario: NO_SPOF },
  { symbol: 'BCH', spofType: 'none', element: '–', scenario: NO_SPOF },
  { symbol: 'LTC', spofType: 'none', element: '–', scenario: NO_SPOF },

  // Limited dependency
  { symbol: 'KAS', spofType: 'dependency', element: 'Small developer team', scenario: 'Open source: others can continue the code' },
  { symbol: 'ETC', spofType: 'dependency', element: 'Small community', scenario: 'Keeps running, with less development' },
  { symbol: 'ETH', spofType: 'influence', element: 'Foundation and founder (informal influence)', scenario: 'Keeps running, coordination gets harder' },
];

// Build lookup map from projects
const projectMap = new Map(projects.map(p => [p.symbol, p]));

// Merge SPOF data with dynamic scores from projects
const spofData: SPOFEntry[] = spofDataRaw
  .map(data => {
    const project = projectMap.get(data.symbol);
    if (!project) return null;
    return {
      ...data,
      id: project.id,
      project: project.name,
      range: ratings()[project.id],
    };
  })
  .filter((entry): entry is SPOFEntry => entry !== null);

const getTierInfo = (entry: SPOFEntry, lang: Lang = 'en') => {
  const de = lang === 'de';
  if (entry.spofType === 'none') {
    return { tier: 'none', label: de ? 'Kein einzelner Ausfallpunkt erkannt' : 'No SPOF Identified', color: 'text-green-400', bg: 'bg-green-900/20', border: 'border-green-700/50', icon: '○' };
  }
  return { tier: 'limited', label: de ? 'Begrenzte Abhängigkeit' : 'Limited Dependency', color: 'text-yellow-400', bg: 'bg-yellow-900/20', border: 'border-yellow-700/50', icon: '△' };
};

const getSpofTypeLabel = (type: SPOFType, lang: Lang = 'en') => {
  switch (type) {
    case 'none': return lang === 'de' ? 'Keiner erkannt' : 'None identified';
    case 'dependency': return lang === 'de' ? 'Abhängigkeit' : 'Dependency';
    case 'influence': return lang === 'de' ? 'Einfluss' : 'Influence';
    default: return type;
  }
};

export default function SPOFPage() {
  const lang = useLang();
  const de = lang === 'de';
  const tx = (s: string) => (de ? DE[s] ?? s : s);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<SPOFType | 'all'>('all');

  const filteredData = useMemo(() => {
    return spofData.filter(entry => {
      const matchesSearch = search === '' ||
        entry.project.toLowerCase().includes(search.toLowerCase()) ||
        entry.symbol.toLowerCase().includes(search.toLowerCase());
      const matchesType = typeFilter === 'all' || entry.spofType === typeFilter;
      return matchesSearch && matchesType;
    });
  }, [search, typeFilter]);

  const byScoreDesc = (a: SPOFEntry, b: SPOFEntry) => mid(b.range) - mid(a.range);
  const independent = filteredData.filter(e => getTierInfo(e, lang).tier === 'none').sort(byScoreDesc);
  const limited = filteredData.filter(e => getTierInfo(e, lang).tier === 'limited').sort(byScoreDesc);

  const renderTable = (entries: SPOFEntry[], tierInfo: ReturnType<typeof getTierInfo>) => (
    <div className={`${tierInfo.bg} border ${tierInfo.border} rounded-lg p-4 mb-6`}>
      <h2 className={`text-xl font-bold mb-4 ${tierInfo.color}`}>
        {tierInfo.icon} {tierInfo.label} ({entries.length})
      </h2>
      <ul className="sm:hidden space-y-3 wide-list">
        {entries.map((entry) => (
          <li key={entry.symbol} className="rounded-md border border-white/10 bg-black/20 p-3">
            <div className="flex items-baseline justify-between gap-3">
              <Link href={localePath(lang, `/projects/${entry.id}`)} className="font-medium hover:text-blue-400">
                {entry.project} <span className="text-gray-500">({entry.symbol})</span>
              </Link>
              <span className="font-mono">{fmtRange(lang, entry.range)}</span>
            </div>
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
              <dt className="text-gray-500">{de ? 'Ausfallpunkt' : 'SPOF type'}</dt>
              <dd>{getSpofTypeLabel(entry.spofType, lang)}</dd>
              {entry.element !== '–' && (
                <>
                  <dt className="text-gray-500">{de ? 'Abhängigkeit' : 'Dependency'}</dt>
                  <dd className="text-gray-300">{tx(entry.element)}</dd>
                </>
              )}
              <dt className="text-gray-500">{de ? 'Szenario' : 'Scenario'}</dt>
              <dd className="text-gray-400">{tx(entry.scenario)}</dd>
            </dl>
          </li>
        ))}
      </ul>
      <div className="hidden sm:block overflow-x-auto" tabIndex={0} role="region" aria-label={`${tierInfo.label}, ${de ? 'Tabelle' : 'table'}`}>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="text-left py-2 px-2 text-gray-400">{de ? 'Projekt' : 'Project'}</th>
              <th className="text-left py-2 px-2 text-gray-400">{de ? 'Dreier-DeFi-Score' : 'Dreier DeFi Score'}</th>
              <th className="text-left py-2 px-2 text-gray-400">{de ? 'Art des Ausfallpunkts' : 'SPOF Type'}</th>
              <th className="text-left py-2 px-2 text-gray-400">{de ? 'Wichtigste Abhängigkeit' : 'Primary Dependency'}</th>
              <th className="text-left py-2 px-2 text-gray-400">{de ? 'Szenario bei Ausfall' : 'Dependency Scenario'}</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry.symbol} className="border-b border-gray-800/50 hover:bg-white/5">
                <td className="py-2 px-2">
                  <Link href={localePath(lang, `/projects/${entry.id}`)} className="hover:text-blue-400">
                    <span className="font-medium">{entry.project}</span>
                    <span className="text-gray-500 ml-1">({entry.symbol})</span>
                  </Link>
                </td>
                <td className="py-2 px-2 font-mono">{fmtRange(lang, entry.range)}</td>
                <td className="py-2 px-2">
                  <span className={`px-2 py-0.5 rounded text-xs ${
                    entry.spofType === 'none' ? 'bg-green-900/50 text-green-400' :
                    'bg-purple-900/50 text-purple-400'
                  }`}>
                    {getSpofTypeLabel(entry.spofType, lang)}
                  </span>
                </td>
                <td className="py-2 px-2 text-gray-300">{tx(entry.element)}</td>
                <td className="py-2 px-2 text-gray-400">{tx(entry.scenario)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">

      <h1 className="text-3xl font-bold mb-2">{de ? 'Analyse einzelner Ausfallpunkte' : 'Single Point of Failure Analysis'}</h1>
      <ModelStatus lang={lang} className="mb-4" />
      <p className="text-gray-400 mb-4">
        {de ? 'Hängt ein Netz an einer einzelnen Person, Firma oder Stelle? Was passiert, wenn sie wegfällt?' : 'Does a network depend on a single person, company or body? What happens if that one is gone?'}
      </p>

      <div className="bg-yellow-900/20 border border-yellow-700/50 rounded-lg p-4 mb-8">
        <p className="text-yellow-200 text-sm">
          {de ? (
            <>
              <strong>Haftungsausschluss:</strong> Diese Analyse beruht auf öffentlich verfügbaren Daten und Dokumentationen.
              Sie dient nur zu Bildungszwecken und ist keine Anlageberatung.
              Alle Einschätzungen sind das Ergebnis der Methodik auf Grundlage beobachtbarer Daten, keine Beschuldigungen.
              Strukturen von Projekten können sich ändern. <a href="https://github.com/maxim91136/notsodefi" target="_blank" rel="noopener noreferrer" className="underline">Korrekturen mit Belegen einreichen</a>.
            </>
          ) : (
            <>
              <strong>Disclaimer:</strong> This analysis is based on publicly available data and documentation.
              It is provided for educational purposes only and does not constitute financial advice.
              All assessments are the output of the methodology based on observable data, not accusations.
              Project structures may change. <a href="https://github.com/maxim91136/notsodefi" target="_blank" rel="noopener noreferrer" className="underline">Submit corrections with evidence</a>.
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
          aria-label={de ? 'Nach Art filtern' : 'Filter by type'}
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as SPOFType | 'all')}
          className="min-h-11 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-base sm:text-sm focus:outline-none focus:border-blue-500"
        >
          <option value="all">{de ? 'Alle Arten' : 'All Types'}</option>
          <option value="none">{de ? 'Keiner' : 'None'}</option>
          <option value="dependency">{de ? 'Abhängigkeit' : 'Dependency'}</option>
          <option value="influence">{de ? 'Einfluss' : 'Influence'}</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-green-900/20 border border-green-700/50 rounded-lg p-4 text-center">
          <div className="text-3xl font-bold text-green-400">{independent.length}</div>
          <div className="text-sm text-gray-400">{de ? 'Kein Ausfallpunkt' : 'No SPOF'}</div>
        </div>
        <div className="bg-yellow-900/20 border border-yellow-700/50 rounded-lg p-4 text-center">
          <div className="text-3xl font-bold text-yellow-400">{limited.length}</div>
          <div className="text-sm text-gray-400">{de ? 'Begrenzt' : 'Limited'}</div>
        </div>
      </div>

      {renderTable(independent, { tier: 'none', label: de ? 'Kein einzelner Ausfallpunkt erkannt' : 'No SPOF Identified', color: 'text-green-400', bg: 'bg-green-900/20', border: 'border-green-700/50', icon: '○' })}
      {renderTable(limited, { tier: 'limited', label: de ? 'Begrenzte Abhängigkeit' : 'Limited Dependency', color: 'text-yellow-400', bg: 'bg-yellow-900/20', border: 'border-yellow-700/50', icon: '△' })}

      <div className="mt-12 p-8 bg-gray-800/50 border border-gray-700 rounded-lg">
        <h2 className="text-xl font-bold mb-4">{de ? 'Kriterien der Einordnung' : 'Classification Criteria'}</h2>
        <p className="text-gray-300 mb-4">
          {de ? (
            <>
              <span className="text-green-400 font-bold">{independent.length} von {spofData.length} Projekten</span> zeigen nach den vorliegenden Daten keinen erkennbaren einzelnen Ausfallpunkt.
              Häufige Merkmale:
            </>
          ) : (
            <>
              <span className="text-green-400 font-bold">{independent.length} of {spofData.length} projects</span> show no identifiable single point of failure based on available data.
              Common characteristics observed:
            </>
          )}
        </p>
        <ul className="space-y-2 text-gray-300">
          <li className="flex items-start gap-2">
            <span className="text-gray-400">1.</span>
            <span>{de ? <><strong>Proof-of-Work-Konsens</strong> – Teilnahme ohne Erlaubnis</> : <><strong>Proof of Work consensus</strong> – Permissionless participation</>}</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gray-400">2.</span>
            <span>{de ? <><strong>Kein Premine, keine Zuteilung an Insider</strong> – offene Verteilung</> : <><strong>No premine or insider allocation</strong> – Open distribution</>}</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gray-400">3.</span>
            <span>{de ? <><strong>Keine zentrale Möglichkeit zum Anhalten</strong> – keine Admin-Rechte</> : <><strong>No centralized halt capability</strong> – No admin controls</>}</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gray-400">4.</span>
            <span>{de ? <><strong>Offener Quellcode</strong> – andere können weitermachen, wenn ein Team aufhört. Wie viele unabhängige Programme es wirklich gibt, zeigt Kriterium A3</> : <><strong>Open source code</strong> – others can carry on if a team stops. How many independent implementations really exist is shown by criterion A3</>}</span>
          </li>
        </ul>
      </div>

      <div className="mt-8 text-center text-gray-500 text-sm">
        <p>
          {de ? 'Du siehst eine Einschätzung anders?' : 'Disagree with an assessment?'}{' '}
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
