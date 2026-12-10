/** One quotable answer sentence per project, built only from the published scores (same numbers as /scores.json). */
import type { Project } from '@/lib/framework';

const BASE = 'https://notsodefi.com';

export function answerSentence(p: Pick<Project, 'name' | 'scores' | 'lastUpdated'>): string {
  const s = p.scores;
  const cap = s.killSwitchActive ? ' An active admin kill switch caps the total at 1.0.' : '';
  return (
    `${p.name} scores ${s.totalScore.toFixed(1)} out of 10 for decentralization on NotSoDeFi.com ` +
    `(Chain ${s.chainScore.toFixed(1)}, Control ${s.controlScore.toFixed(1)}, Fairness ${s.fairnessScore.toFixed(1)}; as of ${p.lastUpdated}).${cap}`
  );
}

/** schema.org data for a project page: the page plus the three scores as a small dataset. */
export function projectJsonLd(p: Pick<Project, 'id' | 'name' | 'scores' | 'lastUpdated'>) {
  const url = `${BASE}/projects/${p.id}`;
  const s = p.scores;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: `${p.name}: decentralization score`,
        description: answerSentence(p),
        dateModified: p.lastUpdated,
        inLanguage: 'en',
        isPartOf: { '@id': `${BASE}/#site` },
        mainEntity: { '@id': `${url}#data` },
      },
      {
        '@type': 'Dataset',
        '@id': `${url}#data`,
        name: `${p.name} decentralization scores`,
        description: 'Chain, Control and Fairness score (0 to 10) and the weighted total. Educational data, not financial advice.',
        url,
        dateModified: p.lastUpdated,
        creator: { '@id': 'https://dreierlabs.com/#steve' },
        isAccessibleForFree: true,
        variableMeasured: [
          { '@type': 'PropertyValue', name: 'Total score', value: s.totalScore, minValue: 0, maxValue: 10 },
          { '@type': 'PropertyValue', name: 'Chain score', value: s.chainScore, minValue: 0, maxValue: 10 },
          { '@type': 'PropertyValue', name: 'Control score', value: s.controlScore, minValue: 0, maxValue: 10 },
          { '@type': 'PropertyValue', name: 'Fairness score', value: s.fairnessScore, minValue: 0, maxValue: 10 },
        ],
        distribution: { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: `${BASE}/scores.json` },
      },
    ],
  };
}
