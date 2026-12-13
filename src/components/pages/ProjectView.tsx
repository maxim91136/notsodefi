import Link from 'next/link';
import { scoreGlow } from '@/components/ui/ScoreRing';
import { Card, CardContent, CardHeader, Badge } from '@/components/ui';
import { CriterionRow } from '@/components/scores';
import { NetworkData, TrendCard } from '@/components/data';
import { PROJECT_ID_TO_KV_KEY } from '@/lib/config/projects';
import { getCriteriaByCategory } from '@/lib/framework';
import type { Project } from '@/lib/framework';
import { formatDate } from '@/lib/utils';
import { answerSentence, projectJsonLd } from '@/lib/answer';
import { localePath, fmt1, type Lang } from '@/lib/i18n';
import { localizeProject } from '@/lib/i18n/de-projects';

export function ProjectView({ project: base, lang }: { project: Project; lang: Lang }) {
  const de = lang === 'de';
  const project = localizeProject(base, lang);

  const chainCriteria = getCriteriaByCategory('chain');
  const controlCriteria = getCriteriaByCategory('control');
  const fairnessCriteria = getCriteriaByCategory('fairness');

  const getScoreForCriterion = (criterionId: string) => {
    return project.scores.criterionScores.find((s) => s.criterionId === criterionId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd(project, lang)) }}
      />
      {/* Header: Name links, Wertung rechts */}
      <div className="mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_26rem] gap-10 lg:gap-16 items-start">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-teal-300/80 mb-3">
              {de ? 'Dreier-DeFi-Score' : 'Dreier DeFi Score'}
            </p>
            <div className="flex items-center gap-3">
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">{project.name}</h1>
              {project.symbol && <Badge>{project.symbol}</Badge>}
            </div>
            <p className="mt-4 text-white/60 max-w-2xl">{project.description}</p>
            <p className="mt-3 text-sm text-white/70 max-w-2xl">{answerSentence(project, lang)}</p>
            <p className="mt-4 text-sm text-white/40">
              {de ? 'Kriterien zuletzt geprüft' : 'Criteria last reviewed'}: {formatDate(project.lastUpdated, lang)}
            </p>
            <p className="mt-1 text-xs text-white/40 max-w-2xl">
              {de
                ? 'Die Kriterien werden von Hand anhand öffentlicher Quellen bewertet, Ausnahmen stehen darunter. Die Netzwerkzahlen weiter unten kommen täglich automatisch.'
                : 'The criteria are rated by hand from public sources, exceptions are noted below. The network figures further down update automatically every day.'}
            </p>
            {project.auto && (
              <p className="mt-1 text-xs text-white/40 max-w-2xl">
                {de
                  ? `${project.auto.criteria.join(' und ')} stammen aus den täglichen Pool-Messungen (Stand ${formatDate(project.auto.date, lang)}).`
                  : `${project.auto.criteria.join(' and ')} come from the daily pool measurements (as of ${formatDate(project.auto.date, lang)}).`}
              </p>
            )}
            <p className="mt-2 text-xs text-white/30 italic">
              {de ? 'Beobachtung auf Datenbasis, keine Beschuldigung. Korrekturen sind über GitHub willkommen.' : 'Data-driven observation, not an accusation. Corrections welcome via GitHub.'}
            </p>
          </div>
          <div className="border-t border-white/15 pt-5">
            <p className="font-mono text-xs uppercase tracking-widest text-white/50">{de ? 'Dreier-DeFi-Score' : 'Dreier DeFi Score'}</p>
            <p className="mt-1 font-[family-name:var(--font-display)] text-8xl font-bold leading-none tracking-[-0.04em]" style={{ color: scoreGlow(project.scores.totalScore), textShadow: `0 0 50px ${scoreGlow(project.scores.totalScore)}66` }}>
              {fmt1(lang, project.scores.totalScore)}
              <span className="text-2xl text-white/40"> / 10</span>
            </p>
            <p className="mt-3 font-mono text-xs text-white/50">
              {de ? '0,4 × Chain + 0,4 × Control + 0,2 × Fairness' : '0.4 × Chain + 0.4 × Control + 0.2 × Fairness'}
            </p>
            <dl className="mt-5 grid grid-cols-3 gap-4 border-t border-white/10 pt-4">
              {([
                ['Chain', project.scores.chainScore, 'text-teal-300'],
                ['Control', project.scores.controlScore, 'text-purple-300'],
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

      {/* Network Data */}
      <div className="mb-4">
        <NetworkData projectId={project.id} />
      </div>

      {/* Daily trend of the tracked numbers */}
      {PROJECT_ID_TO_KV_KEY[project.id] && <TrendCard projectKey={PROJECT_ID_TO_KV_KEY[project.id]} lang={lang} />}

      {/* Notes */}
      {project.notes && project.notes.length > 0 && (
        <Card className="mb-8 border-yellow-500/20">
          <CardHeader>
            <h2 className="font-semibold text-yellow-400">{de ? 'Hinweise' : 'Notes'}</h2>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {project.notes.map((note, i) => (
                <li key={i} className="text-sm text-white/70 flex gap-2">
                  <span className="text-yellow-500">*</span>
                  {note}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Detailed Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chain Score */}
        <Card className="!rounded-none !border-0 !border-t-2 !bg-transparent !shadow-none border-teal-400/70">
          <CardHeader>
            <h2 className="font-semibold text-teal-300">Chain Score</h2>
            <p className="text-sm text-white/50">
              {de ? 'Technische/wirtschaftliche Dezentralisierung' : 'Technical/economic decentralization'}
            </p>
          </CardHeader>
          <CardContent className="space-y-2 p-2">
            {chainCriteria.map((criterion) => (
              <CriterionRow
                key={criterion.id}
                criterion={criterion}
                score={getScoreForCriterion(criterion.id)}
              />
            ))}
          </CardContent>
        </Card>

        {/* Control Score */}
        <Card className="!rounded-none !border-0 !border-t-2 !bg-transparent !shadow-none border-purple-400/70">
          <CardHeader>
            <h2 className="font-semibold text-purple-400">Control Score</h2>
            <p className="text-sm text-white/50">{de ? 'Macht- und Kontrollstrukturen' : 'Power and control structures'}</p>
          </CardHeader>
          <CardContent className="space-y-2 p-2">
            {controlCriteria.map((criterion) => (
              <CriterionRow
                key={criterion.id}
                criterion={criterion}
                score={getScoreForCriterion(criterion.id)}
              />
            ))}
          </CardContent>
        </Card>

        {/* Fairness Score */}
        <Card className="!rounded-none !border-0 !border-t-2 !bg-transparent !shadow-none border-yellow-400/70">
          <CardHeader>
            <h2 className="font-semibold text-yellow-400">Fairness Score</h2>
            <p className="text-sm text-white/50">
              {de ? 'Fairness bei Start und Verteilung' : 'Launch and distribution fairness'}
            </p>
          </CardHeader>
          <CardContent className="space-y-2 p-2">
            {fairnessCriteria.map((criterion) => (
              <CriterionRow
                key={criterion.id}
                criterion={criterion}
                score={getScoreForCriterion(criterion.id)}
              />
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Embeddable badge */}
      <Card className="mt-12">
        <CardHeader>
          <h2 className="font-semibold text-white">{de ? 'Diesen Dreier-DeFi-Score einbetten' : 'Embed this Dreier DeFi Score'}</h2>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/badge/${project.id}.svg`} alt={de ? `Badge mit dem Dreier-DeFi-Score von ${project.name}` : `Dreier DeFi Score badge for ${project.name}`} height={20} />
          <p className="text-sm text-white/60">{de ? 'Zeige den aktuellen Dreier-DeFi-Score auf deiner eigenen Seite oder in deiner README. Das Badge wird mit jeder Version dieser Seite aktualisiert.' : 'Show the current Dreier DeFi Score on your own site or README. The badge updates with each release of this site.'}</p>
          <p className="text-xs text-white/40 mb-1">Markdown</p>
          <pre className="overflow-x-auto rounded-lg bg-black/40 p-3 text-xs text-white/70">{`[![Dreier DeFi Score](https://notsodefi.com/badge/${project.id}.svg)](https://notsodefi.com/projects/${project.id})`}</pre>
          <p className="text-xs text-white/40 mb-1">HTML</p>
          <pre className="overflow-x-auto rounded-lg bg-black/40 p-3 text-xs text-white/70">{`<a href="https://notsodefi.com/projects/${project.id}"><img src="https://notsodefi.com/badge/${project.id}.svg" alt="Dreier DeFi Score" height="20"></a>`}</pre>
        </CardContent>
      </Card>

      {/* Sources */}
      {project.sources && project.sources.length > 0 && (
        <Card className="mt-12">
          <CardHeader>
            <h2 className="font-semibold text-white">{de ? 'Quellen' : 'Sources'}</h2>
          </CardHeader>
          <CardContent>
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
          </CardContent>
        </Card>
      )}
    </div>
  );
}
