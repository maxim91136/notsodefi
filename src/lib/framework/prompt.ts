// Copyable AI prompt for a coin that is not on the list ("Your coin is missing?").
// Built from the same criteria, bands and weights the site uses, so it never drifts from the method.
import { getAllCriteria } from './scoring';
import type { Criterion, ScoreMapping } from './types';
import { localizeCriterion } from '@/lib/i18n/de-framework';
import type { Lang } from '@/lib/i18n';
import { citation } from './citation';
import type { Security, SecurityKind } from '@/lib/data/coin-security';

/** The criteria of model 2.0 and the figure each belongs to. B4, C1 and C2 do not count. */
const GROUP: Record<string, { en: string; de: string }> = Object.fromEntries([
  ...['A1', 'A2', 'A3', 'A4', 'A5'].map((id) => [id, { en: 'Today: chain', de: 'Heute: Kette' }]),
  ...['B1', 'B2', 'B3', 'C3'].map((id) => [id, { en: 'Today: power', de: 'Heute: Macht' }]),
  ...['B5', 'B6'].map((id) => [id, { en: 'Rule fidelity', de: 'Regeltreue' }]),
]);

function band(m: ScoreMapping, lang: Lang): string {
  // A band without an upper end has one number: the score of its start.
  const s = !Array.isArray(m.score) ? String(m.score) : Number.isFinite(m.max) ? `${Math.max(...m.score)}–${Math.min(...m.score)}` : String(m.score[0]);
  return `${m.label} = ${s}`;
}

/** One more instruction where the general rules below do not say how to count. */
const HOW: Partial<Record<SecurityKind, { en: string; de: string }>> = {
  other: {
    en: 'The counting rule below covers mining pools and staking providers only. Count the operators who decide on blocks, say how you counted, and mark A1 and A2 "unsure".',
    de: 'Die Zählregel unten deckt nur Mining-Pools und Staking-Anbieter ab. Zähle die Betreiber, die über Blöcke entscheiden, schreib dazu, wie du gezählt hast, und kennzeichne A1 und A2 als „unsicher“.',
  },
  layer2: {
    en: 'This is a layer 2. For A1 to A5 say whether you mean the layer 2 itself or the chain underneath, and mark them "unsure".',
    de: 'Das ist eine Layer 2. Schreib bei A1 bis A5 dazu, ob du die Layer 2 selbst oder die Chain darunter meinst, und kennzeichne sie als „unsicher“.',
  },
  both: {
    en: 'It exists as a token and as the coin of a chain of its own. Say at the top which of the two A1 to A5 describe.',
    de: 'Es gibt ihn als Token und als Coin einer eigenen Chain. Sag ganz oben, was von beidem A1 bis A5 beschreiben.',
  },
};

/** The first task of the prompt: how the network is secured. A listed coin brings the answer along, to be checked. */
function securityLine(lang: Lang, known?: Security): string {
  const de = lang === 'de';
  if (!known) {
    return de
      ? 'Zuerst: Wie ist das Netz gesichert? Sag im ersten Absatz, ob Proof of Work (Algorithmus), Proof of Stake, ein anderes Verfahren oder eine Mischform (welche), oder keine eigene Chain (Token oder Protokoll).'
      : 'First: how is the network secured? Say in the first paragraph whether it is proof of work (which algorithm), proof of stake, another method or a hybrid (which), or no chain of its own (a token or protocol).';
  }
  const how = HOW[known.kind]?.[lang];
  return (de
    ? `Zuerst: Wie ist das Netz gesichert? Stand am 30.12.2026: ${known.label.de}. Quelle: ${known.source} . Prüf das und sag es im ersten Absatz. Findest du etwas Neueres oder anderes, gilt deine Quelle, und du sagst es.`
    : `First: how is the network secured? As of 30 December 2026: ${known.label.en}. Source: ${known.source} . Check this and say it in the first paragraph. If you find something newer or different, your source counts, and you say so.`)
    + (how ? ` ${how}` : '');
}

