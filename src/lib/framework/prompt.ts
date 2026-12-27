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
  // A band without an upper end has one number: the score of its start.
  const s = !Array.isArray(m.score) ? String(m.score) : Number.isFinite(m.max) ? `${Math.max(...m.score)}–${Math.min(...m.score)}` : String(m.score[0]);
  return `${m.label} = ${s}`;
}

function weight(n: number, lang: Lang): string {
  return lang === 'de' ? String(n).replace('.', ',') : String(n);
}

/**
 * The full prompt text in one language. Without a name the reader fills in the placeholder.
 * For a listed network `rating` is the page of its rating. The prompt gives no number, so the AI is not steered towards it.
 */
export function scorePrompt(lang: Lang, coin = '', rating?: string): string {
  const de = lang === 'de';
  const crit = getAllCriteria().map((c) => localizeCriterion(c, lang));
  const lines: string[] = [];
  const w = SCORE_WEIGHTS;
  const name = coin || (de ? '[NAME DES COINS]' : '[NAME OF THE COIN]');
  // The search comes first: assistants that are handed a long rubric tend to answer from memory.
  const queries = [
    'Nakamoto coefficient', 'top validators or mining pools share', 'client software share', 'node hosting cloud share',
    'full node count', 'foundation company control trademark', 'core repository maintainers', 'upgrade keys multisig treasury',
    'outage halt restart frozen funds', 'hard fork upgrade history', 'initial token allocation insiders', 'governance voting power insiders',
  ].map((q) => `- ${name} ${q}`);
  if (de) {
    lines.push(
      `Suche jetzt im Web nach aktuellen Daten zu ${name}. Führe diese Suchen aus, bevor du antwortest, und öffne die besten Treffer. Nenne keine Zahl und keine Quelle, die du nicht gefunden hast:`,
      ...queries,
      '',
      `Schätze danach die Dezentralisierung von ${name} mit dem Dreier-DeFi-Score, der Methode von NotSoDeFi.com (Steve Dreier, Dreier Labs, notsodefi.com/de/methodology, CC BY 4.0). Antworte auf Deutsch und vollständig in einer Antwort, ohne vorher nachzufragen.`,
      '',
      `Projekt: ${name}`,
      '',
      'Zuerst: Wie ist das Netz gesichert? Sag im ersten Absatz, ob Proof of Work (Algorithmus), Proof of Stake, ein anderes Verfahren oder keine eigene Chain (Token oder Protokoll).',
      '',
      'Regeln:',
      '- Arbeite mit dem, was du findest. Am besten sind Primärquellen (Projekt-Doku, Code, Explorer, offizielle Dashboards, Governance-Foren). Gute Zweitquellen (etablierte Daten- und Analyseseiten, Fachmedien) sind ausdrücklich erlaubt. Keine KI-generierten Seiten. Hinter jeder Zahl steht die Seite, auf der genau diese Zahl zu lesen ist.',
      '- Kennzeichne jeden Wert: „belegt“ (Primärquelle), „unsicher“ (Zweitquelle, älterer Stand oder nur näherungsweise passend, mit einem Satz warum) oder „Einschätzung“ (dein begründetes Urteil aus den gefundenen Fakten).',
      '- Suche zu allen 14 Kriterien. Findest du nichts Brauchbares, schreib „unbekannt“, dahinter „gesucht:“ mit der Suchanfrage. Unbekanntes bringt keine Punkte und kostet keine: Es bekommt keine Note und fließt nicht ein. Schreib „trifft nicht zu“ nur, wenn eine Quelle zeigt, dass es den Hebel nicht gibt; auch das fließt nicht ein.',
      '- Deckt eine Quelle nur den erkennbaren Teil ab, nenne Untergrenze und Obergrenze; beide gehen in die Spanne, für die einzelne Note zählt das Mittel ihrer Noten. Ohne belegte Obergrenze ist das Kriterium unbekannt und wird nicht benotet.',
      '- Hart bleibt: keine erfundenen Zahlen oder Quellen, keine Vorwürfe gegen Personen oder Firmen (etwa Betrug, Scam, Absicht).',
      '- Zähle so: Pools und Staking über rund sieben Tage; ein Client zählt nur mit eigener Codebasis und mindestens 10 % der Nodes oder Blöcke; B1 zählt die drei Hebel, B2 Personen aus dem Verlauf des Repositorys im angegebenen Zeitraum, B3 nur Marke und Hauptseite; B4 meint nur Schlüssel mit Macht über das Protokoll; bei C1 zählt nur Getanes, keine Ankündigung; C2 ist, was nachweislich an Insider ging, auch durch eigenes Schürfen; C3 trifft nicht zu, wenn es keine Abstimmung gibt und niemand die Regeln allein ändern kann; entscheidet eine Firma oder Stiftung allein, sind es 100 %. A1 und A2 zählen Betreiber, nicht Plätze oder Adressen: bei Proof of Work Mining-Pools nach Blöcken, bei Proof of Stake Staking-Anbieter nach Stake. A1 heißt „mehr als die Hälfte“. Bei Proof of Stake nenn zusätzlich „mehr als ein Drittel“ (damit lässt sich die Bestätigung anhalten). Ist ein Teil keinem Anbieter zugeordnet, nenn beide Lesarten: am zugeordneten Teil (das ist der Wert) und am Ganzen, mit dem unbekannten Anteil. Gibt es nur eine Zahl für Validatoren oder Pools ohne Zusammenfassung nach Betreibern, nimm sie und kennzeichne sie als unsicher.',
      '- Die Chain-Kriterien setzen eine eigene Chain voraus. Hat das Projekt keine (ein Protokoll oder Token auf anderen Chains), sag das ganz oben. Dann beschreiben A1 bis A5 die Chain darunter; kennzeichne diese Werte so. B1 bis B5 und C1 bis C3 meinen das Projekt selbst, B6 zählt seine Protokoll-Upgrades.',
      '',
      'Einstiegskosten (nur anzeigen, nicht benoten): Was braucht eine eigene Node laut Projektdoku (Arbeitsspeicher, Platte, Mindestwert oder Empfehlung)? Was ist die Mindestpflicht, um mitzubestimmen (Einsatz, Gebühren, Gerät), ab welchem Betrag oder welcher Leistung wirkt man tatsächlich mit, und was kostet der Betrieb im Monat?',
      '',
      'Wer hat die Schlüssel? Beantworte am Ende je in einem Satz mit Quelle: Wer kann anhalten oder einfrieren? Wer kann die Regeln ändern? Wer kontrolliert Name und Zugang? Wer hält Kasse und Upgrade-Schlüssel?',
      '',
      'Stand der Regeln: Modell 1.2 vom 27. Dezember 2026.',
      '',
      'Kriterien:',
    );
  } else {
    lines.push(
      `Search the web now for current data on ${name}. Run these searches before you answer, and open the best results. Do not state any number or source you did not find:`,
      ...queries,
      '',
      `Then estimate the decentralization of ${name} with the Dreier DeFi Score, the method of NotSoDeFi.com (Steve Dreier, Dreier Labs, notsodefi.com/methodology, CC BY 4.0). Give the complete result in one answer, without asking first.`,
      '',
      `Project: ${name}`,
      '',
      'First: how is the network secured? Say in the first paragraph whether it is proof of work (which algorithm), proof of stake, another method, or no chain of its own (a token or protocol).',
      '',
      'Rules:',
      '- Work with what you find. Primary sources are best (project docs, code, explorers, official dashboards, governance forums). Good secondary sources (established data and analysis sites, trade media) are explicitly allowed. No AI-generated pages. Next to every number stands the page where exactly that number can be read.',
      '- Mark every value: "backed" (primary source), "unsure" (secondary source, older date or only an approximate fit, with one sentence why) or "assessment" (your reasoned judgement from the facts you found).',
      '- Search for all 14 criteria. If you find nothing usable, write "unknown", followed by "searched:" and the query. What is unknown brings no points and costs none: it gets no score and is not counted. Write "does not apply" only if a source shows that the lever does not exist; that is not counted either.',
      '- If a source covers only the identifiable part, state a lower and an upper bound; both go into the range, and the single score uses the average of their points. Without a documented upper bound the criterion is unknown and gets no score.',
      '- Hard limits: no invented numbers or sources, no accusations against people or companies (such as fraud, scam, intent).',
      '- Count like this: pools and staking over about seven days; a client counts only with a code base of its own and at least 10% of the nodes or blocks; B1 counts the three levers, B2 people from the history of the repository in the stated period, B3 only trademark and main website; B4 means only keys with power over the protocol; for C1 only what was done counts, no announcements; C2 is what demonstrably went to insiders, their own mining included; C3 does not apply if there is no vote and nobody can change the rules alone; if one company or foundation decides alone, it is 100%. A1 and A2 count operators, not slots or addresses: mining pools by blocks at proof of work, staking providers by stake at proof of stake. A1 means "more than half". At proof of stake also state "more than one third" (enough to stop finality). If part is attributed to no provider, give both readings: of the attributed part (that is the value) and of the whole, with the unknown share. If there is only a figure for validators or pools that is not grouped by operator, use it and mark it unsure.',
      '- The Chain criteria assume a chain of its own. If the project has none (a protocol or token on other chains), say so at the very top. Then A1 to A5 describe the chain underneath; mark these values that way. B1 to B5 and C1 to C3 mean the project itself, B6 counts its protocol upgrades.',
      '',
      'Cost of entry (show, do not score): what does a node of your own need according to the project docs (memory, disk, minimum or recommendation)? What is the formal minimum to take part in deciding (stake, fees, device), from what amount or power do you actually take part, and what does running it cost per month?',
      '',
      'Who has the keys? At the end answer each in one sentence with a source: who can halt or freeze? Who can change the rules? Who controls the name and the access? Who holds treasury and upgrade keys?',
      '',
      'State of the rules: model 1.2 of 27 December 2026.',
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
      '- Chain = Mittelwert der Chain-Kriterien, Control = Mittelwert der Control-Kriterien, Fairness = Mittelwert der Fairness-Kriterien. „Unbekannt“ und „trifft nicht zu“ zählen nicht mit.',
      `- Dreier-DeFi-Score = ${weight(w.chain, lang)} × Chain + ${weight(w.control, lang)} × Control + ${weight(w.fairness, lang)} × Fairness, auf eine Nachkommastelle. Das ist eine einzelne Rechnung: NotSoDeFi gibt eine Spanne aus vielen Varianten an.`,
      '- Spanne: Gib zusätzlich an, wie weit der Wert sich bewegt, wenn du die Gewichte (Chain 0,3–0,5, Control 0,3–0,5, Fairness 0,1–0,3, auf Summe 1) und deine Einschätzungen B1–B3 um je ±1 änderst. Die genaue Spanne (20.000 Durchläufe, fester Startwert) rechnet der Rechner auf notsodefi.com/de/calculator aus deinen Rohwerten. Nenne nur das Endergebnis mit Spanne, ohne Rechenweg, Formelsatz und Korrekturen.',
      '- B5: 10 kein belegter Eingriff; 6 kleiner Kreis, nur Fehler- oder Angreifer-Coins, oder ein breiter Hard Fork auf gültige Guthaben; 3 kleiner Kreis macht gültige Zahlungen rückgängig oder hält die ganze laufende Kette bewusst an (ein Neustart, der alle Guthaben erhält, zählt 6); 0 eine Stelle allein kann anhalten oder einfrieren.',
      '- B6: Zähle (1) Eingriffe seit dem Start (Konsens oder Arbeitsnachweis geändert, Ausgabeplan geändert oder Verbrennung eingeführt, Spaltung im Streit) und (2) geplante Regeländerungen, die alle Betreiber binden, per Hard Fork oder per Abstimmung, je fünf Jahre. Beides läuft durch die Skala 0 → 10, 1 → 8, 2 → 6, 3 → 5, 4 → 3, fallend bis 1 bei 10. Der Wert ist der Mittelwert. Der Start eines Netzes ist keine Regeländerung, auch als Abspaltung.',
      '- Kill-Switch: Hat B5 den Wert 0 (eine Stelle kann die Chain anhalten), ist der Dreier-DeFi-Score höchstens 1,0.',
      '- Nenne je Kategorie, wie viele der zutreffenden Kriterien bekannt sind und wie viele davon belegt (z. B. Fairness 2 von 3 bekannt, davon 1 belegt). Ist weniger als die Hälfte belegt, kennzeichne diesen Kategoriewert deutlich als unsicher.',
      '- Hat auch nur eine Kategorie für weniger als die Hälfte ihrer zutreffenden Kriterien einen Wert, gib KEINEN Dreier-DeFi-Score als Zahl an, auch keine Rechnung dazu. Schreib stattdessen „Dreier-DeFi-Score: unvollständig (zu wenige bewertete Kriterien)“ und nenne, welche Daten fehlen.',
      '',
      'Ausgabe (rechne die drei Kategoriewerte aus, BEVOR du eine Zahl an den Anfang schreibst; oben und unten steht dieselbe Zahl): zuerst der Dreier-DeFi-Score mit Spanne, dann eine Tabelle (Kriterium, Rohwert, Wert, Kennzeichen, Quelle mit Abrufdatum), die drei Kategoriewerte, den Dreier-DeFi-Score (oder „unvollständig“) und die drei schwächsten Punkte.',
      'Schreib jede Quelle als vollständige URL in die Tabelle (https://…), nackt und jede nur einmal, mehrere durch ein Leerzeichen getrennt. Kein Markdown-Link, kein HTML (auch kein <br>).',
      'Schreib dazu: „Eigene Einschätzung mit dem Dreier-DeFi-Score von Steve Dreier (Dreier Labs): KI-Schätzung aus öffentlichen Quellen, keine Bewertung von NotSoDeFi.“',
      ...(rating ? [`NotSoDeFi bewertet ${name} selbst. Rechne unabhängig davon und übernimm keine Werte von dort. Schreib nur ans Ende: „Die Bewertung von NotSoDeFi zum Vergleich: ${rating}“`] : []),
      `Setz ganz unten diese Quellenangabe (Formel und Kriterien stehen unter CC BY 4.0, die Namensnennung ist Pflicht): „${citation('de')}“`,
      '',
      'Nur falls du überhaupt nicht im Web suchen kannst: Sag das im ersten Satz und gib keine Werte an.',
    );
  } else {
    lines.push(
      'Calculation:',
      '- Chain = average of the Chain criteria, Control = average of the Control criteria, Fairness = average of the Fairness criteria. "Unknown" and "does not apply" are not counted.',
      `- Dreier DeFi Score = ${w.chain} × Chain + ${w.control} × Control + ${w.fairness} × Fairness, to one decimal. This is a single calculation: NotSoDeFi states a range from many variations.`,
      '- Range: also state how far the value moves when you vary the weights (Chain 0.3–0.5, Control 0.3–0.5, Fairness 0.1–0.3, scaled to 1) and your judgements B1–B3 by ±1. The exact range (20,000 runs, fixed start value) is calculated from your raw values by the calculator on notsodefi.com/calculator. State only the final result and range, without the working, formula markup or corrections.',
      '- B5: 10 no documented intervention; 6 small circle with only bug or attacker coins, or a broad hard fork on valid balances; 3 small circle reverses valid payments or deliberately stops the whole running chain (a restart that keeps all balances counts 6); 0 one party alone can halt or freeze.',
      '- B6: count (1) interventions since launch (consensus or proof of work changed, money schedule changed or burn introduced, split in dispute) and (2) planned rule changes that bind all operators, by hard fork or by vote, per five years. Both go through the scale 0 → 10, 1 → 8, 2 → 6, 3 → 5, 4 → 3, falling to 1 at 10. The value is their average. The launch of a network is not a rule change, even as a split.',
      '- Kill switch: if B5 scores 0 (one party can halt the chain), the Dreier DeFi Score is capped at 1.0.',
      '- For each category, state how many of the criteria that apply are known and how many of those are backed (e.g. Fairness 2 of 3 known, 1 backed). If fewer than half are backed, clearly mark that category score as uncertain.',
      '- If even one category has a value for fewer than half of the criteria that apply, give NO Dreier DeFi Score as a number and no calculation for it. Write "Dreier DeFi Score: incomplete (too few scored criteria)" instead and name the missing data.',
      '',
      'Output (work out the three category scores BEFORE you write any number at the top; top and bottom show the same number): first the Dreier DeFi Score with its range, then a table (criterion, raw value, score, mark, source with access date), the three category scores, the Dreier DeFi Score (or "incomplete") and the three weakest points.',
      'Write every source as a full URL in the table (https://…), bare and each only once, several separated by a space. No Markdown link, no HTML (no <br> either).',
      'Add: "Own assessment using the Dreier DeFi Score by Steve Dreier (Dreier Labs): an AI estimate from public sources, not a NotSoDeFi rating."',
      ...(rating ? [`NotSoDeFi rates ${name} itself. Calculate independently and take no values from there. Only add at the end: "The NotSoDeFi rating for comparison: ${rating}"`] : []),
      `At the very end, add this credit line (formula and criteria are licensed CC BY 4.0, attribution is required): "${citation('en')}"`,
      '',
      'Only if you cannot search the web at all: say so in your first sentence and give no values.',
    );
  }
  return lines.join('\n');
}
