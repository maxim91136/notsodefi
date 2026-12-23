'use client';

import { createPortal } from 'react-dom';
import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Project, ConsensusType, ProjectCategory } from '@/lib/framework';
import { scoreGlow } from '@/components/ui/ScoreRing';
import { useLang } from '@/components/layout/LangProvider';
import { fmt1, localePath } from '@/lib/i18n';

interface ProjectTableProps {
  projects: Project[];
}

const CHIP = 'border border-[#e8b85a]/30 bg-[#e8b85a]/[0.06] text-[#e8c477]';

const CONSENSUS_LABELS: Record<ConsensusType, { label: string; color: string }> = {
  pow: { label: 'PoW', color: CHIP },
  pos: { label: 'PoS', color: CHIP },
  npos: { label: 'NPoS', color: CHIP },
  dpos: { label: 'DPoS', color: CHIP },
  hybrid: { label: 'Hybrid', color: CHIP },
  federated: { label: 'Federated', color: CHIP },
};

const CATEGORY_LABELS: Record<ProjectCategory, { label: string; color: string }> = {
  L1: { label: 'L1', color: CHIP },
  L2: { label: 'L2', color: CHIP },
  DEX: { label: 'DEX', color: CHIP },
  Lending: { label: 'Lending', color: CHIP },
  Oracle: { label: 'Oracle', color: CHIP },
  Stablecoin: { label: 'Stable', color: CHIP },
  Infrastructure: { label: 'Infra', color: CHIP },
};

// Get unique values that exist in projects
function getAvailableFilters(projects: Project[]) {
  const categories = new Set<ProjectCategory>();
  const consensusTypes = new Set<ConsensusType>();

  for (const p of projects) {
    categories.add(p.category);
    consensusTypes.add(p.consensusType);
  }

  return {
    categories: Array.from(categories),
    consensusTypes: Array.from(consensusTypes),
  };
}

type SortField = 'rank' | 'name' | 'total' | 'chain' | 'control' | 'fairness';
type SortDir = 'asc' | 'desc';

function SortIcon({ field, sortField, sortDir }: { field: SortField; sortField: SortField; sortDir: SortDir }) {
  if (sortField !== field) return <span className="text-white/20 ml-1">↕</span>;
  return <span className="ml-1">{sortDir === 'asc' ? '↑' : '↓'}</span>;
}

