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

/** The full prompt text in one language. Without a name the reader fills in the placeholder. */
export function scorePrompt(lang: Lang, coin = ''): string {
  const de = lang === 'de';
  const crit = getAllCriteria().map((c) => localizeCriterion(c, lang));
  const lines: string[] = [];
  const w = SCORE_WEIGHTS;
  if (de) {
    lines.push(
      'Schätze die Dezentralisierung eines Krypto-Projekts mit dem Dreier-DeFi-Score, der Methode von NotSoDeFi.com (Steve Dreier, Dreier Labs, notsodefi.com/de/methodology, CC BY 4.0).',
      '',
      `Projekt: ${coin || '[NAME DES COINS]'}`,
      '',
      'Regeln:',
      '- Prüfe zuerst, ob du im Web suchen kannst. Wenn nicht, sag das im ersten Satz und trage keine Werte aus dem Gedächtnis ein.',
      '- Recherchiere, bevor du wertest: Suche zu jedem der 14 Kriterien einzeln im Web, mit mehreren Suchbegriffen und an mehreren Primärquellen. „N/A“ ist erst nach erfolgloser Suche erlaubt. Die Regeln gegen das Raten ersetzen die Suche nicht.',
      '- Als Quelle zählt nur eine Seite, die du jetzt wirklich geöffnet hast: die genaue Unterseite, auf der die Angabe steht (keine Startseite), mit Abrufdatum dahinter. Nenne nie eine Seite, die du nicht geöffnet hast, und vergib keinen Wert aus dem Gedächtnis, auch nicht bei den Einschätzungen B1–B3.',
      '- Schreib zu jedem „N/A“, wo du gesucht hast (URLs) und was dort fehlte. Konntest du zu einem Kriterium nicht suchen (etwa wegen eines Limits), schreib „nicht recherchiert“ (zählt wie N/A).',
      '- Liefere das Ergebnis vollständig in einer Antwort. Frag nicht erst, ob du gründlicher recherchieren sollst.',
      '- Die Chain-Kriterien setzen eine eigene Chain voraus. Hat das Projekt keine (ein Protokoll oder Token auf anderen Chains), sag das ganz oben: Modell 1.0 regelt diesen Fall nicht. Kennzeichne dann bei jedem Wert, ob er zum Projekt selbst oder zur Chain darunter gehört.',
      '- Recherchiere ehrlich und aktuell, mit überprüfbaren Quellen (zu jedem Wert ein Link). Keine Werbeaussagen übernehmen, nichts schönreden.',
      '- Nur Primärquellen: Dokumentation und Blog des Projekts, Code-Repositorys (z. B. GitHub), Block-Explorer, offizielle Dashboards, Governance-Foren und Abstimmungen. Keine KI-generierten Zusammenfassungen (etwa Seiten mit „/ai/“ oder „KI-Analyse“), keine Händler-, Mining- oder Affiliate-Blogs, keine Kursportale. Findest du nach der Suche keine Primärquelle, schreib „N/A“.',
      '- Fehlen Daten oder bist du unsicher, schreib „N/A“ statt zu raten. Eine Lücke ist besser als eine Schätzung.',
      '- Zähle so: Pools und Staking über rund sieben Tage; ein Client zählt nur mit eigener Codebasis und mindestens 10 % der Nodes oder Blöcke; B4 meint nur Schlüssel mit Macht über das Protokoll; C3 ist „N/A“, wenn es keine Abstimmung gibt und niemand die Regeln allein ändern kann; entscheidet eine Firma oder Stiftung allein, sind es 100 %. A1 und A2 zählen Betreiber, nicht Plätze oder Adressen: Mehrere Validatoren oder Pools desselben Betreibers werden zusammengezählt. Die Beschriftung einer Adresse in einem Explorer belegt nicht, wem sie gehört, solange der Inhaber es nicht selbst bestätigt.',
      '- Bewerte jedes der 14 Kriterien von 0 bis 10 nach den Stufen unten.',
      '- Tatsachen (Zahlen, Anteile, Rechte, Ereignisse) nur mit Quelle und Abrufdatum. Wertungen klar als Einschätzung formulieren.',
      '- Keine Vorwürfe gegen Personen oder Firmen (etwa Betrug, Scam, Absicht). Der Score misst Dezentralisierung, nicht Redlichkeit.',
      '',
      'Stand der Regeln: Modell 1.0, fest seit dem 26. Dezember 2026.',
      '',
      'Kriterien:',
    );
  } else {
    lines.push(
      'Estimate the decentralization of one crypto project with the Dreier DeFi Score, the method of NotSoDeFi.com (Steve Dreier, Dreier Labs, notsodefi.com/methodology, CC BY 4.0).',
      '',
      `Project: ${coin || '[NAME OF THE COIN]'}`,
      '',
      'Rules:',
      '- First check whether you can search the web. If you cannot, say so in your first sentence and do not fill in any values from memory.',
      '- Research before you score: search the web for each of the 14 criteria separately, with several search terms and in several primary sources. "N/A" is allowed only after a search came up empty. The rules against guessing do not replace the search.',
      '- A source is only a page you actually opened just now: the exact subpage that states the fact (not a home page), followed by the date you accessed it. Never cite a page you did not open, and do not give any value from memory, including the judgements B1–B3.',
      '- For every "N/A", write where you searched (URLs) and what was missing there. If you could not search for a criterion (for example because of a limit), write "not researched" (counts like N/A).',
      '- Deliver the complete result in one answer. Do not ask first whether you should research more thoroughly.',
      '- The Chain criteria assume a chain of its own. If the project has none (a protocol or token on other chains), say so at the very top: model 1.0 does not cover this case. Then mark for each value whether it belongs to the project itself or to the chain underneath.',
      '- Research honestly and with current, verifiable sources (one link per value). Do not repeat marketing claims, do not talk anything up.',
      '- Primary sources only: the project\'s own documentation and blog, code repositories (e.g. GitHub), block explorers, official dashboards, governance forums and votes. No AI-generated summaries (such as pages with "/ai/" or "AI analysis"), no exchange, mining-hardware or affiliate blogs, no price portals. If your search finds no primary source, write "N/A".',
      '- If data is missing or you are unsure, write "N/A" instead of guessing. A gap is better than an estimate.',
      '- Count like this: pools and staking over about seven days; a client counts only with a code base of its own and at least 10% of the nodes or blocks; B4 means only keys with power over the protocol; C3 is "N/A" if there is no vote and nobody can change the rules alone; if one company or foundation decides alone, it is 100%. A1 and A2 count operators, not slots or addresses: several validators or pools run by the same operator are added together. A label an explorer puts on an address does not show who owns it unless the owner confirms it.',
      '- Score each of the 14 criteria from 0 to 10 using the bands below.',
      '- State facts (numbers, shares, powers, events) only with a source and the date you accessed it. Phrase judgements clearly as an assessment.',
      '- Make no accusations against people or companies (such as fraud, scam, intent). The score measures decentralization, not honesty.',
      '',
      'State of the rules: model 1.0, frozen since 26 December 2026.',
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
      `- Dreier-DeFi-Score = ${weight(w.chain, lang)} × Chain + ${weight(w.control, lang)} × Control + ${weight(w.fairness, lang)} × Fairness, auf eine Nachkommastelle. Das ist eine einzelne Rechnung: NotSoDeFi gibt eine Spanne aus vielen Varianten an.`,
      '- Spanne: Gib zusätzlich an, wie weit der Wert sich bewegt, wenn du die Gewichte (Chain 0,3–0,5, Control 0,3–0,5, Fairness 0,1–0,3, auf Summe 1) und deine Einschätzungen B1–B3 um je ±1 änderst. Die genaue Spanne (20.000 Durchläufe, fester Startwert) rechnet der Rechner auf notsodefi.com/de/calculator aus deinen Rohwerten.',
      '- B5: 10 kein belegter Eingriff; 6 kleiner Kreis, nur Fehler- oder Angreifer-Coins, oder ein breiter Hard Fork auf gültige Guthaben; 3 kleiner Kreis macht gültige Zahlungen rückgängig oder hält die ganze laufende Kette bewusst an (ein Neustart, der alle Guthaben erhält, zählt 6); 0 eine Stelle allein kann anhalten oder einfrieren.',
      '- B6: Zähle (1) Eingriffe seit dem Start (Konsens oder Arbeitsnachweis geändert, Ausgabeplan geändert oder Verbrennung eingeführt, Spaltung im Streit) und (2) geplante Hard Forks je fünf Jahre. Beides läuft durch die Skala 0 → 10, 1 → 8, 2 → 6, 3 → 5, 4 → 3, fallend bis 1 bei 10. Der Wert ist der Mittelwert. Der Start eines Netzes ist keine Regeländerung, auch als Abspaltung.',
      '- Kill-Switch: Hat B5 den Wert 0 (eine Stelle kann die Chain anhalten), ist der Dreier-DeFi-Score höchstens 1,0.',
      '- Nenne je Kategorie, wie viele Kriterien belegt sind (z. B. Fairness 1 von 3). Sind es weniger als die Hälfte, kennzeichne diesen Kategoriewert deutlich als unsicher.',
      '- Ist auch nur eine Kategorie zu weniger als der Hälfte belegt, gib KEINEN Dreier-DeFi-Score als Zahl an, auch keine Rechnung dazu. Schreib stattdessen „Dreier-DeFi-Score: unvollständig (zu wenige belegte Kriterien)“ und nenne, welche Daten fehlen.',
      '',
      'Ausgabe: eine Tabelle (Kriterium, Rohwert, Wert, Quelle), die drei Kategoriewerte, den Dreier-DeFi-Score (oder „unvollständig“) und die drei schwächsten Punkte.',
      'Bei „N/A“ steht in der Spalte Quelle „gesucht:“ und die URLs.',
      'Schreib jede Quelle als vollständige URL in die Tabelle (https://…), nackt und jede nur einmal, mehrere durch ein Leerzeichen getrennt. Kein Markdown-Link, kein HTML (auch kein <br>).',
      'Schreib dazu: „Eigene Einschätzung mit dem Dreier-DeFi-Score von Steve Dreier (Dreier Labs): KI-Schätzung aus öffentlichen Quellen, keine Bewertung von NotSoDeFi.“',
      `Setz ganz unten diese Quellenangabe (Formel und Kriterien stehen unter CC BY 4.0, die Namensnennung ist Pflicht): „${citation('de')}“`,
    );
  } else {
    lines.push(
      'Calculation:',
      '- Chain = average of the Chain criteria, Control = average of the Control criteria, Fairness = average of the Fairness criteria (N/A is left out).',
      `- Dreier DeFi Score = ${w.chain} × Chain + ${w.control} × Control + ${w.fairness} × Fairness, to one decimal. This is a single calculation: NotSoDeFi states a range from many variations.`,
      '- Range: also state how far the value moves when you vary the weights (Chain 0.3–0.5, Control 0.3–0.5, Fairness 0.1–0.3, scaled to 1) and your judgements B1–B3 by ±1. The exact range (20,000 runs, fixed start value) is calculated from your raw values by the calculator on notsodefi.com/calculator.',
      '- B5: 10 no documented intervention; 6 small circle with only bug or attacker coins, or a broad hard fork on valid balances; 3 small circle reverses valid payments or deliberately stops the whole running chain (a restart that keeps all balances counts 6); 0 one party alone can halt or freeze.',
      '- B6: count (1) interventions since launch (consensus or proof of work changed, money schedule changed or burn introduced, split in dispute) and (2) planned hard forks per five years. Both go through the scale 0 → 10, 1 → 8, 2 → 6, 3 → 5, 4 → 3, falling to 1 at 10. The value is their average. The launch of a network is not a rule change, even as a split.',
      '- Kill switch: if B5 scores 0 (one party can halt the chain), the Dreier DeFi Score is capped at 1.0.',
      '- For each category, state how many criteria are backed by sources (e.g. Fairness 1 of 3). If fewer than half are, clearly mark that category score as uncertain.',
      '- If even one category has fewer than half of its criteria backed, give NO Dreier DeFi Score as a number and no calculation for it. Write "Dreier DeFi Score: incomplete (too few backed criteria)" instead and name the missing data.',
      '',
      'Output: a table (criterion, raw value, score, source), the three category scores, the Dreier DeFi Score (or "incomplete") and the three weakest points.',
      'For "N/A", the source column says "searched:" followed by the URLs.',
      'Write every source as a full URL in the table (https://…), bare and each only once, several separated by a space. No Markdown link, no HTML (no <br> either).',
      'Add: "Own assessment using the Dreier DeFi Score by Steve Dreier (Dreier Labs): an AI estimate from public sources, not a NotSoDeFi rating."',
      `At the very end, add this credit line (formula and criteria are licensed CC BY 4.0, attribution is required): "${citation('en')}"`,
    );
  }
  return lines.join('\n');
}
