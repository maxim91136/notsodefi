// Dreier-DeFi-Score methodology: CC BY 4.0, Steve Dreier (Dreier Labs), see LICENSE-METHODOLOGY (not covered by the repo's MIT license)
import { noTokenVotes, type ProjectEvidence } from './types';
import { b5Evidence, b6Evidence } from './events';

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
    kind: 'na',
    asOf: '2026-12-22',
    why: {
      en: 'No reliable measurement found. A gap is better than an estimate, so the criterion does not count until there is one.',
      de: 'Keine verlässliche Messung gefunden. Lieber eine Lücke als eine Schätzung: Das Kriterium zählt erst, wenn es eine gibt.',
    },
    sources: [],
  },
  A5: {
    value: 692,
    kind: 'dated',
    asOf: '2025-01',
    why: {
      en: 'Active nodes in January 2025. A newer count was not found, and the source site did not answer on 27 December 2026.',
      de: 'Aktive Nodes im Januar 2025. Eine neuere Zählung wurde nicht gefunden, und die Quellseite antwortete am 27. Dezember 2026 nicht.',
    },
    sources: [
      { label: 'kaspanodes.com', url: 'https://kaspanodes.com' },
    ],
  },
  B1: {
    value: 8,
    kind: 'assessed',
    asOf: '2026-12-27',
    why: {
      en: 'The founding company DAGlabs was dissolved. No company or foundation controls the network. Foundations such as the Kaspa Ecosystem Foundation (KEF), announced in March 2024, support development; according to a co-founder (February 2026), it has given grants to three core developers.',
      de: 'Die Gründungsfirma DAGlabs wurde aufgelöst. Keine Firma oder Stiftung kontrolliert das Netz. Stiftungen wie die im März 2024 vorgestellte Kaspa Ecosystem Foundation (KEF) fördern die Entwicklung; laut einem Mitgründer (Februar 2026) gab sie Zuschüsse für drei Kernentwickler.',
    },
    sources: [
      { label: 'Blockworks, Kaspa disclosures', url: 'https://app.blockworks.com/projects/kaspa/disclosures' },
      { label: 'Kaspa wiki, prehistory', url: 'https://wiki.kaspa.org/en/prehistory' },
      { label: 'Kaspa Ecosystem Foundation, announcement, March 2024', url: 'https://bitcointalk.org/index.php?topic=5490039.0' },
      { label: 'Yonatan Sompolinsky on funding, Feb 2026', url: 'https://hashdag.medium.com/in-which-it-was-never-my-choice-to-hold-the-fire-we-found-937314149402' },
    ],
  },
  B2: {
    value: 5,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'The code is open and dozens have contributed. Assessment, not measured: a small core does most of the work.',
      de: 'Der Code ist offen, mitgewirkt haben Dutzende. Einschätzung, nicht gemessen: Ein kleiner Kern macht den Großteil der Arbeit.',
    },
    sources: [
      { label: 'kaspa.org, about', url: 'https://kaspa.org/about-kaspa/' },
      { label: 'Blockworks, Kaspa', url: 'https://blockworks.com/token-transparency/filing/kaspa' },
      { label: 'rusty-kaspa repository', url: 'https://github.com/kaspanet/rusty-kaspa' },
    ],
  },
  B3: {
    value: 8,
    kind: 'assessed',
    asOf: '2026-12-26',
    why: {
      en: 'No company owns the brand. There are several independent wallets.',
      de: 'Keine Firma besitzt die Marke. Es gibt mehrere unabhängige Wallets.',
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
      en: 'The protocol has no treasury and no upgrade keys. The community fund with four key holders (two must sign) pays for development, but has no power over the protocol. Until model 0.2 it was counted here by mistake.',
      de: 'Das Protokoll hat keine Kasse und keine Upgrade-Schlüssel. Die Community-Kasse mit vier Schlüsseln (zwei müssen unterschreiben) bezahlt Entwicklung, hat aber keine Macht über das Protokoll. Bis Modell 0.2 zählte sie hier irrtümlich mit.',
    },
    sources: [
      { label: 'Blockworks, Kaspa disclosures', url: 'https://app.blockworks.com/projects/kaspa/disclosures' },
    ],
  },
  B5: b5Evidence('kaspa'),
  B6: b6Evidence('kaspa'),
  C1: {
    value: 30,
    kind: 'assessed',
    basis: 'judgement',
    asOf: '2026-12-27',
    why: {
      en: 'No premine. DAGlabs, funded by investors, mined for about five months after the start: at most 3% of the maximum supply according to the Kaspa wiki, which is run by the community. In December 2020, before the start, the founder had announced that the company would be the largest miner on day one and that Kaspa does not claim to be a fair launch. According to the wiki, the planned mining hardware never came and the company mined on rented computers. There is no evidence that it was in fact the largest miner. The announced head start is rated like an allocation in advance; by the plain share it would be 3. The same post announced a sale of rights to future coins before the start; an article published under Kaspa’s name and a Blockworks report state that there was no pre-sale; this is not independently verified.',
      de: 'Kein Premine. Die von Investoren finanzierte Firma DAGlabs schürfte nach dem Start etwa fünf Monate lang mit: laut dem von der Community geführten Kaspa-Wiki höchstens 3 % der maximalen Menge. Im Dezember 2020, vor dem Start, hatte der Gründer angekündigt, dass die Firma am ersten Tag der größte Miner sein werde und dass Kaspa keinen fairen Start beansprucht. Laut Wiki kam die geplante Mining-Hardware nie, die Firma schürfte auf gemieteten Rechnern. Dass sie tatsächlich der größte Miner war, ist nicht belegt. Der angekündigte Vorsprung wird wie eine Vorab-Zuteilung bewertet; nach dem reinen Anteil wären es 3. Derselbe Beitrag kündigte vor dem Start einen Verkauf von Rechten auf künftige Coins an; laut einem Beitrag unter dem Namen Kaspa und einem Bericht von Blockworks gab es ihn nicht. Unabhängig geprüft ist das nicht.',
    },
    sources: [
      { label: 'Kaspa, fair launch', url: 'https://medium.com/kaspa-currency/kaspas-fair-launch-7a6138446621' },
      { label: 'Blockworks, Kaspa disclosures', url: 'https://app.blockworks.com/projects/kaspa/disclosures' },
      { label: 'Kaspa wiki, prehistory', url: 'https://wiki.kaspa.org/en/prehistory' },
      { label: 'Yonatan Sompolinsky on the launch, Dec 2020', url: 'https://hashdag.medium.com/in-which-i-love-my-truly-truly-fair-60e74cbaaf7b' },
    ],
  },
  C2: {
    value: null,
    kind: 'na',
    asOf: '2026-12-27',
    why: {
      en: 'The share held by insiders today is not known, so the criterion does not count. What is documented is an announcement: in December 2020, before the start, the founder wrote that DAGlabs, a company funded by investors, makes its money by mining Kaspa, would be the largest miner on day one, and that Kaspa does not claim to be a fair launch. He gave no percentage, and there is no evidence that it happened as announced. According to the Kaspa wiki, DAGlabs mined at most 3% of the maximum supply, which went to investors, former staff and advisers; this is not independently verified and does not cover all early insiders. Until 27 December 2026 the site showed an estimate of 25% here; no source was found for that number, so it was removed. The start itself counts in C1. Fairness then rests on C1 alone. By the rule of the calculator that counts as incomplete, so Kaspa’s range is less certain than the others.',
      de: 'Welchen Anteil Insider heute halten, ist nicht bekannt, deshalb zählt das Kriterium nicht. Belegt ist eine Ankündigung: Im Dezember 2020, vor dem Start, schrieb der Gründer, dass die von Investoren finanzierte Firma DAGlabs ihr Geld mit dem Schürfen von Kaspa verdient, am ersten Tag der größte Miner sein werde und dass Kaspa keinen fairen Start beansprucht. Einen Prozentsatz nannte er nicht, und dass es so kam, ist nicht belegt. Laut Kaspa-Wiki schürfte DAGlabs höchstens 3 % der maximalen Menge, die an Investoren, frühere Mitarbeiter und Berater ging; das ist nicht unabhängig geprüft und umfasst nicht alle frühen Insider. Bis zum 27. Dezember 2026 stand hier eine Einschätzung von 25 %; für diese Zahl fand sich keine Quelle, deshalb ist sie entfernt. Der Start selbst zählt bei C1. Fairness stützt sich damit nur auf C1. Nach der Regel des Rechners gilt das als unvollständig, die Spanne von Kaspa ist also unsicherer als die der anderen.',
    },
    sources: [
      { label: 'Blockworks, Kaspa filing', url: 'https://blockworks.com/token-transparency/filing/kaspa' },
      { label: 'Blockworks, Kaspa disclosures', url: 'https://app.blockworks.com/projects/kaspa/disclosures' },
      { label: 'Kaspa wiki, prehistory', url: 'https://wiki.kaspa.org/en/prehistory' },
      { label: 'Yonatan Sompolinsky on the launch, Dec 2020', url: 'https://hashdag.medium.com/in-which-i-love-my-truly-truly-fair-60e74cbaaf7b' },
    ],
  },
  C3: noTokenVotes('2026-01-06'),
};
