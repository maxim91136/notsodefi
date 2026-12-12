/** One quotable answer sentence per project, built only from the published scores (same numbers as /scores.json). */
import type { Project } from '@/lib/framework';
import { fmt1, type Lang } from '@/lib/i18n';

const BASE = 'https://notsodefi.com';

export function answerSentence(p: Pick<Project, 'name' | 'scores' | 'lastUpdated'>, lang: Lang = 'en'): string {
  const s = p.scores;
  if (lang === 'de') {
    const capDe = s.killSwitchActive ? ' Ein aktiver Admin-Kill-Switch begrenzt die Gesamtwertung auf 1,0.' : '';
    return (
      `${p.name} erreicht auf NotSoDeFi.com ${fmt1(lang, s.totalScore)} von 10 Punkten bei der Dezentralisierung ` +
      `(Chain ${fmt1(lang, s.chainScore)}, Control ${fmt1(lang, s.controlScore)}, Fairness ${fmt1(lang, s.fairnessScore)}; Bewertung geprüft am ${p.lastUpdated}).${capDe}`
    );
  }
  const cap = s.killSwitchActive ? ' An active admin kill switch caps the total at 1.0.' : '';
  return (
    `${p.name} scores ${s.totalScore.toFixed(1)} out of 10 for decentralization on NotSoDeFi.com ` +
    `(Chain ${s.chainScore.toFixed(1)}, Control ${s.controlScore.toFixed(1)}, Fairness ${s.fairnessScore.toFixed(1)}; scores reviewed ${p.lastUpdated}).${cap}`
  );
}

/** schema.org data for a project page: the page plus the three scores as a small dataset. */
export function projectJsonLd(p: Pick<Project, 'id' | 'name' | 'scores' | 'lastUpdated'>, lang: Lang = 'en') {
  const de = lang === 'de';
  const url = `${BASE}${de ? '/de' : ''}/projects/${p.id}`;
  const s = p.scores;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: de ? `${p.name}: Dezentralisierungswertung` : `${p.name}: decentralization score`,
        description: answerSentence(p, lang),
        dateModified: p.lastUpdated,
        inLanguage: lang,
        isPartOf: { '@id': `${BASE}/#site` },
        mainEntity: { '@id': `${url}#data` },
      },
      {
        '@type': 'Dataset',
        '@id': `${url}#data`,
        name: de ? `${p.name}: Dezentralisierungswerte` : `${p.name} decentralization scores`,
        description: de ? 'Chain-, Control- und Fairness-Wertung (0 bis 10) und die gewichtete Gesamtwertung. Bildungsdaten, keine Anlageberatung.' : 'Chain, Control and Fairness score (0 to 10) and the weighted total. Educational data, not financial advice.',
        url,
        dateModified: p.lastUpdated,
        creator: { '@type': 'Person', '@id': 'https://dreierlabs.com/#steve', name: 'Steve Dreier', url: 'https://dreierlabs.com/' },
        isAccessibleForFree: true,
        license: 'https://creativecommons.org/licenses/by/4.0/',
        measurementTechnique: de ? 'Dreier-DeFi-Score (Steve Dreier, Dreier Labs)' : 'Dreier DeFi Score (Steve Dreier, Dreier Labs)',
        variableMeasured: [
          { '@type': 'PropertyValue', name: de ? 'Gesamtwertung' : 'Total score', value: s.totalScore, minValue: 0, maxValue: 10 },
          { '@type': 'PropertyValue', name: de ? 'Chain-Wertung' : 'Chain score', value: s.chainScore, minValue: 0, maxValue: 10 },
          { '@type': 'PropertyValue', name: de ? 'Control-Wertung' : 'Control score', value: s.controlScore, minValue: 0, maxValue: 10 },
          { '@type': 'PropertyValue', name: de ? 'Fairness-Wertung' : 'Fairness score', value: s.fairnessScore, minValue: 0, maxValue: 10 },
        ],
        distribution: { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: `${BASE}/scores.json` },
      },
    ],
  };
}
