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
  en: 'One device alone practically never finds a block: miners join a pool, and the pool builds the blocks.',
  de: 'Ein einzelnes Gerät findet praktisch nie allein einen Block: Man schließt sich einem Pool an, und der Pool baut die Blöcke.',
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
    node: { en: '4 to 8 GB memory, 250 GB disk', de: '4 bis 8 GB Arbeitsspeicher, 250 GB Platte', url: 'https://swiftnodes.io/docs/run-a-node/litecoin', secondary: true },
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
    node: { en: 'from 4 GB memory, about 105 GiB disk with a pruned chain', de: 'ab 4 GB Arbeitsspeicher, rund 105 GiB Platte mit gekürzter Kette', url: 'https://blog.monerica.com/articles/monero-node-requirements', secondary: true },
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
    node: { en: '16 GB memory, 1 TB disk (recommended)', de: '16 GB Arbeitsspeicher, 1 TB Platte (Empfehlung)', url: 'https://rpcnode.dev/blog/etc-full-node-complete-guide', secondary: true },
    device: { name: 'Antminer E11', price: 2199, watts: 2340, priceSource: 'https://asicmarketplace.com/product/bitmain-antminer-e11-etc-miner/', priceDate: '2026-12-15' },
    participate: pool,
  },
};
