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
      'Anzahl unabhängiger Beteiligter, die zusammen mehr als die Hälfte der Rechenleistung oder des Stakes halten und bestimmen könnten, welche Blöcke gelten. Bei Proof of Stake reicht schon mehr als ein Drittel, um die Bestätigung anzuhalten; diese Lesart geht in die Spanne ein. Höher ist besser.',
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
      'Faktisch hat eine Stelle die Kontrolle',
      'Geführt wie eine Firma mit Chef',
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
    name: 'Eingriffe in Guthaben und Kette',
    description: 'Haben Menschen bewusst Guthaben gesperrt oder verschoben, gültige Zahlungen rückgängig gemacht, die laufende Kette bewusst angehalten, eine Kette verworfen oder neu gestartet? Ein Neustart, bei dem alle Guthaben erhalten bleiben, zählt nicht als Stopp. Angriffe von außen zählen nicht. 0, wenn eine Stelle allein anhalten oder einfrieren kann.',
    labels: ['Kein dokumentierter Eingriff', 'Kleiner Kreis, nur Fehler- oder Angreifer-Coins, oder breiter Hard Fork auf gültige Guthaben', 'Kleiner Kreis macht gültige Zahlungen rückgängig oder hält die ganze Kette an', 'Eine Stelle allein kann anhalten oder einfrieren'],
  },
  B6: {
    name: 'Erzwungene Umstiege',
    description: 'Wie oft haben die Regeln alle zum Umstieg gezwungen? Zur Hälfte Eingriffe seit dem Start (Konsens oder Arbeitsnachweis geändert, Ausgabeplan geändert oder Verbrennung eingeführt, Spaltung im Streit), zur Hälfte geplante Regeländerungen, die alle Betreiber binden, per Hard Fork oder per Abstimmung, je fünf Jahre. 0 Änderungen = 10, 1 = 8, 2 = 6, 3 = 5, 4 = 3, fallend bis 1 bei 10. Ein Wert unter einer Änderung je fünf Jahre zählt als 0. Gesperrte oder verschobene Guthaben zählen nur in B5. Der Start eines Netzes ist keine Regeländerung, auch wenn es als Abspaltung von einer anderen Kette begann.',
    labels: ['Fast nie zum Umstieg gezwungen', 'Selten', 'Mehrfach', 'Immer wieder'],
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
      'Anteil der Stimmrechte in der Governance, der bei Insidern liegt. 100 %, wenn eine Firma oder Stiftung allein entscheidet. „k. A.“, wenn es keine Abstimmung gibt und niemand die Regeln allein ändern kann, weil jeder Betreiber eine Änderung selbst übernehmen muss. Weniger Insider-Kontrolle ist besser.',
    labels: [
      'Insider < 20 % der Stimmrechte',
      'Insider 20–40 %',
      'Insider 40–60 %',
      'Insider > 60 % oder eine Stelle entscheidet allein',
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
