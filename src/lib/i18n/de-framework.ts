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
      'Anzahl getrennt gezählter Poolnamen oder Anbieter, die zusammen mehr als die Hälfte der Rechenleistung oder des Stakes halten und beeinflussen könnten, welche gültige Kette sich durchsetzt. Braucht die Finalität zwei Drittel des Stimmgewichts, kann mehr als ein Drittel sie durch Nichtteilnahme blockieren; diese Lesart geht in die Spanne ein. Ein Pool ohne Betreiber, bei dem die Miner Blöcke unter sich aufteilen, zählt nicht als Beteiligter. Höher ist besser.',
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
      'Anteil der fünf größten Mining-Pools oder Staking-Anbieter an Rechenleistung oder Stake. In der Spanne gilt immer dieselbe Lesart wie bei A1. Weniger Konzentration ist besser.',
    labels: ['Hervorragend (< 25 %)', 'Gut (25–40 %)', 'Mittel (40–60 %)', 'Kritisch (> 60 %)'],
  },
  A3: {
    name: 'Unabhängigkeit der Clients',
    description:
      'Anzahl unabhängig entwickelter Full-Node-Programme. Zeigt, wie widerstandsfähig das Netz gegen Fehler in einer einzigen Codebasis und gegen Kontrolle durch einen Beteiligten ist.',
    labels: [
      'Hervorragend (≥ 3 Clients)',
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
      'Wie viele Hebel hat die stärkste einzelne Organisation oder geschlossene Gruppe in der Hand? (1) Sie bezahlt die Leute, die Code in das meistbenutzte Programm übernehmen. (2) Sie führt den Fahrplan oder den Entscheidungsweg. (3) Sie hält die Kasse des Projekts. Start bei 9, minus 2 je Hebel, minus 1, wenn er nur teilweise (mindestens ein Drittel, oder Fahrplan ohne Entscheidungsweg) oder nur teilweise belegt in einer Hand liegt. Unter 3 nur, wenn eine Organisation die Regeln nachweislich allein ändern oder durchsetzen kann.',
    labels: [
      'Kein Hebel',
      'Ein Hebel oder zwei zum Teil',
      'Zwei oder alle drei Hebel in einer Hand',
      'Eine Organisation kann die Regeln allein ändern',
    ],
  },
  B2: {
    name: 'Eigentum an Repository und Protokoll',
    description:
      'Wie viele Personen haben in den letzten zwölf Monaten Code in den Hauptzweig des meistbenutzten Programms übernommen? Gezählt wird doppelt: nach Köpfen (1 Person = 2, 3 = 4, 7 = 6, ab 10 = 8, dazwischen gleitend) und nach der wirksamen Zahl, die kleiner ist, wenn eine Person das meiste übernimmt. Der Wert ist das Mittel aus beiden. Wer sie bezahlt, zählt in B1, weitere Programme zählen in A3.',
    labels: [
      '10 oder mehr Personen',
      'Etwa 5 bis 9 Personen',
      'Weniger als etwa 5 Personen',
    ],
  },
  B3: {
    name: 'Kontrolle über Marke und Frontend',
    description:
      'Wem gehören Name und Hauptseite? Start bei 9, minus 2, wenn eine Organisation die Marke eingetragen hat und für das Netz beansprucht, minus 1, wenn eine Organisation, eine geschlossene Gruppe oder ein unbekannter Betreiber die Hauptseite betreibt. Unter 6 nur, wenn Name und alle wesentlichen Zugänge einer Organisation gehören.',
    labels: [
      'Name nicht für eine Organisation eingetragen',
      'Eine Organisation hält die Marke oder mehr',
      'Name und alle Zugänge gehören einer Organisation',
    ],
  },
  B4: {
    name: 'Treasury und Upgrade-Schlüssel',
    description:
      'Wer hält die Schlüssel zu einer Kasse oder zu Upgrades mit Macht über das Protokoll? Zählt nicht mit, wenn eine Quelle zeigt, dass es solche Schlüssel nicht gibt. Mehr unabhängige Unterzeichner sind besser.',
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
    description: 'Wie oft haben die Regeln alle zum Umstieg gezwungen? Zur Hälfte Eingriffe seit dem Start (Konsens oder Arbeitsnachweis geändert, Ausgabeplan geändert oder Verbrennung eingeführt, Spaltung im Streit), zur Hälfte geplante Regeländerungen, die alle Betreiber binden, per Hard Fork oder per Abstimmung, je fünf Jahre. 0 Änderungen = 10, 1 = 8, 2 = 6, 3 = 5, 4 = 3, fallend bis 1 bei 10. Ein Wert unter einer Änderung je fünf Jahre zählt als 0. Gesperrte oder verschobene Guthaben zählen nur in B5. Der Start eines Netzes ist keine Regeländerung, auch wenn es als Abspaltung von einer anderen Kette begann. Eine Spaltung im Streit zählt für die Seite, die ihre Regeln geändert hat. Soft Forks zählen bei keinem Netz.',
    labels: ['Fast nie zum Umstieg gezwungen', 'Selten', 'Mehrfach', 'Immer wieder'],
  },
  C1: {
    name: 'Fairness des Starts / Premine',
    description:
      'Anteil der Coins, die vor dem öffentlichen Start für Team, Investoren oder Stiftung erzeugt, zugeteilt oder verkauft wurden. Es zählt nur, was getan wurde, nicht was angekündigt war. Haben Gründer am Anfang selbst geschürft, geht dieser Vorsprung in die Spanne ein. Weniger ist besser.',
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
      'Anteil am heutigen Angebot, der nachweislich an Gründer, Gründungsfirma, Team, Investoren oder Stiftung ging, durch Zuteilung oder eigenes Schürfen. Sind nur Grenzen belegt, gehen alle in die Spanne ein. Weniger ist besser.',
    labels: ['Insider < 20 % des Angebots', 'Insider 20–40 %', 'Insider 40–60 %', 'Insider > 60 %'],
  },
  C3: {
    name: 'Kontrolle über die Governance',
    description:
      'Anteil der Stimmrechte in der Governance, der bei Insidern liegt. 100 %, wenn eine Firma oder Stiftung allein entscheidet. Trifft nicht zu, wenn es keine Abstimmung gibt und niemand die Regeln allein ändern kann, weil jeder Betreiber eine Änderung selbst übernehmen muss. Weniger Insider-Kontrolle ist besser.',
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
