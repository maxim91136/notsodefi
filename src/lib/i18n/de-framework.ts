/**
 * Deutsche Texte zum Bewertungsmodell. Gleiche IDs, gleiche Schwellen, gleiche Zahlen wie im Englischen;
 * hier stehen nur Namen, Beschreibungen und Stufenbezeichnungen. Die Stufen stehen in derselben Reihenfolge
 * wie `mappings` in src/lib/framework/criteria/*.ts.
 */
import type { Criterion } from '@/lib/framework/types';
import type { Lang } from './index';

interface CriterionDe {
  name: string;
  description: string;
  labels: string[];
}

const CRITERIA_DE: Record<string, CriterionDe> = {
  A1: {
    name: 'Nakamoto-Koeffizient',
    description:
      'Anzahl unabhängiger Beteiligter, die zusammenarbeiten müssten, um das System zu übernehmen. Höher ist besser.',
    labels: [
      'Hervorragend (≥ 40)',
      'Sehr gut (30–39)',
      'Gut (20–29)',
      'Mittel (10–19)',
      'Niedrig (4–9)',
      'Kritisch (≤ 3)',
    ],
  },
  A2: {
    name: 'Konzentration bei Validatoren/Minern',
    description:
      'Anteil der fünf größten Validatoren bzw. Miner an Stake oder Hashrate. Weniger Konzentration ist besser.',
    labels: ['Hervorragend (< 25 %)', 'Gut (25–40 %)', 'Mittel (40–60 %)', 'Kritisch (> 60 %)'],
  },
  A3: {
    name: 'Unabhängigkeit der Clients',
    description:
      'Anzahl unabhängig entwickelter Full-Node-Programme. Zeigt, wie widerstandsfähig das Netz gegen Fehler in einer einzigen Codebasis und gegen Kontrolle durch einen Beteiligten ist.',
    labels: [
      'Hervorragend (≥ 3 Clients, keiner > 70 %)',
      'Gut (2 Clients)',
      'Kritisch (1 dominanter Client)',
    ],
  },
  A4: {
    name: 'Standorte und Hosting der Nodes',
    description:
      'Geografische Verteilung der Nodes und Anteil von Cloud-Hosting. Ein niedriger Cloud-Anteil ist besser.',
    labels: ['Hervorragend (< 40 % Cloud)', 'Mittel (40–70 % Cloud)', 'Kritisch (> 70 % Cloud)'],
  },
  A5: {
    name: 'Verteilung der Full Nodes',
    description:
      'Anzahl unabhängiger Full Nodes, die die Chain prüfen. Mehr Nodes machen Angriffe schwerer und Zensur schwieriger. Bei Proof-of-Work-Chains zählt das getrennt von den Minern. Bei Proof-of-Stake sind Validatoren meist zugleich Nodes.',
    labels: [
      'Hervorragend (≥ 10.000 Nodes)',
      'Sehr gut (5.000–10.000)',
      'Gut (1.000–5.000)',
      'Mittel (500–1.000)',
      'Niedrig (100–500)',
      'Kritisch (< 100 Nodes)',
    ],
  },
  B1: {
    name: 'Zugriff durch Unternehmen oder Stiftung',
    description:
      'Gibt es ein dominantes Unternehmen oder eine Stiftung, die Roadmap, Marketing und Einstellungen steuert? Kann das Projekt ohne sie bestehen?',
    labels: [
      'Kein Unternehmen als Eigentümer (wie Bitcoin)',
      'Mehrere Organisationen, keine dominant',
      'Eine Stelle kontrolliert faktisch',
      'Volle „CEO-Kette“',
    ],
  },
  B2: {
    name: 'Eigentum an Repository und Protokoll',
    description:
      'Verteilung der Merge-Rechte in den Kern-Repositories (Clients, Spezifikationen). Breiter verteilt ist besser.',
    labels: [
      'Viele Maintainer aus verschiedenen Organisationen',
      'Mischung aus Unternehmen und Community',
      'Fast nur ein Unternehmensteam',
    ],
  },
  B3: {
    name: 'Kontrolle über Marke und Frontend',
    description:
      'Wem gehören Marke, Domains, wichtigste Frontends und offizielle Wallets oder Apps? Dezentral verteiltes Eigentum ist besser.',
    labels: [
      'Marke in DAO/Community und mehrere Frontends',
      'Stiftung hält Marke und wichtigstes Frontend',
      'Ein einziges Firmen-Frontend, keine Alternativen',
    ],
  },
  B4: {
    name: 'Treasury und Upgrade-Schlüssel',
    description:
      'Zusammensetzung der Treasury- und Upgrade-Multisigs und der Admin-Schlüssel. Mehr unabhängige Unterzeichner sind besser.',
    labels: [
      '≥ 10 unabhängige Unterzeichner',
      '5–9 Unterzeichner, teils Team/VC',
      '2–4 Unterzeichner aus Kernentwicklung/Gründern',
    ],
  },
  B5: {
    name: 'Möglichkeit, das Netz anzuhalten',
    description:
      'Kann eine einzelne Stelle oder eine kleine Gruppe die Chain im Alleingang anhalten, einfrieren oder zensieren? Das ist ein kritisches Zentralisierungsrisiko.',
    labels: [
      'Keine Möglichkeit zum Anhalten, wirklich nicht aufzuhalten',
      'Notstopp braucht breiten Konsens',
      'Stiftung oder Team kann einen Stopp abstimmen',
      'Eine einzelne Stelle kann die Chain anhalten oder einfrieren',
    ],
  },
  B6: {
    name: 'Unveränderlichkeit des Protokolls',
    description:
      'Hat das Protokoll grundlegende Regeln geändert (Konsensverfahren, Geldpolitik, umstrittene Forks)? Unveränderliche Regeln sind eine Kerneigenschaft von Dezentralisierung.',
    labels: [
      'Keine grundlegenden Änderungen, unveränderliche Regeln (Bitcoin)',
      'Kleine Änderungen, nichts an Konsens oder Geldpolitik',
      '1–2 große Änderungen (Fork oder Konsensänderung)',
      'Mehrere große Änderungen, „move fast“-Kultur',
    ],
  },
  C1: {
    name: 'Fairness des Starts / Premine',
    description:
      'Premine von Team, VC oder Stiftung und Startmodell (fairer Start oder Verkauf/IDO). Weniger Premine ist besser.',
    labels: [
      'Fairer Start, minimaler Premine (< 5 %)',
      'Mäßige Vorab-Zuteilung (5–25 %)',
      'Hohe Vorab-Zuteilung (25–50 %)',
      'Mehrheit vorab zugeteilt (> 50 %)',
    ],
  },
  C2: {
    name: 'Token-Konzentration',
    description:
      'Anteil des umlaufenden Angebots, der bei Insidern (Team, VC, Stiftung) liegt. Weniger Konzentration ist besser.',
    labels: ['Insider < 20 % des Angebots', 'Insider 20–40 %', 'Insider 40–60 %', 'Insider > 60 %'],
  },
  C3: {
    name: 'Kontrolle über die Governance',
    description:
      'Anteil der Stimmrechte in der Governance, der bei Insidern liegt. 100 % bedeutet: keine Token-Governance, das Team entscheidet alles. Weniger Insider-Kontrolle ist besser.',
    labels: [
      'Insider < 20 % der Stimmrechte',
      'Insider 20–40 %',
      'Insider 40–60 %',
      'Insider > 60 % oder keine Governance',
    ],
  },
};

