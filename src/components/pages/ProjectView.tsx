import Link from 'next/link';
import { scoreGlow } from '@/components/ui/ScoreRing';
import { Card, CardContent, CardHeader, Badge, Collapse, VaultDial } from '@/components/ui';
import { CriterionRow, EvidenceBar } from '@/components/scores';
import { evidenceFor } from '@/lib/data/evidence';
import { NetworkData, TrendCard } from '@/components/data';
import { PROJECT_ID_TO_KV_KEY } from '@/lib/config/projects';
import { getCriteriaByCategory } from '@/lib/framework';
import type { Project } from '@/lib/framework';
import { formatDate } from '@/lib/utils';
import { answerSentence, projectJsonLd } from '@/lib/answer';
import { localePath, fmt1, type Lang } from '@/lib/i18n';
import { ratings } from '@/lib/data/ranges';
import { fmtRange, mid } from '@/lib/range-format';
import { ModelStatus } from '@/components/scores/ModelStatus';
import { RangeChart } from '@/components/scores/RangeChart';
import { localizeProject } from '@/lib/i18n/de-projects';
import { CONSENSUS, ConsensusChip } from '@/components/projects/Consensus';

const joinList = (items: string[], and: string) =>
  items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${and} ${items[items.length - 1]}`;

export function ProjectView({ project: base, lang }: { project: Project; lang: Lang }) {
  const de = lang === 'de';
  const project = localizeProject(base, lang);
  const evidence = evidenceFor(project.id);
  const range = ratings()[project.id];

  const chainCriteria = getCriteriaByCategory('chain');
  const controlCriteria = getCriteriaByCategory('control');
  const fairnessCriteria = getCriteriaByCategory('fairness');

  const getScoreForCriterion = (criterionId: string) => {
    return project.scores.criterionScores.find((s) => s.criterionId === criterionId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd(project, lang)) }}
      />
      {/* Header: Name links, Wertung rechts */}
      <div className="mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_26rem] gap-10 lg:gap-16 items-start">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">{project.name}</h1>
              {project.symbol && <Badge>{project.symbol}</Badge>}
            </div>
            <p className="mt-4 text-white/60 max-w-2xl">{project.description}</p>
            {(project.consensusType === 'pow' || project.consensusType === 'pos') && (
              <p className="mt-3 text-sm text-white/70 max-w-2xl">
                <ConsensusChip type={project.consensusType} /> {CONSENSUS[project.consensusType].power[lang]}
              </p>
            )}
            <p className="mt-3 text-sm text-white/70 max-w-2xl">{answerSentence(project, lang)}</p>
            <p className="mt-4 text-sm text-white/60 max-w-2xl">
              {project.auto && (de
                ? `${joinList(project.auto.criteria, 'und')} ${project.auto.criteria.length > 1 ? 'kommen' : 'kommt'} täglich aus Messungen (Stand ${formatDate(project.auto.date, lang)}). `
                : `${joinList(project.auto.criteria, 'and')} ${project.auto.criteria.length > 1 ? 'come' : 'comes'} from daily measurements (as of ${formatDate(project.auto.date, lang)}). `)}
              {de ? 'Bewertung von NotSoDeFi nach öffentlichen Quellen, keine Beschuldigung. ' : 'Rating by NotSoDeFi from public sources, not an accusation. '}
              <a href="https://github.com/maxim91136/notsodefi/issues" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline">
                {de ? 'Fehler melden' : 'Report an error'}
              </a>
            </p>
            <EvidenceBar evidence={evidence} lang={lang} />
          </div>
          <div className="border-t border-white/15 pt-5">
            <p className="font-mono text-xs uppercase tracking-widest text-white/50">{de ? 'Dreier-DeFi-Score' : 'Dreier DeFi Score'}</p>
            <VaultDial
              value={fmtRange(lang, range)}
              caption={de ? 'von 10' : 'out of 10'}
              label={`${de ? 'Dreier-DeFi-Score' : 'Dreier DeFi Score'} ${project.name}: ${fmtRange(lang, range)} ${de ? 'von' : 'out of'} 10`}
              arc={range.low / 10}
              arcTo={range.high / 10}
              arcColor={scoreGlow(mid(range))}
              className="mt-3 max-w-[300px] mx-auto"
            />
            <ModelStatus lang={lang} className="mt-3" />
            <p className="mt-3 font-mono text-xs text-white/50">
              {de ? 'Spanne aus 20.000 Durchläufen mit festem Startwert. ' : 'Range from 20,000 runs with a fixed start value. '}
              <a href={localePath(lang, '/methodology')} className="text-blue-400 hover:text-blue-300 underline">{de ? 'Rechenweg' : 'How it is calculated'}</a>
            </p>
            <dl className="mt-5 grid grid-cols-3 gap-4 border-t border-white/10 pt-4">
              {([
                ['Chain', project.scores.chainScore, 'text-[#e8b85a]'],
                ['Control', project.scores.controlScore, 'text-[#e8a07a]'],
                ['Fairness', project.scores.fairnessScore, 'text-yellow-400'],
              ] as const).map(([label, value, color]) => (
                <div key={label}>
                  <dt className="text-xs text-white/50">{label}</dt>
                  <dd className={`font-mono text-2xl font-semibold ${color}`}>{fmt1(lang, value)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <section className="mb-10 max-w-3xl" aria-labelledby="compare-ranges">
        <h2 id="compare-ranges" className="mb-3 text-xl">{de ? 'Alle Spannen im Vergleich' : 'All ranges compared'}</h2>
        <RangeChart lang={lang} highlight={project.id} />
      </section>

      {/* Notes */}
      {project.notes && project.notes.length > 0 && (
        <Collapse className="mb-8" title={de ? 'Hinweise' : 'Notes'} hint={de ? `${project.notes.length} Anmerkungen zur Wertung` : `${project.notes.length} notes on the score`}>
          <ul className="space-y-2">
            {project.notes.map((note, i) => (
              <li key={i} className="text-sm text-white/70 flex gap-2">
                <span className="text-yellow-500">*</span>
                {note}
              </li>
            ))}
          </ul>
        </Collapse>
      )}

      {/* Detailed Breakdown */}
      <h2 className="mb-1 text-[clamp(1.9rem,3.2vw,2.8rem)] leading-none">{de ? 'Alle 14 Kriterien mit Beleg' : 'All 14 criteria with evidence'}</h2>
      <p className="mb-6 text-white/70">{de ? 'Antippen zeigt Grund, Datum und Quelle.' : 'Tap a line for reason, date and source.'}</p>
      <div className="mb-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chain Score */}
        <Card className="!rounded-none !border-0 !border-t-2 !bg-transparent !shadow-none border-teal-400/70">
          <CardHeader className="max-lg:px-4">
            <h3 className="font-semibold text-[#e8b85a]">Chain Score</h3>
            <p className="text-sm text-white/50">
              {de ? 'Technische/wirtschaftliche Dezentralisierung' : 'Technical/economic decentralization'}
            </p>
          </CardHeader>
          <CardContent className="!p-0">
            {chainCriteria.map((criterion) => (
              <CriterionRow
                key={criterion.id}
                criterion={criterion}
                score={getScoreForCriterion(criterion.id)}
                evidence={evidence[criterion.id]}
                lang={lang}
              />
            ))}
          </CardContent>
        </Card>

        {/* Control Score */}
        <Card className="!rounded-none !border-0 !border-t-2 !bg-transparent !shadow-none border-purple-400/70">
          <CardHeader className="max-lg:px-4">
            <h3 className="font-semibold text-purple-400">Control Score</h3>
            <p className="text-sm text-white/50">{de ? 'Macht- und Kontrollstrukturen' : 'Power and control structures'}</p>
          </CardHeader>
          <CardContent className="!p-0">
            {controlCriteria.map((criterion) => (
              <CriterionRow
                key={criterion.id}
                criterion={criterion}
                score={getScoreForCriterion(criterion.id)}
                evidence={evidence[criterion.id]}
                lang={lang}
              />
            ))}
          </CardContent>
        </Card>

        {/* Fairness Score */}
        <Card className="!rounded-none !border-0 !border-t-2 !bg-transparent !shadow-none border-yellow-400/70">
          <CardHeader className="max-lg:px-4">
            <h3 className="font-semibold text-yellow-400">Fairness Score</h3>
            <p className="text-sm text-white/50">
              {de ? 'Fairness bei Start und Verteilung' : 'Launch and distribution fairness'}
            </p>
          </CardHeader>
          <CardContent className="!p-0">
            {fairnessCriteria.map((criterion) => (
              <CriterionRow
                key={criterion.id}
                criterion={criterion}
                score={getScoreForCriterion(criterion.id)}
                evidence={evidence[criterion.id]}
                lang={lang}
              />
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Network Data */}
      <div className="mb-4">
        <NetworkData projectId={project.id} />
      </div>

      {/* Daily trend of the tracked numbers */}
      {PROJECT_ID_TO_KV_KEY[project.id] && <TrendCard projectKey={PROJECT_ID_TO_KV_KEY[project.id]} lang={lang} />}

      {/* Embeddable badge */}
      <Collapse className="mt-12" title={de ? 'Diesen Dreier-DeFi-Score einbetten' : 'Embed this Dreier DeFi Score'} hint={de ? 'Badge für deine Seite oder README' : 'Badge for your site or README'}>
        <div className="space-y-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/badge/${project.id}.svg`} alt={de ? `Badge mit dem Dreier-DeFi-Score von ${project.name}` : `Dreier DeFi Score badge for ${project.name}`} height={20} />
          <p className="text-sm text-white/60">{de ? 'Zeige den aktuellen Dreier-DeFi-Score auf deiner eigenen Seite oder in deiner README. Das Badge wird mit jeder Version dieser Seite aktualisiert.' : 'Show the current Dreier DeFi Score on your own site or README. The badge updates with each release of this site.'}</p>
          <p className="text-xs text-white/40 mb-1">Markdown</p>
          <pre tabIndex={0} className="overflow-x-auto rounded-lg bg-black/40 p-3 text-xs text-white/70">{`[![Dreier DeFi Score](https://notsodefi.com/badge/${project.id}.svg)](https://notsodefi.com/projects/${project.id})`}</pre>
          <p className="text-xs text-white/40 mb-1">HTML</p>
          <pre tabIndex={0} className="overflow-x-auto rounded-lg bg-black/40 p-3 text-xs text-white/70">{`<a href="https://notsodefi.com/projects/${project.id}"><img src="https://notsodefi.com/badge/${project.id}.svg" alt="Dreier DeFi Score" height="20"></a>`}</pre>
        </div>
      </Collapse>

      {/* Sources */}
      {project.sources && project.sources.length > 0 && (
        <Collapse title={de ? 'Quellen' : 'Sources'} hint={de ? `${project.sources.length} öffentliche Quellen` : `${project.sources.length} public sources`}>
            <ul className="space-y-2">
              {project.sources.map((source, i) => (
                <li key={i}>
                  <a
                    href={source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-400 hover:text-blue-300 break-all"
                  >
                    {source}
                  </a>
                </li>
              ))}
            </ul>
        </Collapse>
      )}
    </div>
  );
}
