/** Kurze Beschriftungen: englischer Text → deutscher Text. Was hier fehlt, bleibt englisch. */
import type { Lang } from './index';

const LABELS_DE: Record<string, string> = {
  // Netzwerkdaten
  'Network Data': 'Netzwerkdaten',
  'Total Nodes': 'Nodes gesamt',
  'Top 5 Pool Concentration': 'Anteil der 5 größten Pools',
  'Largest Pool': 'Größter Pool',
  'Pool Diversity': 'Pool-Vielfalt',
  'Connected Peers': 'Verbundene Peers',
  'Head Slot': 'Aktueller Slot',
  'Finalized Epoch': 'Finalisierte Epoche',
  'Sync Distance': 'Sync-Abstand',
  'Block Height': 'Blockhöhe',
  'Total Transactions': 'Transaktionen gesamt',
  'Avg Block Time': 'Ø Blockzeit',
  'Hashrate (24h)': 'Hashrate (24 h)',
  Hashrate: 'Hashrate',
  Difficulty: 'Schwierigkeit',
  'Network Nodes': 'Netzwerk-Nodes',
  'Block Count': 'Blockanzahl',
  'Circulating Supply': 'Umlaufende Menge',
  'Block Reward': 'Blockbelohnung',
  OK: 'OK',
  Partial: 'Teilweise',
  Error: 'Fehler',
  // Beobachtete Kennzahlen (changes.ts)
  'Reachable nodes': 'Erreichbare Nodes',
  'Connected peers': 'Verbundene Peers',
  'Nodes in cloud hosting': 'Nodes im Cloud-Hosting',
  'Top 5 mining pools share': 'Anteil der 5 größten Mining-Pools',
  'Largest mining pool share': 'Anteil des größten Mining-Pools',
  'Nakamoto coefficient (mining pools)': 'Nakamoto-Koeffizient (Mining-Pools)',
  'Mining pool diversity': 'Vielfalt der Mining-Pools',
  'Mining difficulty': 'Mining-Schwierigkeit',
};

export function tr(lang: Lang, s: string): string {
  if (lang === 'en') return s;
  return LABELS_DE[s] ?? s;
}
