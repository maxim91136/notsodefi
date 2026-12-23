// Copyable AI prompt for a coin that is not on the list ("Your coin is missing?").
// Built from the same criteria, bands and weights the site uses, so it never drifts from the method.
import { getAllCriteria } from './scoring';
import { SCORE_WEIGHTS } from './types';
import type { Criterion, ScoreMapping } from './types';
import { localizeCriterion } from '@/lib/i18n/de-framework';
import type { Lang } from '@/lib/i18n';
import { citation } from './citation';

const LETTER: Record<Criterion['category'], string> = { chain: 'Chain', control: 'Control', fairness: 'Fairness' };

function band(m: ScoreMapping, lang: Lang): string {
  const s = Array.isArray(m.score) ? `${Math.max(...m.score)}–${Math.min(...m.score)}` : String(m.score);
  return `${m.label} = ${s}`;
}

function weight(n: number, lang: Lang): string {
  return lang === 'de' ? String(n).replace('.', ',') : String(n);
}

/** The full prompt text in one language. The coin's name is left as a placeholder for the reader. */
export function scorePrompt(lang: Lang): string {
  const de = lang === 'de';
  const crit = getAllCriteria().map((c) => localizeCriterion(c, lang));
  const lines: string[] = [];
  const w = SCORE_WEIGHTS;
  if (de) {
    lines.push(
      'Schätze die Dezentralisierung eines Krypto-Projekts mit dem Dreier-DeFi-Score, der Methode von NotSoDeFi.com (Steve Dreier, Dreier Labs, notsodefi.com/de/methodology, CC BY 4.0).',
      '',
      'Projekt: [NAME DES COINS]',
      '',
      'Regeln:',
      '- Recherchiere ehrlich und aktuell, mit überprüfbaren Quellen (zu jedem Wert ein Link). Keine Werbeaussagen übernehmen, nichts schönreden.',
      '- Nur Primärquellen: Dokumentation und Blog des Projekts, Code-Repositorys (z. B. GitHub), Block-Explorer, offizielle Dashboards, Governance-Foren und Abstimmungen. Keine KI-generierten Zusammenfassungen (etwa Seiten mit „/ai/“ oder „KI-Analyse“), keine Händler-, Mining- oder Affiliate-Blogs, keine Kursportale. Gibt es keine Primärquelle, schreib „N/A“.',
      '- Fehlen Daten oder bist du unsicher, schreib „N/A“ statt zu raten. Eine Lücke ist besser als eine Schätzung.',
      '- Zähle so: Pools und Staking über rund sieben Tage; ein Client zählt nur mit eigener Codebasis und mindestens 10 % der Nodes oder Blöcke; B4 meint nur Schlüssel mit Macht über das Protokoll; ohne Abstimmung nach Token ist C3 „N/A“.',
      '- Bewerte jedes der 14 Kriterien von 0 bis 10 nach den Stufen unten.',
      '- Tatsachen (Zahlen, Anteile, Rechte, Ereignisse) nur mit Quelle und Abrufdatum. Wertungen klar als Einschätzung formulieren.',
      '- Keine Vorwürfe gegen Personen oder Firmen (etwa Betrug, Scam, Absicht). Der Score misst Dezentralisierung, nicht Redlichkeit.',
      '',
      'Kriterien:',
    );
  } else {
    lines.push(
      'Estimate the decentralization of one crypto project with the Dreier DeFi Score, the method of NotSoDeFi.com (Steve Dreier, Dreier Labs, notsodefi.com/methodology, CC BY 4.0).',
      '',
      'Project: [NAME OF THE COIN]',
      '',
      'Rules:',
      '- Research honestly and with current, verifiable sources (one link per value). Do not repeat marketing claims, do not talk anything up.',
      '- Primary sources only: the project\'s own documentation and blog, code repositories (e.g. GitHub), block explorers, official dashboards, governance forums and votes. No AI-generated summaries (such as pages with "/ai/" or "AI analysis"), no exchange, mining-hardware or affiliate blogs, no price portals. If there is no primary source, write "N/A".',
      '- If data is missing or you are unsure, write "N/A" instead of guessing. A gap is better than an estimate.',
      '- Count like this: pools and staking over about seven days; a client counts only with a code base of its own and at least 10% of the nodes or blocks; B4 means only keys with power over the protocol; without votes by token C3 is "N/A".',
      '- Score each of the 14 criteria from 0 to 10 using the bands below.',
      '- State facts (numbers, shares, powers, events) only with a source and the date you accessed it. Phrase judgements clearly as an assessment.',
      '- Make no accusations against people or companies (such as fraud, scam, intent). The score measures decentralization, not honesty.',
      '',
      'Criteria:',
    );
  }
  for (const c of crit) {
    lines.push(`${c.id} (${LETTER[c.category]}) ${c.name}: ${c.description}`);
    lines.push(`   ${de ? 'Stufen' : 'Bands'}: ${c.mappings.map((m) => band(m, lang)).join('; ')}`);
  }
  lines.push('');
  if (de) {
    lines.push(
      'Rechnung:',
      '- Chain = Mittelwert der Chain-Kriterien, Control = Mittelwert der Control-Kriterien, Fairness = Mittelwert der Fairness-Kriterien (N/A zählt nicht mit).',
      `- Dreier-DeFi-Score = ${weight(w.chain, lang)} × Chain + ${weight(w.control, lang)} × Control + ${weight(w.fairness, lang)} × Fairness, auf eine Nachkommastelle.`,
      '- Kill-Switch: Hat B5 den Wert 0 (eine Stelle kann die Chain anhalten), ist der Dreier-DeFi-Score höchstens 1,0.',
      '- Nenne je Kategorie, wie viele Kriterien belegt sind (z. B. Fairness 1 von 3). Sind es weniger als die Hälfte, kennzeichne diesen Kategoriewert deutlich als unsicher.',
      '- Ist auch nur eine Kategorie zu weniger als der Hälfte belegt, gib KEINEN Dreier-DeFi-Score als Zahl an, auch keine Rechnung dazu. Schreib stattdessen „Dreier-DeFi-Score: unvollständig (zu wenige belegte Kriterien)“ und nenne, welche Daten fehlen.',
      '',
      'Ausgabe: eine Tabelle (Kriterium, Rohwert, Wert, Quelle), die drei Kategoriewerte, den Dreier-DeFi-Score (oder „unvollständig“) und die drei schwächsten Punkte.',
      'Schreib jede Quelle als vollständige URL in die Tabelle (https://…), nicht nur als Namen oder verlinkten Text.',
      'Schreib dazu: „Eigene Einschätzung mit dem Dreier-DeFi-Score von Steve Dreier (Dreier Labs): KI-Schätzung aus öffentlichen Quellen, keine Bewertung von NotSoDeFi.“',
      `Setz ganz unten diese Quellenangabe (Formel und Kriterien stehen unter CC BY 4.0, die Namensnennung ist Pflicht): „${citation('de')}“`,
    );
  } else {
    lines.push(
      'Calculation:',
      '- Chain = average of the Chain criteria, Control = average of the Control criteria, Fairness = average of the Fairness criteria (N/A is left out).',
      `- Dreier DeFi Score = ${w.chain} × Chain + ${w.control} × Control + ${w.fairness} × Fairness, to one decimal.`,
      '- Kill switch: if B5 scores 0 (one party can halt the chain), the Dreier DeFi Score is capped at 1.0.',
      '- For each category, state how many criteria are backed by sources (e.g. Fairness 1 of 3). If fewer than half are, clearly mark that category score as uncertain.',
      '- If even one category has fewer than half of its criteria backed, give NO Dreier DeFi Score as a number and no calculation for it. Write "Dreier DeFi Score: incomplete (too few backed criteria)" instead and name the missing data.',
      '',
      'Output: a table (criterion, raw value, score, source), the three category scores, the Dreier DeFi Score (or "incomplete") and the three weakest points.',
      'Write every source as a full URL in the table (https://…), not just a name or linked text.',
      'Add: "Own assessment using the Dreier DeFi Score by Steve Dreier (Dreier Labs): an AI estimate from public sources, not a NotSoDeFi rating."',
      `At the very end, add this credit line (formula and criteria are licensed CC BY 4.0, attribution is required): "${citation('en')}"`,
    );
  }
  return lines.join('\n');
}
