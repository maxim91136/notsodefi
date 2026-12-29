// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
import { noTokenVotes, type ProjectEvidence } from './types';
import { b5Evidence, b6Evidence } from './events';
import { b2Evidence } from './readings';

export const kaspaEvidence: ProjectEvidence = {
  A1: {
    value: 2,
    kind: 'measured',
    asOf: '2026-12-17',
    why: {
      en: 'Two mining pools found more than half of the attributed blocks in the sample of one week: F2Pool and Humpool.',
      de: 'Zwei Mining-Pools fanden mehr als die Hälfte der zugeordneten Blöcke in der Stichprobe einer Woche: F2Pool und Humpool.',
    },
    secondHand: {
      en: 'The cited page counts a sample of blocks from the public interface api.kaspa.org. A second list names the same two pools first.',
      de: 'Die genannte Seite zählt eine Stichprobe von Blöcken aus der öffentlichen Schnittstelle api.kaspa.org. Eine zweite Liste nennt dieselben zwei Pools zuerst.',
    },
    sources: [
      { label: 'ASIC Profit, KAS blocks per pool', url: 'https://asicprofit.com/pools/KAS' },
      { label: 'MiningBoard, KAS pools (second list)', url: 'https://miningboard.com/pool-stats/kaspa' },
    ],
  },
  A2: {
    value: 91,
    kind: 'measured',
    asOf: '2026-12-17',
    why: {
      en: 'Share of the five largest pools in the attributed blocks. 21.4% of the 2,575 blocks in the sample have no known pool; with them in the total it is 71%.',
      de: 'Anteil der fünf größten Pools an den zugeordneten Blöcken. 21,4 % der 2.575 Blöcke in der Stichprobe haben keinen bekannten Pool; zählt man sie mit, sind es 71 %.',
    },
    secondHand: {
      en: 'The cited page counts a sample of blocks from the public interface api.kaspa.org. A second list names the same two pools first.',
      de: 'Die genannte Seite zählt eine Stichprobe von Blöcken aus der öffentlichen Schnittstelle api.kaspa.org. Eine zweite Liste nennt dieselben zwei Pools zuerst.',
    },
    sources: [
      { label: 'ASIC Profit, KAS blocks per pool', url: 'https://asicprofit.com/pools/KAS' },
      { label: 'MiningBoard, KAS pools (second list)', url: 'https://miningboard.com/pool-stats/kaspa' },
    ],
  },
  A3: {
    value: 1,
    kind: 'assessed',
    asOf: '2026-12-22',
    why: {
      en: 'One client: rusty-kaspa. The older Go version is marked as deprecated by its developers.',
      de: 'Ein Client: rusty-kaspa. Die ältere Go-Version ist von ihren Entwicklern als überholt gekennzeichnet.',
    },
    sources: [
      { label: 'kaspad repository', url: 'https://github.com/kaspanet/kaspad' },
    ],
  },
  A4: {
    value: null,
    kind: 'unknown',
    asOf: '2026-12-22',
    why: {
      en: 'No reliable measurement found. A gap is better than an estimate, so the criterion does not count until there is one.',
      de: 'Keine verlässliche Messung gefunden. Lieber eine Lücke als eine Schätzung: Das Kriterium zählt erst, wenn es eine gibt.',
    },
    sources: [],
  },
  A5: {
    value: 248,
    kind: 'measured',
    asOf: '2026-12-28',
    why: {
      en: 'Publicly reachable nodes on 28 December 2026. The page also lists nodes behind firewalls; they are not counted. The count of 692 from January 2025 used before cannot be checked for its method.',
      de: 'Öffentlich erreichbare Nodes am 28. Dezember 2026. Die Seite führt auch Nodes hinter Firewalls; sie zählen nicht. Die früher genutzte Zahl 692 vom Januar 2025 ist in ihrer Methode nicht prüfbar.',
    },
    sources: [
      { label: 'kasnodes.com, network', url: 'https://kasnodes.com/network' },
    ],
  },
  B1: {
    value: 8,
    kind: 'assessed',
    asOf: '2026-12-27',
    why: {
      en: 'The founding company DAGlabs was dissolved, and no company or foundation controls the network. Two separate groups each hold one lever in part: the Kaspa Ecosystem Foundation, announced in March 2024, has given grants to three core developers according to a co-founder (February 2026), and a community fund with four key holders (two must sign) pays for development. No link between the two is documented, so only the stronger one counts: one lever in part.',
      de: 'Die Gründungsfirma DAGlabs wurde aufgelöst, keine Firma oder Stiftung kontrolliert das Netz. Zwei getrennte Gruppen halten je einen Hebel zum Teil: Die im März 2024 vorgestellte Kaspa Ecosystem Foundation gab laut einem Mitgründer (Februar 2026) Zuschüsse für drei Kernentwickler, und eine Community-Kasse mit vier Schlüsseln (zwei müssen unterschreiben) bezahlt Entwicklung. Eine Verbindung zwischen beiden ist nicht belegt, deshalb zählt nur die stärkere: ein Hebel zum Teil.',
    },
    sources: [
      { label: 'Blockworks, Kaspa disclosures', url: 'https://app.blockworks.com/projects/kaspa/disclosures' },
      { label: 'Kaspa wiki, prehistory', url: 'https://wiki.kaspa.org/en/prehistory' },
      { label: 'Kaspa Ecosystem Foundation, announcement, March 2024', url: 'https://bitcointalk.org/index.php?topic=5490039.0' },
      { label: 'Yonatan Sompolinsky on funding, Feb 2026', url: 'https://hashdag.medium.com/in-which-it-was-never-my-choice-to-hold-the-fire-we-found-937314149402' },
    ],
  },
  B2: b2Evidence('kaspa', [{ label: 'rusty-kaspa, pull requests', url: 'https://github.com/kaspanet/rusty-kaspa/pulls?q=is%3Apr+is%3Amerged' }]),
  B3: {
    value: 8,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'No registered trademark claimed for the network was found. Who runs the main site is not documented here, which costs one point.',
      de: 'Eine eingetragene Marke, die jemand für das Netz beansprucht, wurde nicht gefunden. Wer die Hauptseite betreibt, ist hier nicht belegt; das kostet einen Punkt.',
    },
    sources: [
      { label: 'Kaspa, wallets', url: 'https://medium.com/kaspa-currency/kaspa-wallets-non-custodial-options-for-kas-798702bfbc74' },
      { label: 'kaspa.org', url: 'https://kaspa.org' },
    ],
  },
  B4: {
    value: null,
    kind: 'na',
    asOf: '2026-12-22',
    why: {
      en: 'The protocol has no treasury and no upgrade keys. The community fund with four key holders (two must sign) pays for development, but no sole decision power over the protocol is documented. Until model 0.2 it was counted here by mistake.',
      de: 'Das Protokoll hat keine Kasse und keine Upgrade-Schlüssel. Die Community-Kasse mit vier Schlüsseln (zwei müssen unterschreiben) bezahlt Entwicklung, eine alleinige Entscheidung über das Protokoll ist nicht belegt. Bis Modell 0.2 zählte sie hier irrtümlich mit.',
    },
    sources: [
      { label: 'Blockworks, Kaspa disclosures', url: 'https://app.blockworks.com/projects/kaspa/disclosures' },
    ],
  },
  B5: b5Evidence('kaspa'),
  B6: b6Evidence('kaspa'),
  C1: {
    value: 0,
    kind: 'assessed',
    basis: 'judgement',
    asOf: '2026-12-27',
    why: {
      en: 'What was done counts, not what was announced: there were no pre-created coins at launch. In December 2020 the founder had announced that the founding company would be the largest miner on day one. The second reading counts what this company mined itself after the start: at most 3% of the maximum supply according to the community wiki, not independently verified.',
      de: 'Es zählt, was getan wurde, nicht, was angekündigt war: Zum Start gab es keine vorab erzeugten Coins. Im Dezember 2020 hatte der Gründer angekündigt, dass die Gründungsfirma am ersten Tag der größte Miner sein werde. In der zweiten Lesart zählt, was diese Firma nach dem Start selbst schürfte: laut dem Wiki der Community höchstens 3 % der maximalen Menge, unabhängig geprüft ist das nicht.',
    },
    sources: [
      { label: 'Proof of the first block', url: 'https://github.com/kaspagang/kaspad-py-explorer/blob/main/src/genesis_proof.ipynb' },
      { label: 'kaspa.org, history', url: 'https://kaspa.org/lore' },
      { label: 'Kaspa wiki, prehistory (community)', url: 'https://wiki.kaspa.org/en/prehistory' },
      { label: 'Announcement by the founder, Dec 2020', url: 'https://hashdag.medium.com/in-which-i-love-my-truly-truly-fair-60e74cbaaf7b' },
    ],
  },
  C2: {
    value: null,
    bounds: [3, 9, 30],
    kind: 'assessed',
    asOf: '2026-12-27',
    why: {
      en: 'An insider share is not documented, only bounds. At most 3%: mined by the founding company (community figure, not independently verified). About 9%: together with three large holders whose role is open. About 30%: everything mined until May 2022, the upper bound, as a share of today\'s supply (own calculation from the emission schedule). All three go into the range alike.',
      de: 'Ein Insideranteil ist nicht belegt, nur Grenzen. Höchstens 3 %: von der Gründungsfirma geschürft (Angabe der Community, nicht unabhängig geprüft). Rund 9 %: zusammen mit drei großen Haltern, deren Rolle offen ist. Rund 30 %: alles, was bis Mai 2022 überhaupt geschürft wurde, die Obergrenze, gemessen an der heutigen Menge (eigene Rechnung aus dem Ausgabeplan). Alle drei gehen gleichberechtigt in die Spanne ein.',
    },
    sources: [
      { label: 'Kaspa wiki, prehistory (community)', url: 'https://wiki.kaspa.org/en/prehistory' },
      { label: 'Bitcoin Takeover, interview on Kaspa (transcript)', url: 'https://bitcoin-takeover.com/transcripts/s16-e45-shai-wyborski-on-bitcoin-kaspa-proof-of-work-research/' },
      { label: 'Kaspa, emission schedule', url: 'https://medium.com/kaspa-currency/tokenomics-emission-and-mining-6653cc473a7a' },
    ],
  },
  C3: noTokenVotes('2026-01-06'),
};