export function ProjectTable({ projects }: ProjectTableProps) {
  const router = useRouter();
  const lang = useLang();
  const de = lang === 'de';
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('rank');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [selectedCategories, setSelectedCategories] = useState<Set<ProjectCategory>>(new Set());
  const [selectedConsensus, setSelectedConsensus] = useState<Set<ConsensusType>>(new Set());
  const [compareIds, setCompareIds] = useState<Set<string>>(new Set());

  const { categories: availableCategories, consensusTypes: availableConsensus } = useMemo(
    () => getAvailableFilters(projects),
    [projects]
  );

  // Pre-compute global ranks (before any filtering)
  const globalRanks = useMemo(() => {
    const ranks = new Map<string, number>();
    projects.forEach((p, idx) => ranks.set(p.id, idx + 1));
    return ranks;
  }, [projects]);

  const filteredAndSortedProjects = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    const filtered = projects.filter((p) => {
      const searchMatch = !query ||
        p.name.toLowerCase().includes(query) ||
        (p.symbol && p.symbol.toLowerCase().includes(query));
      const categoryMatch = selectedCategories.size === 0 || selectedCategories.has(p.category);
      const consensusMatch = selectedConsensus.size === 0 || selectedConsensus.has(p.consensusType);
      return searchMatch && categoryMatch && consensusMatch;
    });

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      switch (sortField) {
        case 'rank':
          cmp = (globalRanks.get(a.id) || 0) - (globalRanks.get(b.id) || 0);
          break;
        case 'name':
          cmp = a.name.localeCompare(b.name);
          break;
        case 'total':
          cmp = a.scores.totalScore - b.scores.totalScore;
          break;
        case 'chain':
          cmp = a.scores.chainScore - b.scores.chainScore;
          break;
        case 'control':
          cmp = a.scores.controlScore - b.scores.controlScore;
          break;
        case 'fairness':
          cmp = a.scores.fairnessScore - b.scores.fairnessScore;
          break;
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [projects, searchQuery, selectedCategories, selectedConsensus, sortField, sortDir, globalRanks]);

  const toggleCategory = (cat: ProjectCategory) => {
    setSelectedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) {
        next.delete(cat);
      } else {
        next.add(cat);
      }
      return next;
    });
  };

  const toggleConsensus = (cons: ConsensusType) => {
    setSelectedConsensus((prev) => {
      const next = new Set(prev);
      if (next.has(cons)) {
        next.delete(cons);
      } else {
        next.add(cons);
      }
      return next;
    });
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategories(new Set());
    setSelectedConsensus(new Set());
    setSortField('rank');
    setSortDir('asc');
  };

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir(field === 'name' || field === 'rank' ? 'asc' : 'desc');
    }
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else if (next.size < 3) {
        next.add(id);
      }
      return next;
    });
  };

  const compareProjects = useMemo(
    () => projects.filter((p) => compareIds.has(p.id)),
    [projects, compareIds]
  );

  const hasFilters = searchQuery.length > 0 || selectedCategories.size > 0 || selectedConsensus.size > 0 || sortField !== 'rank';

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <h2 className="font-semibold text-white">{de ? 'Alle Projekte' : 'All Projects'}</h2>
        </div>
        <span className="text-sm text-white/50">
          {filteredAndSortedProjects.length === projects.length
            ? `${projects.length} ${de ? 'Projekte' : 'projects'}`
            : de ? `${filteredAndSortedProjects.length} von ${projects.length} Projekten` : `${filteredAndSortedProjects.length} of ${projects.length} projects`}
        </span>
      </div>

      {/* Filter Bar */}
      <div className="m-4 p-3 bg-white/5 rounded-lg border border-white/10">
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4">
          {/* Search + Count row on mobile */}
          <div className="flex items-center justify-between sm:justify-start gap-2">
            <input
              type="text"
              aria-label={de ? 'Projekt suchen' : 'Search projects'}
              placeholder={de ? 'Suchen …' : 'Search …'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 sm:flex-none w-full sm:w-40 px-3 py-2 sm:py-1 text-sm bg-white/5 border border-white/10 rounded text-white placeholder-white/30 focus:outline-none focus:border-white/30"
            />
            <div className="flex items-center gap-2 sm:hidden">
              <span className="text-xs text-white/40">
                {filteredAndSortedProjects.length}/{projects.length}
              </span>
              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className="px-2 py-1 rounded text-xs font-medium bg-red-500/20 text-red-400"
                >
                  {de ? 'Zurücksetzen' : 'Clear'}
                </button>
              )}
            </div>
          </div>

          {/* Category Filters: only when there is something to choose */}
          {availableCategories.length > 1 && <div className="flex items-center gap-2">
            <span className="text-xs text-white/40 uppercase tracking-wider min-w-20 mr-1 sm:min-w-0">{de ? 'Kategorie' : 'Category'}:</span>
            <div className="flex flex-wrap gap-1">
              {availableCategories.map((cat) => {
                const { label, color } = CATEGORY_LABELS[cat];
                const isSelected = selectedCategories.has(cat);
                return (
                  <button
                    key={cat}
                    onClick={() => toggleCategory(cat)}
                    className={`px-2.5 py-1.5 sm:px-2 sm:py-1 rounded text-xs font-medium transition-all ${
                      isSelected
                        ? `${color} ring-1 ring-white/30`
                        : 'bg-white/5 text-white/40 hover:bg-white/10 hover:text-white/60'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>}

          {/* Consensus Filters */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/40 uppercase tracking-wider min-w-20 mr-1 sm:min-w-0">{de ? 'Konsens' : 'Consensus'}:</span>
            <div className="flex flex-wrap gap-1">
              {availableConsensus.map((cons) => {
                const { label, color } = CONSENSUS_LABELS[cons];
                const isSelected = selectedConsensus.has(cons);
                return (
                  <button
                    key={cons}
                    onClick={() => toggleConsensus(cons)}
                    className={`px-2.5 py-1.5 sm:px-2 sm:py-1 rounded text-xs font-medium transition-all ${
                      isSelected
                        ? `${color} ring-1 ring-white/30`
                        : 'bg-white/5 text-white/40 hover:bg-white/10 hover:text-white/60'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clear & Count - Desktop only */}
          <div className="hidden sm:flex items-center gap-2 ml-auto">
            <span className="text-xs text-white/40">
              {filteredAndSortedProjects.length} / {projects.length}
            </span>
            {hasFilters && (
              <button
                onClick={clearFilters}
                className="px-2 py-1 rounded text-xs font-medium bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
              >
                {de ? 'Zurücksetzen' : 'Clear'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Card View */}
      <div className={`sm:hidden px-4 pb-4 space-y-2 ${compareIds.size > 0 ? 'pb-56' : ''}`}>
        {filteredAndSortedProjects.map((project) => {
          const consensus = CONSENSUS_LABELS[project.consensusType];
          const category = CATEGORY_LABELS[project.category];
          const globalRank = globalRanks.get(project.id) || 0;
          const isFirst = globalRank === 1;
          const isComparing = compareIds.has(project.id);
          return (
            <div
              key={project.id}
              onClick={() => router.push(localePath(lang, `/projects/${project.id}`))}
              className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                isFirst
                  ? 'bg-yellow-500/5 border-yellow-500/30'
                  : isComparing
                  ? 'bg-blue-500/10 border-blue-500/30'
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isComparing}
                    onChange={() => toggleCompare(project.id)}
                    disabled={!isComparing && compareIds.size >= 3}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={de ? `${project.name} vergleichen` : `Compare ${project.name}`}
                    className="w-4 h-4 rounded border-white/30 bg-white/5 accent-[#e8b85a] focus:ring-0 cursor-pointer disabled:opacity-30"
                  />
                  <span
                    className={`font-mono text-sm ${isFirst ? 'text-[#e8b85a] font-bold' : 'text-white/40'}`}
                  >
                    #{globalRank}
                  </span>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-medium text-white">{project.name}</span>
                      {project.scores.killSwitchActive && (
                        <span className="text-red-500 text-xs">⚠️</span>
                      )}
                    </div>
                    {project.symbol && (
                      <span className="text-xs text-white/40">{project.symbol}</span>
                    )}
                  </div>
                </div>
                <span
                  style={{ color: scoreGlow(project.scores.totalScore) }} className="font-display text-[26px] leading-none"
                >
                  {fmt1(lang, project.scores.totalScore)}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${category.color}`}>
                  {category.label}
                </span>
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${consensus.color}`}>
                  {consensus.label}
                </span>
              </div>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/10 text-xs text-white/50">
                <div className="flex gap-3">
                  <span>Chain: <span className="text-[#e8c477]">{fmt1(lang, project.scores.chainScore)}</span></span>
                  <span>Control: <span className="text-[#e8c477]">{fmt1(lang, project.scores.controlScore)}</span></span>
                  <span>Fairness: <span className="text-[#e8c477]">{fmt1(lang, project.scores.fairnessScore)}</span></span>
                </div>
                <span className="text-white/30">→</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop Table View */}
      <div className={`hidden sm:block overflow-x-auto relative z-0 ${compareIds.size > 0 ? 'pb-56' : ''}`}>
      <table className="w-full">
        <thead className="sticky top-0 bg-[#15100b] z-10 font-mono [&_th]:text-[11px] [&_th]:uppercase [&_th]:tracking-[0.08em] [&_th]:whitespace-nowrap">
          <tr className="border-b border-white/10">
            <th className="w-8 py-3 px-2" aria-label={de ? 'Spalte zum Vergleichen: bis zu 3 Projekte auswählen' : 'Compare column - select up to 3 projects'}>
              <span
                className="text-white/30 text-xs"
                title={de ? 'Bis zu 3 Projekte vergleichen' : 'Compare up to 3 projects'}
              >
                ⚖<span className="sr-only"> {de ? 'Vergleichen' : 'Compare'}</span>
              </span>
            </th>
            <th
              className="text-center py-3 px-2 sm:px-4 text-sm font-medium text-white/50 w-10 sm:w-12"
              aria-sort={sortField === 'rank' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}>
              <button type="button" onClick={() => toggleSort('rank')} className="inline-flex min-h-6 items-center uppercase tracking-[inherit] hover:text-white">
                #<SortIcon field="rank" sortField={sortField} sortDir={sortDir} />
              </button>
            </th>
            <th
              className="text-left py-3 px-2 sm:px-4 text-sm font-medium text-white/50"
              aria-sort={sortField === 'name' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}>
              <button type="button" onClick={() => toggleSort('name')} className="inline-flex min-h-6 items-center uppercase tracking-[inherit] hover:text-white">
                {de ? 'Projekt' : 'Project'}<SortIcon field="name" sortField={sortField} sortDir={sortDir} />
              </button>
            </th>
            <th className="text-center py-3 px-2 sm:px-4 text-sm font-medium text-white/50">
              {de ? 'Kategorie' : 'Category'}
            </th>
            <th className="hidden md:table-cell text-center py-3 px-4 text-sm font-medium text-white/50">
              {de ? 'Konsens' : 'Consensus'}
            </th>
            <th
              className="text-center py-3 px-2 sm:px-4 text-sm font-medium text-white/50"
              aria-sort={sortField === 'total' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
              title={de ? 'Dreier-DeFi-Score: Chain 40 % + Control 40 % + Fairness 20 %' : 'Dreier DeFi Score: Chain 40% + Control 40% + Fairness 20%'}>
              <button type="button" onClick={() => toggleSort('total')} className="inline-flex min-h-6 items-center uppercase tracking-[inherit] hover:text-white">
                {de ? 'Dreier-DeFi-Score' : 'Dreier DeFi Score'}<SortIcon field="total" sortField={sortField} sortDir={sortDir} />
              </button>
            </th>
            <th
              className="hidden lg:table-cell text-center py-3 px-4 text-sm font-medium text-white/50"
              aria-sort={sortField === 'chain' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
              title={de ? 'Technische Dezentralisierung (40 %): Nakamoto-Koeffizient, Stake-Konzentration, Client-Vielfalt, Infrastruktur' : 'Technical Decentralization (40%): Nakamoto Coefficient, Stake Concentration, Client Diversity, Infrastructure'}>
              <button type="button" onClick={() => toggleSort('chain')} className="inline-flex min-h-6 items-center uppercase tracking-[inherit] hover:text-white">
                Chain<SortIcon field="chain" sortField={sortField} sortDir={sortDir} />
              </button>
            </th>
            <th
              className="hidden lg:table-cell text-center py-3 px-4 text-sm font-medium text-white/50"
              aria-sort={sortField === 'control' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
              title={de ? 'Dezentralisierung der Kontrolle (40 %): Einfluss von Organisationen, Codekontrolle, Marke, Treasury, Kill-Switch' : 'Governance Decentralization (40%): Org Influence, Code Control, Brand, Treasury, Kill Switch'}>
              <button type="button" onClick={() => toggleSort('control')} className="inline-flex min-h-6 items-center uppercase tracking-[inherit] hover:text-white">
                Control<SortIcon field="control" sortField={sortField} sortDir={sortDir} />
              </button>
            </th>
            <th
              className="hidden lg:table-cell text-center py-3 px-4 text-sm font-medium text-white/50"
              aria-sort={sortField === 'fairness' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
              title={de ? 'Fairness der Token-Verteilung (20 %): Insider-Anteile, Zugang zur Governance' : 'Token Distribution Fairness (20%): Insider Allocation, Governance Accessibility'}>
              <button type="button" onClick={() => toggleSort('fairness')} className="inline-flex min-h-6 items-center uppercase tracking-[inherit] hover:text-white">
                Fairness<SortIcon field="fairness" sortField={sortField} sortDir={sortDir} />
              </button>
            </th>
            <td className="w-6 sm:w-8"></td>
          </tr>
        </thead>
        <tbody>
          {filteredAndSortedProjects.map((project) => {
            const consensus = CONSENSUS_LABELS[project.consensusType];
            const category = CATEGORY_LABELS[project.category];
            const globalRank = globalRanks.get(project.id) || 0;
            const isFirst = globalRank === 1;
            return (
            <tr
              key={project.id}
              onClick={() => router.push(localePath(lang, `/projects/${project.id}`))}
              className={`border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group ${
                isFirst ? 'bg-[#e8b85a]/[0.05]' : ''
              } ${compareIds.has(project.id) ? 'bg-[#e8b85a]/10' : ''}`}
            >
              <td className="py-3 sm:py-4 px-2 text-center" onClick={(e) => e.stopPropagation()}>
                <input
                  type="checkbox"
                  checked={compareIds.has(project.id)}
                  onChange={() => toggleCompare(project.id)}
                  disabled={!compareIds.has(project.id) && compareIds.size >= 3}
                  aria-label={de ? `${project.name} vergleichen` : `Compare ${project.name}`}
                  className="w-4 h-4 rounded border-white/30 bg-white/5 accent-[#e8b85a] focus:ring-0 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                />
              </td>
              <td className="py-3 sm:py-4 px-2 sm:px-4 text-center">
                <span className={`font-mono ${isFirst ? 'text-[#e8b85a] font-bold' : 'text-white/45'}`}>
                  {globalRank}
                </span>
              </td>
              <td className="py-3 sm:py-4 px-2 sm:px-4">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="font-display text-white text-[20px] sm:text-[24px] leading-none">{project.name}</span>
                  {project.symbol && (
                    <span className="text-xs sm:text-sm text-white/40 hidden sm:inline">{project.symbol}</span>
                  )}
                  {project.scores.killSwitchActive && (
                    <span className="text-red-500 text-xs" title={de ? 'Kill-Switch aktiv: Dreier-DeFi-Score auf 1,0 begrenzt' : 'Kill switch active: Dreier DeFi Score capped at 1.0'}>⚠️</span>
                  )}
                </div>
              </td>
              <td className="py-3 sm:py-4 px-2 sm:px-4 text-center">
                <span className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-xs font-medium ${category.color}`}>
                  {category.label}
                </span>
              </td>
              <td className="hidden md:table-cell py-4 px-4 text-center">
                <span className={`px-2 py-1 rounded text-xs font-medium ${consensus.color}`}>
                  {consensus.label}
                </span>
              </td>
              <td className="py-3 sm:py-4 px-2 sm:px-4 text-center">
                <span
                  style={{ color: scoreGlow(project.scores.totalScore) }}
                  className="font-display cursor-help text-[24px] sm:text-[30px] leading-none"
                  title={`${fmt1(lang, project.scores.chainScore)}×40% + ${fmt1(lang, project.scores.controlScore)}×40% + ${fmt1(lang, project.scores.fairnessScore)}×20%${project.scores.killSwitchActive ? (de ? ' (auf 1,0 begrenzt)' : ' (capped at 1.0)') : ''}`}
                >
                  {fmt1(lang, project.scores.totalScore)}
                </span>
              </td>
              <td className="hidden lg:table-cell py-4 px-4 text-center">
                <span
                  className="font-mono text-[#e8c477] cursor-help"
                  title={de ? 'Validatoren, Stake-Verteilung, Client-Vielfalt, Infrastruktur' : 'Validators, Stake Distribution, Client Diversity, Infrastructure'}
                >
                  {fmt1(lang, project.scores.chainScore)}
                </span>
              </td>
              <td className="hidden lg:table-cell py-4 px-4 text-center">
                <span
                  className="font-mono text-[#e8c477] cursor-help"
                  title={de ? 'Einfluss von Organisationen, Codekontrolle, Marke, Treasury, Kill-Switch' : 'Org Influence, Code Control, Brand, Treasury, Kill Switch'}
                >
                  {fmt1(lang, project.scores.controlScore)}
                </span>
              </td>
              <td className="hidden lg:table-cell py-4 px-4 text-center">
                <span
                  className="font-mono text-[#e8c477] cursor-help"
                  title={de ? 'Insider-Anteile, Zugang zur Governance' : 'Insider Allocation, Governance Access'}
                >
                  {fmt1(lang, project.scores.fairnessScore)}
                </span>
              </td>
              <td className="py-3 sm:py-4 px-1 sm:px-2 text-center">
                <span className="text-white/30 group-hover:text-white/60 transition-colors">
                  →
                </span>
              </td>
            </tr>
            );
          })}
        </tbody>
      </table>
      </div>

      {/* Comparison panel. Rendered into <body>: the card around the table has a backdrop filter, and inside it "fixed" would stick to the card, not to the screen. */}
      {compareProjects.length > 0 && createPortal(
        <div role="region" aria-label={de ? 'Vergleich' : 'Comparison'} className="fixed bottom-0 left-0 right-0 bg-[#15100b] border-t border-[#e8b85a]/30 px-4 py-3 sm:p-4 z-50">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <span className="text-sm text-white/70">{de ? 'Vergleich' : 'Compare'} ({compareProjects.length}/3)</span>
              <button
                onClick={() => setCompareIds(new Set())}
                className="-my-1 px-2 py-2 text-sm text-red-400 hover:text-red-300"
              >
                {de ? 'Alle entfernen' : 'Clear all'}
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4">
              {compareProjects.map((p) => (
                <div key={p.id} className="flex items-center gap-3 bg-white/5 rounded-lg px-3 py-2 border border-white/10 sm:block sm:p-3">
                  <div className="flex flex-1 items-center justify-between sm:mb-2">
                    <span className="font-medium text-white">{p.name}</span>
                    <span style={{ color: scoreGlow(p.scores.totalScore) }} className="font-display text-2xl leading-none">
                      {fmt1(lang, p.scores.totalScore)}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-xs sm:gap-2">
                    <div className="text-center">
                      <div className="text-[#e8c477] font-mono">{fmt1(lang, p.scores.chainScore)}</div>
                      <div className="text-white/60">Chain</div>
                    </div>
                    <div className="text-center">
                      <div className="text-[#e8c477] font-mono">{fmt1(lang, p.scores.controlScore)}</div>
                      <div className="text-white/60">Control</div>
                    </div>
                    <div className="text-center">
                      <div className="text-[#e8c477] font-mono">{fmt1(lang, p.scores.fairnessScore)}</div>
                      <div className="text-white/60">Fairness</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
