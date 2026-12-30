/**
 * How each coin of the calculator list is secured, each entry read at its source on SECURITY_AS_OF.
 * It decides which hint the calculator shows and what the AI prompt says. It scores nothing.
 */
export const SECURITY_AS_OF = '2026-12-30';

/** `pow`, `pos`: the method counts them. `other`: a chain the method has no counting rule of its own for. */
export type SecurityKind = 'pow' | 'pos' | 'other' | 'layer2' | 'token' | 'both';

export interface Security {
  kind: SecurityKind;
  label: { en: string; de: string };
  source: string;
}

const s = (kind: SecurityKind, en: string, de: string, source: string): Security => ({ kind, label: { en, de }, source });
const pow = (algorithm: string, source: string) => s('pow', `Proof of work (${algorithm})`, `Proof of Work (${algorithm})`, source);
const pos = (source: string) => s('pos', 'Proof of stake', 'Proof of Stake', source);
const delegated = (source: string) => s('pos', 'Delegated proof of stake', 'Delegated Proof of Stake', source);
const token = (en: string, de: string, source: string) => s('token', `Token without own chain (${en})`, `Token ohne eigene Chain (${de})`, source);
const erc20 = (source: string) => token('on Ethereum', 'auf Ethereum', source);
const several = (source: string) => token('on several chains', 'auf mehreren Chains', source);

/** By ticker symbol. */
export const SECURITY: Readonly<Record<string, Security>> = {
  AAVE: erc20('https://aave.com/docs/ecosystem/aave'),
  ADA: pos('https://docs.cardano.org/about-cardano/learn/ouroboros-overview'),
  ALGO: s('pos', 'Pure proof of stake', 'Pure Proof of Stake', 'https://algorand.co/technology/pure-proof-of-stake'),
  APT: pos('https://aptos.dev/concepts/staking/'),
  ARB: s('layer2', 'Layer 2 on Ethereum (rollup with one sequencer)', 'Layer 2 auf Ethereum (Rollup mit einem Sequencer)', 'https://docs.arbitrum.io/welcome/arbitrum-gentle-introduction'),
  ATOM: pos('https://docs.cosmos.network/hub/latest/validators/overview'),
  AVAX: pos('https://avax.network/proof-of-stake'),
  BCH: pow('SHA-256', 'https://bitcoincash.org/en/about-bitcoin-cash/'),
  BNB: s('other', 'Proof of staked authority (stake and approved validators)', 'Proof of Staked Authority (Stake und ausgewählte Validatoren)', 'https://docs.bnbchain.org/bnb-smart-chain/introduction/'),
  BTC: pow('SHA-256', 'https://developer.bitcoin.org/devguide/block_chain.html'),
  DAI: erc20('https://developers.skyeco.com/protocol/tokens/dai/'),
  DOGE: pow('Scrypt', 'https://dogecoin.com/dogepedia/articles/what-is-a-miner/'),
  DOT: s('pos', 'Nominated proof of stake', 'Nominated Proof of Stake', 'https://research.parity.io/Polkadot/protocols/NPoS'),
  ETC: pow('Etchash', 'https://ethereumclassic.org/why-classic/proof-of-work'),
  ETH: pos('https://ethereum.org/developers/docs/consensus-mechanisms/pos/'),
  FET: s('both', 'Both: a token on Ethereum and the coin of the Fetch.ai chain (staking)', 'Beides: Token auf Ethereum und Coin der Fetch.ai-Chain (Staking)', 'https://network.fetch.ai/docs/introduction/native-and-erc-fet'),
  FIGR_HELOC: token('on Provenance', 'auf Provenance', 'https://www.coingecko.com/en/coins/figure-heloc'),
  FIL: s('other', 'Proof of storage (weight by stored data)', 'Proof of Storage (Gewicht nach gespeicherten Daten)', 'https://spec.filecoin.io/systems/filecoin_blockchain/storage_power_consensus/'),
  HBAR: s('other', 'Proof of stake (hashgraph), nodes run only by the Hedera Council', 'Proof of Stake (Hashgraph), Nodes betreibt nur das Hedera Council', 'https://docs.hedera.com/operators/consensus-node'),
  HYPE: delegated('https://hyperliquid.gitbook.io/hyperliquid-docs/hypercore/staking'),
  ICP: s('other', 'Own method: node providers are voted in', 'Eigenes Verfahren: Node-Betreiber werden per Abstimmung zugelassen', 'https://docs.internetcomputer.org/concepts/network-overview/'),
  INJ: pos('https://docs.injective.network/getting-started/wallet/staking'),
  KAS: pow('kHeavyHash', 'https://kaspa.org/about-kaspa'),
  LDO: erc20('https://docs.lido.fi/deployed-contracts/'),
  LINK: several('https://docs.chain.link/resources/link-token-contracts'),
  LTC: pow('Scrypt', 'https://litecoin.com/learning-center/proof-of-work'),
  NEAR: pos('https://docs.near.org/protocol/network/validators'),
  PEPE: erc20('https://phantom.com/tokens/ethereum/0x6982508145454Ce325dDbE47a25d4ec3d2311933'),
  POL: pos('https://docs.polygon.technology/pos/architecture/'),
  RENDER: token('on Solana', 'auf Solana', 'https://know.rendernetwork.com/basics/the-render-spl-token'),
  SHIB: erc20('https://news.shib.io/2024/10/22/the-shiba-inu-ecosystem-shib-bone-and-leash-explained/'),
  SOL: pos('https://solana.com/learn/what-is-staking'),
  SUI: delegated('https://docs.sui.io/concepts/tokenomics/proof-of-stake'),
  TAO: s('other', 'Proof of authority (only approved validators; a switch to proof of stake is announced)', 'Proof of Authority (nur zugelassene Validatoren; ein Wechsel zu Proof of Stake ist angekündigt)', 'https://www.bittensor.com/docs/concepts/chain-consensus'),
  THETA: pos('https://docs.thetatoken.org/docs/running-a-theta-validator'),
  TON: pos('https://docs.ton.org/ecosystem/staking/overview.md'),
  TRX: delegated('https://developers.tron.network/docs/concensus'),
  UNI: erc20('https://developers.uniswap.org/docs/ecosystem/governance/uni'),
  USD1: several('https://decrypt.co/311362'),
  USDC: several('https://developers.circle.com/stablecoins/usdc-contract-addresses'),
  USDT: several('https://tether.to/en/supported-protocols/'),
  VIRTUAL: several('https://whitepaper.virtuals.io/info-hub/important-links-and-resources/virtuals-protocol-contract-addresses'),
  XLM: s('other', 'Proof of agreement (chosen trust lists)', 'Proof of Agreement (selbst gewählte Vertrauenslisten)', 'https://stellar.org/learn/proof-of-agreement'),
  XMR: pow('RandomX', 'https://www.getmonero.org/resources/moneropedia/randomx.html'),
  XRP: s('other', 'Own method (trusted validator lists)', 'Eigenes Verfahren (Listen vertrauter Validatoren)', 'https://www.xrpl.org/consensus.html'),
  ZEC: pow('Equihash', 'https://zeczcash.com/blog/zcash-crosslink-explained'),
};
