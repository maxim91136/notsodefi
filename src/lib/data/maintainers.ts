/**
 * Who decides who may merge code into the most used program of each network.
 * Shown as sourced notes on the project page. Not part of any score.
 * Unknown stays unknown: no conclusion is drawn from a missing rule.
 */
type Text = { de: string; en: string };
export type MaintainerNote = {
  client: string;
  rule: Text;
  practice?: Text;
  sources: { label: string; url: string }[];
};

export const MAINTAINER_AS_OF = '2026-12-29';

const NONE: Text = {
  de: 'In den geprüften Unterlagen keine Regel, wer diese Rechte vergibt oder entzieht.',
  en: 'No rule found in the documents checked on who grants or removes these rights.',
};

export const MAINTAINERS: Record<string, MaintainerNote> = {
  bitcoin: {
    client: 'Bitcoin Core',
    rule: NONE,
    practice: {
      de: 'Am 8. Januar 2026 schlug ein Maintainer im öffentlichen Entwicklertreffen einen neuen vor, mehrere Teilnehmer stimmten zu. Am 5. Februar 2026 wurde auf Antrag eines Maintainers dessen Schlüssel aus der Prüfliste entfernt.',
      en: 'On 8 January 2026 a maintainer proposed a new one at the public developer meeting, and several participants agreed. On 5 February 2026 a maintainer’s key was removed from the verification list at their request.',
    },
    sources: [
      { label: 'Developer meeting, 2026-01-08', url: 'https://bitcoin-irc.chaincode.com/bitcoin-core-dev/2026-01-08' },
      { label: 'Pull request 34517', url: 'https://github.com/bitcoin/bitcoin/pull/34517' },
    ],
  },
  ethereum: {
    client: 'go-ethereum (Geth)',
    rule: {
      de: 'Code Owner dürfen freigegebene Änderungen zusammenführen, das Team sind die Personen mit Schreibrechten. Wer sie einsetzt, steht dort nicht.',
      en: 'Code owners may merge approved pull requests, and the team is the people with commit rights. The page does not say who appoints them.',
    },
    sources: [{ label: 'Code review guidelines', url: 'https://geth.ethereum.org/docs/developers/geth-developer/code-review-guidelines' }],
  },
  litecoin: {
    client: 'Litecoin Core',
    rule: {
      de: 'Die Beitragsregeln der Version 0.21.5.8 weisen Ernennungen einem leitenden Maintainer zu. Im geprüften Hauptzweig (master) fehlt dieser Satz.',
      en: 'The contribution rules of version 0.21.5.8 assign appointments to a lead maintainer. The master branch reviewed does not have that sentence.',
    },
    sources: [
      { label: 'CONTRIBUTING, v0.21.5.8', url: 'https://github.com/litecoin-project/litecoin/blob/v0.21.5.8/CONTRIBUTING.md' },
      { label: 'CONTRIBUTING, current', url: 'https://github.com/litecoin-project/litecoin/blob/master/CONTRIBUTING.md' },
    ],
  },
  monero: {
    client: 'Monero',
    rule: {
      de: 'Geschriebene Regel: Das Core Team verwaltet die Maintainer, kann sie bei längerer Untätigkeit oder wiederholten Verfahrensfehlern abberufen und sorgt selbst für die eigene Nachfolge aus den Maintainern.',
      en: 'Written rule: the Core Team manages the maintainers, may remove them for long inactivity or repeated process errors, and provides for its own succession from among the maintainers.',
    },
    practice: {
      de: 'Im Dezember 2019 ging die leitende Rolle an eine andere Person über. Wie sie ausgewählt wurde, steht in der Meldung nicht.',
      en: 'In December 2019 the lead role passed to another person. The announcement does not say how they were chosen.',
    },
    sources: [
      { label: 'CONTRIBUTING', url: 'https://github.com/monero-project/monero/blob/master/docs/CONTRIBUTING.md' },
      { label: 'Announcement, 2019-12-16', url: 'https://www.getmonero.org/2019/12/16/technical-responsibilities-update.html' },
    ],
  },
  dogecoin: {
    client: 'Dogecoin Core',
    rule: NONE,
    sources: [{ label: 'CONTRIBUTING', url: 'https://github.com/dogecoin/dogecoin/blob/master/CONTRIBUTING.md' }],
  },
  'bitcoin-cash': {
    client: 'Bitcoin Cash Node',
    rule: NONE,
    sources: [{ label: 'GitLab usage rules', url: 'https://docs.bitcoincashnode.org/doc/bchn-gitlab-usage-rules-and-guidelines/' }],
  },
  kaspa: {
    client: 'rusty-kaspa',
    rule: NONE,
    sources: [{ label: 'CONTRIBUTING', url: 'https://github.com/kaspanet/rusty-kaspa/blob/master/CONTRIBUTING.md' }],
  },
  'ethereum-classic': {
    client: 'Core-Geth',
    rule: NONE,
    practice: {
      de: 'Im Dezember 2024 entstand aus etclabscore/core-geth die Linie ethereumclassic/core-geth. 2026 erschienen Versionen beider Linien.',
      en: 'In December 2024, ethereumclassic/core-geth branched from etclabscore/core-geth. Both lines published releases in 2026.',
    },
    sources: [{ label: 'Project history', url: 'https://docs.coregeth.com/about/project-history/' }, { label: 'etclabscore release, 2026', url: 'https://ethereumclassic.org/blog/2026-10-15-run-your-own-etc-node-part-1-build-core-geth-from-source/' }],
  },
};
