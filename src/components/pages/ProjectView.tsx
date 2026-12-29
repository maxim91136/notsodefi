import Link from 'next/link';
import { scoreGlow } from '@/components/ui/ScoreRing';
import { Card, CardContent, CardHeader, Badge, Collapse, VaultDial } from '@/components/ui';
import { CriterionRow, EvidenceBar } from '@/components/scores';
import { evidenceFor } from '@/lib/data/evidence';
import { MAINTAINERS, MAINTAINER_AS_OF } from '@/lib/data/maintainers';
import { NetworkData, TrendCard } from '@/components/data';
import { PROJECT_ID_TO_KV_KEY } from '@/lib/config/projects';
import { getCriteriaByCategory } from '@/lib/framework';
import type { Project } from '@/lib/framework';
import { formatDate } from '@/lib/utils';
import { answerSentence, projectJsonLd } from '@/lib/answer';
import { localePath, type Lang } from '@/lib/i18n';
import { stand } from '@/lib/data/modell20';
import texte from '@/lib/model20/ansicht.json';
import '@/lib/model20/ansicht.css';
import { fmtRange, mid } from '@/lib/range-format';
import { ModelStatus } from '@/components/scores/ModelStatus';
import { RangeChart } from '@/components/scores/RangeChart';
import { localizeProject } from '@/lib/i18n/de-projects';
import { ERSATZ, NETZE } from '@/lib/model20/start.mjs';
import { CONSENSUS, ConsensusChip } from '@/components/projects/Consensus';