export const CATEGORIES_DE = {
  chain: {
    name: 'Chain Score',
    description: 'Technische und wirtschaftliche Dezentralisierung der Chain',
    short: 'Technische/wirtschaftliche Dezentralisierung',
  },
  control: {
    name: 'Control Score',
    description: 'Macht- und Kontrollstrukturen rund um das Protokoll',
    short: 'Macht- und Kontrollstrukturen',
  },
  fairness: {
    name: 'Fairness Score',
    description: 'Fairness bei Start, Verteilung und Governance',
    short: 'Fairness bei Start und Verteilung',
  },
} as const;

export const SCORE_LEVEL_DE: Record<string, string> = {
  excellent: 'Hervorragend',
  good: 'Gut',
  moderate: 'Mittel',
  concerning: 'Bedenklich',
  critical: 'Kritisch',
};

/** Kriterium in der gewählten Sprache; Englisch bleibt unverändert. */
export function localizeCriterion(c: Criterion, lang: Lang): Criterion {
  if (lang === 'en') return c;
  const d = CRITERIA_DE[c.id];
  if (!d) return c;
  return {
    ...c,
    name: d.name,
    description: d.description,
    mappings: c.mappings.map((m, i) => ({ ...m, label: d.labels[i] ?? m.label })),
  };
}

export const CRITERIA_DE_IDS = Object.keys(CRITERIA_DE);
export { CRITERIA_DE };
