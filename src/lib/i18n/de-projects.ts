/** Deutsche Kurzbeschreibungen und Hinweise der Projekte. Zahlen und Quellen bleiben unverändert (siehe src/lib/data/projects). */
import type { Project } from '@/lib/framework/types';
import type { Lang } from './index';

const DESCRIPTION_DE: Record<string, string> = {
  bitcoin:
    'Die erste dezentrale Kryptowährung. Proof-of-Work-Konsens ohne zentrale Instanz.',
  ethereum:
    'Dezentrale Plattform für Smart Contracts. Wechsel von Proof-of-Work zu Proof-of-Stake im Jahr 2022.',
  litecoin:
    'Bitcoin-Fork mit schnelleren Blockzeiten und Scrypt-Proof-of-Work. Fairer Start, kein Premine. Kein Kill-Switch.',
  dogecoin:
    'Vom Meme-Coin zur ernstzunehmenden Kryptowährung. Scrypt-Proof-of-Work mit Merged Mining zusammen mit Litecoin. Fairer Start, kein Premine.',
  bitcoincash:
    'Bitcoin-Fork mit Fokus auf größere Blöcke. SHA-256-Proof-of-Work, fairer Start von Bitcoin übernommen. Kein Kill-Switch.',
  monero:
    'Kryptowährung mit Fokus auf Privatsphäre, Proof-of-Work mit RandomX (CPU-freundlich). Fairer Start, kein Premine, von der Community betrieben.',
  kaspa:
    'Proof-of-Work-BlockDAG mit GHOSTDAG-Konsens. Kein technischer Premine, aber beim Start wurden rund 3 % vom VC-finanzierten DAGlabs geschürft (8 Mio. $ von Polychain). Gründer Sompolinsky: „Kaspa is neither attempting nor pretending to be a fair launch coin“ (siehe Quellen).',
  etc:
    'Die ursprüngliche Ethereum-Chain, die nach dem DAO-Fork 2016 weiterlief. Hält an der Philosophie „Code is Law“ fest, mit unveränderlichem Ledger und Proof-of-Work-Konsens.',
};

const NOTES_DE: Record<string, string[]> = {
  bitcoin: [
    'Nach den Kriterien des Modells liegt Bitcoin derzeit klar vor allen anderen gelisteten Netzen.',
    'Die Zahl der Nodes zeigt nur öffentlich erreichbare Nodes (aktueller Tageswert im Verlauf oben). Die tatsächliche Gesamtzahl wird auf 50.000–100.000 geschätzt (nicht lauschende Nodes, Tor, NAT).',
    'Pool-Konzentration ≠ Miner-Konzentration. Miner können den Pool sofort wechseln.',
  ],
};

export function localizeProject<T extends Pick<Project, 'id' | 'description' | 'notes'>>(p: T, lang: Lang): T {
  if (lang === 'en') return p;
  return {
    ...p,
    description: DESCRIPTION_DE[p.id] ?? p.description,
    notes: p.notes ? (NOTES_DE[p.id] ?? p.notes) : p.notes,
  };
}
