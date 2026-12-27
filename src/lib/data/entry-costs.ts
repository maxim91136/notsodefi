/**
 * Model 1.1: what it costs to check the network yourself, and to take part in deciding.
 * Shown, not scored: the figures are not measured by one common rule (minimum against recommendation,
 * pruned against full chain, list prices of single offers). A gap stays a gap.
 */
export interface Fact {
  en: string;
  de: string;
  url?: string;
  /** A source that is not the project's own documentation or an official page. */
  secondary?: boolean;
}

export interface Device {
  name: string;
  /** List price in US dollars of one offer. */
  price: number;
  /** Power draw in watts. */
  watts: number;
  priceSource: string;
  priceDate: string;
}

export interface EntryCost {
  method: { en: string; de: string };
  node: Fact;
  /** Proof of work: one current mining device. */
  device?: Device;
  /** Any further condition to take part. */
  participate: Fact;
}

/** World average electricity price for businesses, US dollars per kWh, third quarter of 2026. */
export const POWER_PRICE = { usd: 0.172, url: 'https://www.globalpetrolprices.com/electricity_prices/' };
export const CHECKED = '2026-12-27';

/** Electricity per month of continuous use (730 hours), rounded to dollars. */
export const powerPerMonth = (watts: number): number => Math.round((watts / 1000) * 730 * POWER_PRICE.usd);

const pool = {
  en: 'Through a pool; the pool builds the blocks.',
  de: 'Über einen Pool; der Pool baut die Blöcke.',
};

const s21: Device = { name: 'Antminer S21 XP (270 TH/s, 13.5 J/TH)', price: 3420, watts: 3645, priceSource: 'https://minersdeals.com/asic-miners/bitmain-antminer-s21-xp', priceDate: '2026-09-25' };
const l9: Device = { name: 'Antminer L9 (17 GH/s)', price: 3248, watts: 3570, priceSource: 'https://www.asicminervalue.com/miners/bitmain/antminer-l9-17gh', priceDate: CHECKED };

export const ENTRY: Record<string, EntryCost> = {
  bitcoin: {
    method: { en: 'Proof of work, SHA-256', de: 'Proof of Work, SHA-256' },
    node: { en: '2 GB memory, 7 GB disk with a pruned chain (minimum)', de: '2 GB Arbeitsspeicher, 7 GB Platte mit gekürzter Kette (Mindestwert)', url: 'https://bitcoin.org/en/full-node' },
    device: s21,
    participate: pool,
  },
  ethereum: {
    method: { en: 'Proof of stake', de: 'Proof of Stake' },
    node: { en: '16 GB memory (32 GB recommended), 4 TB disk', de: '16 GB Arbeitsspeicher (32 GB empfohlen), 4 TB Platte', url: 'https://ethereum.org/developers/docs/nodes-and-clients/run-a-node' },
    participate: { en: '32 ETH as a deposit for one validator of your own; no special device, a computer like the node, with 64 GB memory recommended. Smaller amounts only through a staking service or pool, which then runs the validator.', de: '32 ETH Einsatz für einen eigenen Validator; kein Spezialgerät, ein Rechner wie für die Node, empfohlen 64 GB Arbeitsspeicher. Kleinere Beträge nur über einen Staking-Dienst oder Pool, der dann den Validator betreibt.', url: 'https://ethereum.org/staking/solo.md' },
  },
  litecoin: {
    method: { en: 'Proof of work, Scrypt (mined together with Dogecoin)', de: 'Proof of Work, Scrypt (gemeinsam mit Dogecoin gemined)' },
    node: { en: 'at least 91 GB of disk for the full chain, less with a pruned chain; memory: no figure found', de: 'mindestens 91 GB Platte für die ganze Kette, gekürzt weniger; Arbeitsspeicher: keine Angabe gefunden', url: 'https://litecoin.com/learning-center/how-to-run-your-own-litecoin-node' },
    device: l9,
    participate: pool,
  },
  dogecoin: {
    method: { en: 'Proof of work, Scrypt (mined together with Litecoin)', de: 'Proof of Work, Scrypt (gemeinsam mit Litecoin gemined)' },
    node: { en: '2 GB memory, from 60 GB disk (minimum)', de: '2 GB Arbeitsspeicher, ab 60 GB Platte (Mindestwert)', url: 'https://dogecoin.com/dogepedia/how-tos/operating-a-node/' },
    device: l9,
    participate: pool,
  },
  bitcoincash: {
    method: { en: 'Proof of work, SHA-256', de: 'Proof of Work, SHA-256' },
    node: { en: 'a few hundred GB of disk; memory: no figure found', de: 'einige hundert GB Platte; Arbeitsspeicher: keine Angabe gefunden', url: 'https://docs.bitcoincashnode.org/doc/' },
    device: s21,
    participate: pool,
  },
  monero: {
    method: { en: 'Proof of work, RandomX', de: 'Proof of Work, RandomX' },
    node: { en: '4 GB memory or more, 262.5 GiB disk or more with a pruned chain (recommended; the pruned chain is about 105 GiB today)', de: '4 GB Arbeitsspeicher oder mehr, 262,5 GiB Platte oder mehr mit gekürzter Kette (Empfehlung; die gekürzte Kette hat heute rund 105 GiB)', url: 'https://docs.getmonero.org/running-node/monerod-systemd/' },
    device: { name: 'Antminer X9 (1 MH/s)', price: 5298, watts: 2472, priceSource: 'https://www.asicminervalue.com/miners', priceDate: CHECKED },
    participate: { en: 'Ordinary computers can mine too. Blocks are found mostly through pools; P2Pool is a way to take part without a pool operator.', de: 'Auch normale Rechner können minen. Blöcke werden meist über Pools gefunden; mit P2Pool geht es ohne Pool-Betreiber.' },
  },
  kaspa: {
    method: { en: 'Proof of work, kHeavyHash', de: 'Proof of Work, kHeavyHash' },
    node: { en: '8 cores, 16 GB memory, 256 GB disk (minimum)', de: '8 Kerne, 16 GB Arbeitsspeicher, 256 GB Platte (Mindestwert)', url: 'https://docs.kas.fyi/guides/new-to-kaspa/run-a-kaspa-node' },
    device: { name: 'Antminer KS7 (40 TH/s)', price: 1352, watts: 3080, priceSource: 'https://bullminers.eu/kaspa-miner-prices-2026/', priceDate: '2026-08-31' },
    participate: pool,
  },
  etc: {
    method: { en: 'Proof of work, Etchash', de: 'Proof of Work, Etchash' },
    node: { en: '16 GB memory or more, 500 GB disk (recommended; a synced node uses about 85 to 100 GB)', de: '16 GB Arbeitsspeicher oder mehr, 500 GB Platte (Empfehlung; eine fertige Node belegt rund 85 bis 100 GB)', url: 'https://ethereumclassic.org/blog/2026-10-15-run-your-own-etc-node-part-1-build-core-geth-from-source/' },
    device: { name: 'Antminer E11', price: 2199, watts: 2340, priceSource: 'https://asicmarketplace.com/product/bitmain-antminer-e11-etc-miner/', priceDate: '2026-12-15' },
    participate: pool,
  },
};