const joinList = (items: string[], and: string) =>
  items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${and} ${items[items.length - 1]}`;

/** The inputs of the launch rule for one network, in place of the criteria C1 and C2 of earlier versions. */
function LaunchRows({ id, lang }: { id: string; lang: Lang }) {
  const de = lang === 'de';
  const n: { zuteilung?: number; schuerfen?: number[]; offen?: number } = NETZE[id as keyof typeof NETZE];
  const pct = (v: number) => `${(Math.round(v * 100) / 100).toLocaleString(de ? 'de-DE' : 'en-US')} %`;
  const evidence = evidenceFor(id);
  const sources = [...(evidence.C1?.sources ?? []), ...(evidence.C2?.sources ?? [])].filter((x, i, all) => x.url && all.findIndex((y) => y.url === x.url) === i);
  const rows = [
    [de ? 'Am Start zugeteilt' : 'Allocated at launch', pct(n.zuteilung ?? 0)],
    [de ? 'Früh selbst geschürft' : 'Mined early by the creators', n.schuerfen ? n.schuerfen.map(pct).join(' / ') : `${pct(ERSATZ)} (${de ? 'nicht gemessen, Schätzung' : 'not measured, estimate'})`],
    [de ? 'Offene Fragen zum Start' : 'Open questions on the launch', `${n.offen ?? 0} ${de ? 'von 2' : 'of 2'}`],
  ];
  return (
    <div className="px-4 py-3 text-sm">
      <dl className="space-y-3">
        {rows.map(([name, value]) => (
          <div key={name}>
            <dt className="text-white">{name}</dt>
            <dd className="text-white/70">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-white/70">
        <Link className="underline underline-offset-4 hover:text-white" href={localePath(lang, '/methodology#start')}>{de ? 'So wird der Start gerechnet' : 'How the launch is calculated'}</Link>
      </p>
      {sources.length > 0 && (
        <ul className="mt-2 space-y-1 text-white/60">
          {sources.map((x) => (
            <li key={x.url}><a className="underline underline-offset-4 hover:text-white" href={x.url} target="_blank" rel="noopener noreferrer">{x.label}</a></li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ProjectView({ project: base, lang }: { project: Project; lang: Lang }) {
  const de = lang === 'de';
  const project = localizeProject(base, lang);
  const evidence = evidenceFor(project.id);
  const s = stand()[project.id];
  const range = s.heute;
  const maintainer = MAINTAINERS[project.id];
  // Stresstest je Netz: eigene, feste Texte aus dem Repo (keine Eingaben von außen).
  const text = texte[lang].netze.find((n) => n.name === base.name)!;
  const stresstest = text.rest.replace(/<div class="v">(Belege|Evidence):.*?<\/div>/, '');

  const alle = [...getCriteriaByCategory('chain'), ...getCriteriaByCategory('control'), ...getCriteriaByCategory('fairness')];
  const nur = (...ids: string[]) => alle.filter((c) => ids.includes(c.id));
  const chainCriteria = nur('A1', 'A2', 'A3', 'A4', 'A5', 'B1', 'B2', 'B3', 'C3');
  const fairnessCriteria = nur('B4', 'B5', 'B6');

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
              {project.id === 'bitcoin' && (de
                ? 'In die Rechnung von „Heute“ gehen A1 und A2 bei Bitcoin mit festem Stand vom 29. Dezember 2026 ein, in drei Lesarten: 3 / 82 %, 2 / 90 % und 2 / 91 % (alle unbekannten Blöcke beim größten Pool). '
                : 'The calculation of “Today” takes A1 and A2 of Bitcoin at a fixed state of December 29, 2026, in three readings: 3 / 82%, 2 / 90% and 2 / 91% (all unknown blocks to the largest pool). ')}
              {project.auto && (de
                ? `${joinList(project.auto.criteria, 'und')} ${project.auto.criteria.length > 1 ? 'kommen' : 'kommt'} täglich aus Messungen (Stand ${formatDate(project.auto.date, lang)}). `
                : `${joinList(project.auto.criteria, 'and')} ${project.auto.criteria.length > 1 ? 'come' : 'comes'} from daily measurements (as of ${formatDate(project.auto.date, lang)}). `)}
              {de ? 'Bewertung von NotSoDeFi nach öffentlichen Quellen, keine Beschuldigung. ' : 'Rating by NotSoDeFi from public sources, not an accusation. '}
              <a href="https://github.com/maxim91136/notsodefi/issues" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline">
                {de ? 'Fehler melden' : 'Report an error'}
              </a>
            </p>
            <EvidenceBar evidence={Object.fromEntries(Object.entries(evidence).filter(([id]) => [...chainCriteria, ...fairnessCriteria].some((c) => c.id === id && id !== 'B4')))} lang={lang} />
          </div>
          <div className="border-t border-white/15 pt-5">
            <p className="font-mono text-xs uppercase tracking-widest text-white/50">{de ? 'Heute' : 'Today'}</p>
            <VaultDial
              value={fmtRange(lang, range)}
              caption={de ? 'von 10' : 'out of 10'}
              label={`${project.name}, ${de ? 'Heute' : 'Today'}: ${fmtRange(lang, range)} ${de ? 'von' : 'out of'} 10`}
              arc={range.low / 10}
              arcTo={range.high / 10}
              arcColor={scoreGlow(mid(range))}
              className="mt-3 max-w-[300px] mx-auto"
            />
            <p className="mt-3 text-sm text-white/80">{de ? '„Heute“ schätzt, wie stark die Macht im Netzwerk derzeit konzentriert ist. Start und Regeltreue stehen separat darunter. Die Spanne ist mit der früheren Gesamtnote nicht direkt vergleichbar.' : '“Today” estimates how concentrated power in the network currently is. Launch and rule fidelity are shown separately below. The range is not directly comparable with the previous overall score.'}</p>
            {project.id === 'ethereum' && (
              <p className="mt-3 text-sm text-white/80">{de ? `${fmtRange(lang, { low: range.high, high: range.high })} ist das obere Ende der Spanne, das heißt nicht, dass Ethereum vorn liegt. Für rund 41\u00a0% des eingesetzten Ether nennt die Quelle keinen Anbieter (Stand 11. Dezember 2026). Wie dieser Anteil gerechnet wird, verändert das Ergebnis.` : `${fmtRange(lang, { low: range.high, high: range.high })} is the upper end of the range. It does not mean that Ethereum ranks first. For about 41% of the staked ether the source names no provider (as of 11 December 2026). How that share is counted changes the result.`}</p>
            )}
            <ModelStatus lang={lang} className="mt-3" />
            <p className="mt-3 font-mono text-xs text-white/50">
              {de ? 'Spannen aus 20.000 Durchläufen mit festem Startwert. ' : 'Ranges from 20,000 runs with a fixed start value. '}
              <a href={localePath(lang, '/methodology')} className="text-blue-400 hover:text-blue-300 underline">{de ? 'Rechenweg' : 'How it is calculated'}</a>
            </p>
            <dl className="mt-5 grid grid-cols-3 gap-4 border-t border-white/10 pt-4">
              {([
                [de ? 'Heute' : 'Today', s.heute, 'text-[#e8b85a]'],
                [de ? 'Start (max. 9)' : 'Launch (max. 9)', s.start, 'text-[#e8a07a]'],
                [de ? 'Regeltreue' : 'Rule fidelity', s.regelAlle, 'text-yellow-400'],
              ] as const).map(([label, value, color]) => (
                <div key={label}>
                  <dt className="text-xs text-white/50">{label}</dt>
                  <dd className={`font-mono text-lg font-semibold whitespace-nowrap ${color}`}>{fmtRange(lang, value)}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-xs text-white/60">
              {de ? 'Regeltreue, Eingriffe der letzten 10 Jahre: ' : 'Rule fidelity, interventions in the last 10 years: '}
              <span className="font-mono">{fmtRange(lang, s.regelZehn)}</span>
            </p>
          </div>
        </div>
      </div>

      <Collapse className="mb-8" title={de ? 'Stresstest: was, wenn etwas schiefgeht?' : 'Stress test: what if something goes wrong?'} hint={de ? 'Macht, Ausstieg, Vorfälle, große Bestände' : 'Power, way out, incidents, large holdings'}>
        <div className="m20-text">
          <p dangerouslySetInnerHTML={{ __html: text.satz }} />
          <div dangerouslySetInnerHTML={{ __html: stresstest }} />
        </div>
      </Collapse>

      {maintainer && (
        <Collapse className="mb-8" title={de ? 'Wer bestimmt die Maintainer?' : 'Who decides who the maintainers are?'} hint={de ? 'Belege, nicht Teil der Note' : 'Sources, not part of the score'}>
          <div className="max-w-3xl space-y-3 text-sm text-white/70">
            <p>{de ? 'Maintainer dürfen Änderungen in den Code übernehmen. Hier steht, was für das hier geprüfte Programm belegt ist' : 'Maintainers may merge changes into the code. This is what is documented for the client reviewed here'} ({maintainer.client}, {de ? 'Stand' : 'as of'} {formatDate(MAINTAINER_AS_OF, lang)}).</p>
            <p className="text-white">{maintainer.rule[lang]}</p>
            {maintainer.practice && <p>{maintainer.practice[lang]}</p>}
            <p>{de ? 'Das geht in keine Note ein, weil die Vergabe der Rechte nicht für alle acht Netze belegt ist. Eine fehlende Regel sagt nicht, dass eine Person allein entscheidet.' : 'This is in no score, because the granting of these rights is not documented for all eight networks. A missing rule does not mean that one person decides alone.'}</p>
            <ul className="space-y-1">
              {maintainer.sources.map((x) => (
                <li key={x.url}><a className="underline underline-offset-4 hover:text-white" href={x.url} target="_blank" rel="noopener noreferrer">{x.label}</a></li>
              ))}
            </ul>
          </div>
        </Collapse>
      )}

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
      <h2 className="mb-1 text-[clamp(1.9rem,3.2vw,2.8rem)] leading-none">{de ? 'Die Kriterien mit Beleg' : 'The criteria with evidence'}</h2>
      <p className="mb-6 text-white/70">{de ? 'Antippen zeigt Grund, Datum und Quelle.' : 'Tap a line for reason, date and source.'}</p>
      <div className="mb-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chain Score */}
        <Card className="!rounded-none !border-0 !border-t-2 !bg-transparent !shadow-none border-teal-400/70">
          <CardHeader className="max-lg:px-4">
            <h3 className="font-semibold text-[#e8b85a]">{de ? 'Heute' : 'Today'}</h3>
            <p className="text-sm text-white/50">
              {de ? 'Blockproduktion, Software, Knoten, Macht über die Regeln' : 'Block production, software, nodes, powers over the rules'}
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
            <h3 className="font-semibold text-purple-400">{de ? 'Start' : 'Launch'}</h3>
            <p className="text-sm text-white/50">{de ? 'Vorab Zugeteiltes und früh Geschürftes' : 'Pre-allocation and early mining'}</p>
          </CardHeader>
          <CardContent className="!p-0">
            <LaunchRows id={project.id} lang={lang} />
          </CardContent>
        </Card>

        {/* Fairness Score */}
        <Card className="!rounded-none !border-0 !border-t-2 !bg-transparent !shadow-none border-yellow-400/70">
          <CardHeader className="max-lg:px-4">
            <h3 className="font-semibold text-yellow-400">{de ? 'Regeltreue' : 'Rule fidelity'}</h3>
            <p className="text-sm text-white/50">
              {de ? 'Eingriffe und Pflicht-Updates (B4 zählt in 2.0 nicht mit)' : 'Interventions and mandatory updates (B4 does not count in 2.0)'}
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