/**
 * The full prompt text in one language. Without a name the reader fills in the placeholder.
 * For a listed network `rating` is the page of its rating. The prompt gives no number, so the AI is not steered towards it.
 */
export function scorePrompt(lang: Lang, coin = '', rating?: string, security?: Security): string {
  const de = lang === 'de';
  const crit = getAllCriteria().filter((c) => GROUP[c.id]).map((c) => localizeCriterion(c, lang));
  const lines: string[] = [];
  const name = coin || (de ? '[NAME DES COINS]' : '[NAME OF THE COIN]');
  // The search comes first: assistants that are handed a long rubric tend to answer from memory.
  const queries = [
    'Nakamoto coefficient', 'top validators or mining pools share', 'client software share', 'node hosting cloud share',
    'full node count', 'foundation company control trademark', 'core repository maintainers', 'upgrade keys multisig treasury',
    'outage halt restart frozen funds', 'hard fork upgrade history', 'initial token allocation insiders', 'launch announcement release date first block', 'governance voting power insiders',
  ].map((q) => `- ${name} ${q}`);
  if (de) {
    lines.push(
      `Suche jetzt im Web nach aktuellen Daten zu ${name}. Führe diese Suchen aus, bevor du antwortest, und öffne die besten Treffer. Nenne keine Zahl und keine Quelle, die du nicht gefunden hast:`,
      ...queries,
      '',
      `Sammle danach die Werte zur Dezentralisierung von ${name} für den Dreier-DeFi-Score, die Methode von NotSoDeFi.com (Steve Dreier, Dreier Labs, notsodefi.com/de/methodology, CC BY 4.0). Antworte auf Deutsch und vollständig in einer Antwort, ohne vorher nachzufragen.`,
      '',
      `Projekt: ${name}`,
      '',
      securityLine(lang, security),
      '',
      'Regeln:',
      '- Arbeite mit dem, was du findest. Am besten sind Primärquellen (Projekt-Doku, Code, Explorer, offizielle Dashboards, Governance-Foren). Gute Zweitquellen (etablierte Daten- und Analyseseiten, Fachmedien) sind ausdrücklich erlaubt. Keine KI-generierten Seiten. Hinter jeder Zahl steht die Seite, auf der genau diese Zahl zu lesen ist.',
      '- Kennzeichne jeden Wert: „belegt“ (Primärquelle), „unsicher“ (Zweitquelle, älterer Stand oder nur näherungsweise passend, mit einem Satz warum) oder „Einschätzung“ (dein begründetes Urteil aus den gefundenen Fakten).',
      '- Suche zu allen Kriterien und Fragen unten. Findest du nichts Brauchbares, schreib „unbekannt“, dahinter „gesucht:“ mit der Suchanfrage. Unbekanntes zählt wie der schlechteste Wert, rate also nicht. „Trifft nicht zu“ gibt es nur bei C3, wenn eine Quelle zeigt, dass es keine Abstimmung gibt.',
      '- Deckt eine Quelle nur den erkennbaren Teil ab, nenne Untergrenze und Obergrenze. Ohne belegte Obergrenze ist der Wert unbekannt.',
      '- Hart bleibt: keine erfundenen Zahlen oder Quellen, keine Vorwürfe gegen Personen oder Firmen (etwa Betrug, Scam, Absicht).',
      '- Zähle so: Pools und Staking über rund sieben Tage; ein Client zählt nur mit eigener Codebasis und mindestens 10 % der Nodes oder Blöcke; B1 zählt die drei Hebel, B2 Personen aus dem Verlauf des Repositorys im angegebenen Zeitraum, B3 nur Marke und Hauptseite; B4 meint nur Schlüssel mit Macht über das Protokoll; beim Start zählt nur Getanes, keine Ankündigung; C3 trifft nicht zu, wenn es keine Abstimmung gibt und niemand die Regeln allein ändern kann; entscheidet eine Firma oder Stiftung allein, sind es 100 %. A1 und A2 zählen Betreiber, nicht Plätze oder Adressen: bei Proof of Work Mining-Pools nach Blöcken, bei Proof of Stake Staking-Anbieter nach Stake. A1 heißt „mehr als die Hälfte“. Belege für die Wahl zwischen gültigen Ketten und für die Finalität die Regeln des Protokolls. Braucht die Finalität mindestens zwei Drittel des aktiven Stimmgewichts, kann mehr als ein Drittel sie durch Nichtteilnahme blockieren; nenn dann zusätzlich „mehr als ein Drittel“. Ist ein Teil keinem Anbieter zugeordnet, nenn beide Lesarten: am zugeordneten Teil (das ist der Wert) und am Ganzen, mit dem unbekannten Anteil. Gibt es nur eine Zahl für Validatoren oder Pools ohne Zusammenfassung nach Betreibern, nimm sie und kennzeichne sie als unsicher.',
      '- Die Chain-Kriterien setzen eine eigene Chain voraus. Hat das Projekt keine (ein Protokoll oder Token auf anderen Chains), sag das ganz oben. Dann beschreiben A1 bis A5 die Chain darunter; kennzeichne diese Werte so. B1 bis B5, C3 und die Fragen zum Start meinen das Projekt selbst, B6 zählt seine Protokoll-Upgrades.',
      '',
      'Einstiegskosten (nur anzeigen, nicht benoten): Was braucht eine eigene Node laut Projektdoku (Arbeitsspeicher, Platte, Mindestwert oder Empfehlung)? Was ist die Mindestpflicht, um mitzubestimmen (Einsatz, Gebühren, Gerät), ab welchem Betrag oder welcher Leistung wirkt man tatsächlich mit, und was kostet der Betrieb im Monat?',
      '',
      'Wer hat die Schlüssel? Beantworte am Ende je in einem Satz mit Quelle: Wer kann anhalten oder einfrieren? Wer kann die Regeln ändern? Wer kontrolliert Name und Zugang? Wer hält Kasse und Upgrade-Schlüssel?',
      '',
      'Stand der Regeln: Modell 2.0 vom 29. Dezember 2026. Es gibt drei Angaben nebeneinander (Heute, Start, Regeltreue) und keine Gesamtnote.',
      '',
      'Kriterien:',
    );
  } else {
    lines.push(
      `Search the web now for current data on ${name}. Run these searches before you answer, and open the best results. Do not state any number or source you did not find:`,
      ...queries,
      '',
      `Then collect the values on the decentralization of ${name} for the Dreier DeFi Score, the method of NotSoDeFi.com (Steve Dreier, Dreier Labs, notsodefi.com/methodology, CC BY 4.0). Give the complete result in one answer, without asking first.`,
      '',
      `Project: ${name}`,
      '',
      securityLine(lang, security),
      '',
      'Rules:',
      '- Work with what you find. Primary sources are best (project docs, code, explorers, official dashboards, governance forums). Good secondary sources (established data and analysis sites, trade media) are explicitly allowed. No AI-generated pages. Next to every number stands the page where exactly that number can be read.',
      '- Mark every value: "backed" (primary source), "unsure" (secondary source, older date or only an approximate fit, with one sentence why) or "assessment" (your reasoned judgement from the facts you found).',
      '- Search for all criteria and questions below. If you find nothing usable, write "unknown", followed by "searched:" and the query. What is unknown counts as the worst value, so do not guess. "Does not apply" exists only for C3, if a source shows that there is no vote.',
      '- If a source covers only the identifiable part, state a lower and an upper bound. Without a documented upper bound the value is unknown.',
      '- Hard limits: no invented numbers or sources, no accusations against people or companies (such as fraud, scam, intent).',
      '- Count like this: pools and staking over about seven days; a client counts only with a code base of its own and at least 10% of the nodes or blocks; B1 counts the three levers, B2 people from the history of the repository in the stated period, B3 only trademark and main website; B4 means only keys with power over the protocol; for the launch only what was done counts, no announcements; C3 does not apply if there is no vote and nobody can change the rules alone; if one company or foundation decides alone, it is 100%. A1 and A2 count operators, not slots or addresses: mining pools by blocks at proof of work, staking providers by stake at proof of stake. A1 means "more than half". Document the protocol rules for the choice between valid chains and for finality. If finality needs at least two thirds of the active voting weight, more than one third can block it by not taking part; then also state "more than one third". If part is attributed to no provider, give both readings: of the attributed part (that is the value) and of the whole, with the unknown share. If there is only a figure for validators or pools that is not grouped by operator, use it and mark it unsure.',
      '- The Chain criteria assume a chain of its own. If the project has none (a protocol or token on other chains), say so at the very top. Then A1 to A5 describe the chain underneath; mark these values that way. B1 to B5, C3 and the launch questions mean the project itself, B6 counts its protocol upgrades.',
      '',
      'Cost of entry (show, do not score): what does a node of your own need according to the project docs (memory, disk, minimum or recommendation)? What is the formal minimum to take part in deciding (stake, fees, device), from what amount or power do you actually take part, and what does running it cost per month?',
      '',
      'Who has the keys? At the end answer each in one sentence with a source: who can halt or freeze? Who can change the rules? Who controls the name and the access? Who holds treasury and upgrade keys?',
      '',
      'State of the rules: model 2.0 of 29 December 2026. There are three figures side by side (Today, Launch, Rule fidelity) and no total score.',
      '',
      'Criteria:',
    );
  }
  for (const c of crit) {
    lines.push(`${c.id} (${GROUP[c.id][lang]}) ${c.name}: ${c.description}`);
    lines.push(`   ${de ? 'Stufen' : 'Bands'}: ${c.mappings.map((m) => band(m, lang)).join('; ')}`);
  }
  lines.push('');
  if (de) {
    lines.push(
      'Heute, eine Zusatzfrage: Zeigen die Unterlagen eine Stelle, die allein die Regeln ändern oder anhalten kann? „Nein“ zählt nur mit Quelle.',
      '',
      'Start:',
      '- Anteil, der im Startblock oder Regelwerk für Gründer, Team, Stiftung oder Firma reserviert war, in Prozent der Menge beim Start. 0 nur, wenn belegt ist, dass nichts reserviert war.',
      '- Was dieselben früh selbst geschürft haben, in Prozent der heute ausgegebenen Menge. Ohne Messung „unbekannt“.',
      '- Belegt: Der tatsächliche Starttermin war vorher öffentlich angekündigt?',
      '- Belegt: Die Software war spätestens zum ersten Block öffentlich freigegeben?',
      '- Wurde heimlich vor dem öffentlichen Start gestartet?',
      '',
      'Regeltreue:',
      '- B5: 10 kein belegter Eingriff; 6 kleiner Kreis, nur Fehler- oder Angreifer-Coins, oder ein breiter Hard Fork auf gültige Guthaben; 3 kleiner Kreis macht gültige Zahlungen rückgängig oder hält die ganze laufende Kette bewusst an (ein Neustart, der alle Guthaben erhält, zählt 6); 0 eine Stelle allein kann anhalten oder einfrieren.',
      '- B6: Zähle (1) Eingriffe seit dem Start (Konsens oder Arbeitsnachweis geändert, Ausgabeplan geändert oder Verbrennung eingeführt, Spaltung im Streit) und (2) geplante Regeländerungen, die alle Betreiber binden, per Hard Fork oder per Abstimmung, je fünf Jahre. Beides läuft durch die Skala 0 → 10, 1 → 8, 2 → 6, 3 → 5, 4 → 3, fallend bis 1 bei 10. Der Wert ist der Mittelwert. Der Start eines Netzes ist keine Regeländerung, auch als Abspaltung.',
      '',
      'Rechne nichts aus: keine Punkte je Gruppe, keine Gesamtnote und keine Spanne. Die drei Angaben rechnet der Rechner auf notsodefi.com/de/calculator aus den Werten.',
      '- Nenne je Gruppe, wie viele Kriterien bekannt sind und wie viele davon belegt. Ist weniger als die Hälfte belegt, kennzeichne die Gruppe deutlich als unsicher.',
      '',
      'Ausgabe: eine Tabelle (Kriterium oder Frage, Wert, Kennzeichen, Quelle mit Abrufdatum) und die drei schwächsten Punkte.',
      'Schreib jede Quelle als vollständige URL in die Tabelle (https://…), nackt und jede nur einmal, mehrere durch ein Leerzeichen getrennt. Kein Markdown-Link, kein HTML (auch kein <br>).',
      'Schreib dazu: „Eigene Einschätzung mit dem Dreier-DeFi-Score von Steve Dreier (Dreier Labs): KI-Schätzung aus öffentlichen Quellen, keine Bewertung von NotSoDeFi.“',
      ...(rating ? [`NotSoDeFi bewertet ${name} selbst. Arbeite unabhängig davon und übernimm keine Werte von dort. Schreib nur ans Ende: „Die Bewertung von NotSoDeFi zum Vergleich: ${rating}“`] : []),
      `Setz ganz unten diese Quellenangabe (Formel und Kriterien stehen unter CC BY 4.0, die Namensnennung ist Pflicht): „${citation('de')}“`,
      '',
      'Nur falls du überhaupt nicht im Web suchen kannst: Sag das im ersten Satz und gib keine Werte an.',
    );
  } else {
    lines.push(
      'Today, one more question: do the documents show a party that alone can change or stop the rules? "No" counts only with a source.',
      '',
      'Launch:',
      '- Share reserved in the first block or in the rules for founders, team, foundation or company, in percent of the supply at launch. 0 only if it is documented that nothing was reserved.',
      '- What the same people mined early themselves, in percent of the supply issued today. Without a measurement "unknown".',
      '- Documented: was the actual launch time publicly announced in advance?',
      '- Documented: was the software publicly released by the first block at the latest?',
      '- Was it started in secret before the public launch?',
      '',
      'Rule fidelity:',
      '- B5: 10 no documented intervention; 6 small circle with only bug or attacker coins, or a broad hard fork on valid balances; 3 small circle reverses valid payments or deliberately stops the whole running chain (a restart that keeps all balances counts 6); 0 one party alone can halt or freeze.',
      '- B6: count (1) interventions since launch (consensus or proof of work changed, money schedule changed or burn introduced, split in dispute) and (2) planned rule changes that bind all operators, by hard fork or by vote, per five years. Both go through the scale 0 → 10, 1 → 8, 2 → 6, 3 → 5, 4 → 3, falling to 1 at 10. The value is their average. The launch of a network is not a rule change, even as a split.',
      '',
      'Do not calculate anything: no group scores, no total score and no range. The calculator on notsodefi.com/calculator works out the three figures from the values.',
      '- For each group, state how many criteria are known and how many of those are backed. If fewer than half are backed, clearly mark the group as uncertain.',
      '',
      'Output: a table (criterion or question, value, mark, source with access date) and the three weakest points.',
      'Write every source as a full URL in the table (https://…), bare and each only once, several separated by a space. No Markdown link, no HTML (no <br> either).',
      'Add: "Own assessment using the Dreier DeFi Score by Steve Dreier (Dreier Labs): an AI estimate from public sources, not a NotSoDeFi rating."',
      ...(rating ? [`NotSoDeFi rates ${name} itself. Work independently and take no values from there. Only add at the end: "The NotSoDeFi rating for comparison: ${rating}"`] : []),
      `At the very end, add this credit line (formula and criteria are licensed CC BY 4.0, attribution is required): "${citation('en')}"`,
      '',
      'Only if you cannot search the web at all: say so in your first sentence and give no values.',
    );
  }
  return lines.join('\n');
}
