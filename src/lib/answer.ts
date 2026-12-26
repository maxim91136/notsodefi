/** One quotable answer sentence per project, built only from the published scores (same numbers as /scores.json). */
import type { Project } from '@/lib/framework';
import { fmt1, type Lang } from '@/lib/i18n';
import { formatDate } from '@/lib/utils/formatting';
import { ratings } from '@/lib/data/ranges';
import { fmtRange } from '@/lib/range-format';

const BASE = 'https://notsodefi.com';

export function answerSentence(p: Pick<Project, 'id' | 'name' | 'scores' | 'lastUpdated'>, lang: Lang = 'en'): string {
  const s = p.scores;
  const r = ratings()[p.id];
  if (lang === 'de') {
    const capDe = s.killSwitchActive ? ' Ein aktiver Admin-Kill-Switch begrenzt den Dreier-DeFi-Score auf 1,0.' : '';
    return (
      `${p.name} erreicht auf NotSoDeFi.com einen Dreier-DeFi-Score von ${fmtRange(lang, r)} von 10 für Dezentralisierung ` +
      `(Chain ${fmt1(lang, s.chainScore)}, Control ${fmt1(lang, s.controlScore)}, Fairness ${fmt1(lang, s.fairnessScore)}; letzte Prüfung eines Kriteriums am ${formatDate(p.lastUpdated, 'de')}).${capDe}`
    );
  }
  const cap = s.killSwitchActive ? ' An active admin kill switch caps the Dreier DeFi Score at 1.0.' : '';
  return (
    `${p.name} has a Dreier DeFi Score of ${fmtRange(lang, r)} out of 10 for decentralization on NotSoDeFi.com ` +
    `(Chain ${s.chainScore.toFixed(1)}, Control ${s.controlScore.toFixed(1)}, Fairness ${s.fairnessScore.toFixed(1)}; last criterion review ${formatDate(p.lastUpdated)}).${cap}`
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
        name: de ? `${p.name}: Dreier-DeFi-Score` : `${p.name}: Dreier DeFi Score`,
        description: answerSentence(p, lang),
        dateModified: p.lastUpdated,
        inLanguage: lang,
        isPartOf: { '@id': `${BASE}/#site` },
        mainEntity: { '@id': `${url}#data` },
      },
      {
        '@type': 'Dataset',
        '@id': `${url}#data`,
        name: de ? `${p.name}: Dreier-DeFi-Score` : `${p.name}: Dreier DeFi Score`,
        description: de ? 'Chain Score, Control Score und Fairness Score (je 0 bis 10) und der gewichtete Dreier-DeFi-Score. Bildungsdaten, keine Anlageberatung.' : 'Chain Score, Control Score and Fairness Score (each 0 to 10) and the weighted Dreier DeFi Score. Educational data, not financial advice.',
        url,
        dateModified: p.lastUpdated,
        creator: { '@type': 'Person', '@id': 'https://dreierlabs.com/#steve', name: 'Steve Dreier', url: 'https://dreierlabs.com/' },
        isAccessibleForFree: true,
        license: 'https://creativecommons.org/licenses/by/4.0/',
        measurementTechnique: de ? 'Dreier-DeFi-Score (Steve Dreier, Dreier Labs)' : 'Dreier DeFi Score (Steve Dreier, Dreier Labs)',
        variableMeasured: [
          { '@type': 'PropertyValue', name: de ? 'Dreier-DeFi-Score' : 'Dreier DeFi Score', minValue: ratings()[p.id].low, maxValue: ratings()[p.id].high },
          { '@type': 'PropertyValue', name: 'Chain Score', value: s.chainScore, minValue: 0, maxValue: 10 },
          { '@type': 'PropertyValue', name: 'Control Score', value: s.controlScore, minValue: 0, maxValue: 10 },
          { '@type': 'PropertyValue', name: 'Fairness Score', value: s.fairnessScore, minValue: 0, maxValue: 10 },
        ],
        distribution: { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: `${BASE}/scores.json` },
      },
    ],
  };
}
