import { SECURITY, type Security } from './coin-security';

/** Names and ticker symbols offered in the calculator as an input aid. No values, no rating. Alphabetical by name. */
export const COIN_NAMES: readonly [name: string, symbol: string][] = ([
  ['Aave', 'AAVE'], ['Algorand', 'ALGO'], ['Aptos', 'APT'], ['Arbitrum', 'ARB'], ['Avalanche', 'AVAX'], ['Bitcoin', 'BTC'],
  ['Bitcoin Cash', 'BCH'], ['Bittensor', 'TAO'], ['BNB Chain', 'BNB'], ['Cardano', 'ADA'], ['Chainlink', 'LINK'], ['Cosmos', 'ATOM'],
  ['Dai', 'DAI'], ['Dogecoin', 'DOGE'], ['Ethereum', 'ETH'], ['Ethereum Classic', 'ETC'], ['Fetch.ai', 'FET'], ['Figure HELOC', 'FIGR_HELOC'],
  ['Filecoin', 'FIL'], ['Hedera', 'HBAR'], ['Hyperliquid', 'HYPE'], ['Injective', 'INJ'], ['Internet Computer', 'ICP'], ['Kaspa', 'KAS'],
  ['Lido', 'LDO'], ['Litecoin', 'LTC'], ['Monero', 'XMR'], ['NEAR', 'NEAR'], ['Pepe', 'PEPE'], ['Polkadot', 'DOT'], ['Polygon', 'POL'],
  ['Render', 'RENDER'], ['Shiba Inu', 'SHIB'], ['Solana', 'SOL'], ['Stellar', 'XLM'], ['Sui', 'SUI'], ['Tether', 'USDT'], ['Theta', 'THETA'],
  ['Toncoin', 'TON'], ['TRON', 'TRX'], ['Uniswap', 'UNI'], ['USD Coin', 'USDC'], ['USD1', 'USD1'], ['Virtuals Protocol', 'VIRTUAL'],
  ['XRP', 'XRP'], ['Zcash', 'ZEC'],
] as [string, string][]).sort((a, b) => a[0].localeCompare(b[0], 'en'));

/** The listed coin whose name or symbol is exactly the typed text, ignoring case. A name wins over a symbol. */
export function exactCoin(typed: string): readonly [string, string] | undefined {
  const q = typed.trim().toLowerCase();
  return COIN_NAMES.find(([n]) => n.toLowerCase() === q) ?? COIN_NAMES.find(([, s]) => s.toLowerCase() === q);
}

/** Entries whose name or symbol contains the typed text, an exact hit first. An empty field shows all. */
export function matchCoins(typed: string): readonly (readonly [string, string])[] {
  const q = typed.trim().toLowerCase();
  if (!q) return COIN_NAMES;
  const exact = exactCoin(q);
  const hits = COIN_NAMES.filter(([n, s]) => n.toLowerCase().includes(q) || s.toLowerCase().includes(q));
  return exact ? [exact, ...hits.filter((h) => h !== exact)] : hits;
}

/** How a listed coin is secured; nothing for a name that is not on the list. */
export function securityOf(typed: string): Security | undefined {
  const coin = exactCoin(typed);
  return coin && SECURITY[coin[1]];
}
