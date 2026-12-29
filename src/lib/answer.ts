/** One quotable answer sentence per project, built only from the published scores (same numbers as /scores.json). */
import type { Project } from '@/lib/framework';
import { type Lang } from '@/lib/i18n';
import { formatDate } from '@/lib/utils/formatting';
import { stand } from '@/lib/data/modell20';
import { fmtRange } from '@/lib/range-format';

const BASE = 'https://notsodefi.com';

export function answerSentence(p: Pick<Project, 'id' | 'name' | 'lastUpdated'>, lang: Lang = 'en'): string {
  const s = stand()[p.id];
  const w = (r: typeof s.heute) => fmtRange(lang, r);
  if (lang === 'de') {
    return `${p.name} auf NotSoDeFi.com: heute ${w(s.heute)} von 10, Start ${w(s.start)} von 9, Regeltreue ${w(s.regelAlle)} von 10 (Eingriffe der letzten zehn Jahre: ${w(s.regelZehn)}). Drei getrennte Angaben, keine Gesamtnote (letzte Prüfung eines Kriteriums am ${formatDate(p.lastUpdated, 'de')}).`;
  }
  return `${p.name} on NotSoDeFi.com: today ${w(s.heute)} out of 10, launch ${w(s.start)} out of 9, rule fidelity ${w(s.regelAlle)} out of 10 (interventions in the last ten years: ${w(s.regelZehn)}). Three separate answers, no total score (last criterion review ${formatDate(p.lastUpdated)}).`;
}

/** schema.org data for a project page: the page plus the three scores as a small dataset. */
export function projectJsonLd(p: Pick<Project, 'id' | 'name' | 'lastUpdated'>, lang: Lang = 'en') {
  const de = lang === 'de';
  const url = `${BASE}${de ? '/de' : ''}/projects/${p.id}`;
  const s = stand()[p.id];
  const angabe = (name: string, r: typeof s.heute, max: number) => ({ '@type': 'PropertyValue', name, minValue: r.low, maxValue: r.high, description: `0–${max}` });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: `${p.name}: NotSoDeFi`,
        description: answerSentence(p, lang),
        dateModified: p.lastUpdated,
        inLanguage: lang,
        isPartOf: { '@id': `${BASE}/#site` },
        mainEntity: { '@id': `${url}#data` },
      },
      {
        '@type': 'Dataset',
        '@id': `${url}#data`,
        name: de ? `${p.name}: Heute, Start, Regeltreue` : `${p.name}: today, launch, rule fidelity`,
        description: de ? 'Drei getrennte Angaben als Spannen, keine Gesamtnote. Bildungsdaten, keine Anlageberatung.' : 'Three separate answers as ranges, no total score. Educational data, not financial advice.',
        url,
        dateModified: p.lastUpdated,
        creator: { '@type': 'Person', '@id': 'https://dreierlabs.com/#steve', name: 'Steve Dreier', url: 'https://dreierlabs.com/' },
        isAccessibleForFree: true,
        license: 'https://creativecommons.org/licenses/by/4.0/',
        measurementTechnique: de ? 'Dreier-DeFi-Score (Steve Dreier, Dreier Labs)' : 'Dreier DeFi Score (Steve Dreier, Dreier Labs)',
        variableMeasured: [
          angabe(de ? 'Heute' : 'Today', s.heute, 10),
          angabe(de ? 'Start' : 'Launch', s.start, 9),
          angabe(de ? 'Regeltreue' : 'Rule fidelity', s.regelAlle, 10),
        ],
        distribution: { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: `${BASE}/scores.json` },
      },
    ],
  };
}
