import { projects } from '@/lib/data/projects';
import { B5_EVENTS, B6_RECORD } from '@/lib/data/evidence/events';
import type { Lang } from '@/lib/i18n';

type Text = [en: string, de: string];

/**
 * One short line per network for the three keys that are not dated events. Each line shortens the reason
 * given for B2, B3 and B4 in the evidence; change them together.
 */
export const SHORT: Record<string, { program: Text; name: Text; treasury: Text }> = {
  bitcoin: { program: ['a handful of people can merge into the main program', 'eine Handvoll Personen kann Code ins Hauptprogramm übernehmen'], name: ['nobody owns the name', 'niemandem gehört der Name'], treasury: ['none', 'keine'] },
  ethereum: { program: ['several teams, several programs', 'mehrere Teams, mehrere Programme'], name: ['foundation runs ethereum.org', 'Stiftung betreibt ethereum.org'], treasury: ['none in the protocol', 'keine im Protokoll'] },
  litecoin: { program: ['one program, few people', 'ein Programm, wenige Personen'], name: ['foundation holds the trademark', 'Stiftung hält die Marke'], treasury: ['none', 'keine'] },
  dogecoin: { program: ['one program, few people', 'ein Programm, wenige Personen'], name: ['foundation owns the trademark', 'Stiftung besitzt die Marke'], treasury: ['none', 'keine'] },
  bitcoincash: { program: ['a small group', 'eine kleine Gruppe'], name: ['no owner known', 'kein Eigentümer bekannt'], treasury: ['none', 'keine'] },
  monero: { program: ['closed core team, by invitation', 'geschlossenes Kernteam, nur auf Einladung'], name: ['treated as common property', 'gilt als Gemeingut'], treasury: ['none', 'keine'] },
  kaspa: { program: ['open code, small core (assessment)', 'offener Code, kleiner Kern (Einschätzung)'], name: ['no company owns the name', 'keine Firma besitzt den Namen'], treasury: ['none with power over the protocol', 'keine mit Macht über das Protokoll'] },
  etc: { program: ['one program, few core developers', 'ein Programm, wenige Kernentwickler'], name: ['no single owner known', 'kein einzelner Eigentümer bekannt'], treasury: ['none today', 'heute keine'] },
};

/** Changes to the way a network is secured, from the interventions counted in B6. */
export const SECURING: Record<string, { short: Text; long: Text; url?: string }> = {
  ethereum: {
    short: ['2022 from proof of work to proof of stake', '2022 von Proof of Work auf Proof of Stake'],
    long: [
      'On 15 September 2022 Ethereum switched from proof of work to proof of stake. Blocks are no longer proposed by miners but by validators, who have deposited ETH for it. There was no coin vote: protocol changes are decided in an informal process off the chain, mainly among protocol developers; node operators can refuse to adopt them.',
      'Am 15. September 2022 wechselte Ethereum von Proof of Work auf Proof of Stake. Blöcke schlagen seitdem nicht mehr Miner vor, sondern Validatoren, die dafür ETH hinterlegt haben. Eine Abstimmung nach Coins gab es nicht: Protokolländerungen werden in einem informellen Verfahren außerhalb der Kette entschieden, vor allem unter Protokollentwicklern; Node-Betreiber können die Übernahme verweigern.',
    ],
    url: 'https://ethereum.org/governance/',
  },
  monero: {
    short: ['mining algorithm changed four times, 2018 and 2019', 'Mining-Verfahren 2018 und 2019 viermal geändert'],
    long: ['The mining algorithm was changed four times in 2018 and 2019. It stayed proof of work. Who decided is not documented here.', 'Das Mining-Verfahren wurde 2018 und 2019 viermal geändert. Es blieb Proof of Work. Wer entschieden hat, ist hier nicht belegt.'],
  },
  dogecoin: {
    short: ['since 2014 mined together with Litecoin', 'seit 2014 gemeinsam mit Litecoin gemined'],
    long: ['Since 2014 Dogecoin can be mined together with Litecoin, so much of its security comes from Litecoin miners. Who decided is not documented here.', 'Seit 2014 kann Dogecoin gemeinsam mit Litecoin gemined werden, ein großer Teil der Sicherheit kommt damit von Litecoin-Minern. Wer entschieden hat, ist hier nicht belegt.'],
  },
  etc: {
    short: ['new mining algorithm 2020', 'neues Mining-Verfahren 2020'],
    long: ['The mining algorithm was changed in 2020. It stayed proof of work. Who decided is not documented here.', 'Das Mining-Verfahren wurde 2020 geändert. Es blieb Proof of Work. Wer entschieden hat, ist hier nicht belegt.'],
  },
};

/** All networks against the five key questions, in words and without a score. Cards on a phone, a table on wide screens. */
export function KeysOverview({ lang }: { lang: Lang }) {
  const i = lang === 'de' ? 1 : 0;
  const t = (en: string, de: string) => [en, de][i];
  const heads = [
    t('Halt or freeze alone?', 'Allein anhalten?'),
    t('Rules changed', 'Regeln geändert'),
    t('Program', 'Programm'),
    t('Name', 'Name'),
    t('Treasury', 'Kasse'),
  ];
  const rows = projects.map((p) => {
    const events = (B5_EVENTS[p.id] ?? []).map((e) => e.date.slice(0, 4));
    const r = B6_RECORD[p.id];
    return {
      id: p.id,
      name: p.name,
      cells: [
        t('no one', 'niemand') + (events.length ? t(`; stepped in ${events.join(', ')}`, `; eingegriffen ${events.join(', ')}`) : t('; no case found', '; kein Fall gefunden')),
        t(`${r.hardForks} hard ${r.hardForks === 1 ? 'fork' : 'forks'}, ${r.interventions.length} ${r.interventions.length === 1 ? 'intervention' : 'interventions'}`, `${r.hardForks} Hard ${r.hardForks === 1 ? 'Fork' : 'Forks'}, ${r.interventions.length} ${r.interventions.length === 1 ? 'Eingriff' : 'Eingriffe'}`) + (SECURING[p.id] ? `; ${SECURING[p.id].short[i]}` : ''),
        SHORT[p.id].program[i],
        SHORT[p.id].name[i],
        SHORT[p.id].treasury[i],
      ],
    };
  });

  return (
    <>
      <div className="hidden md:block">
        <table className="w-full table-fixed text-sm">
          <thead>
            <tr className="border-b border-white/25 text-left align-bottom">
              <th scope="col" className="w-[16%] py-2 pr-3">{t('Network', 'Netz')}</th>
              {heads.map((h) => <th key={h} scope="col" className="py-2 pr-3">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-white/10 align-top">
                <th scope="row" className="py-2 pr-3 text-left font-semibold text-white">{r.name}</th>
                {r.cells.map((c, n) => <td key={heads[n]} className="py-2 pr-3 text-white/75">{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="space-y-3 md:hidden">
        {rows.map((r) => (
          <li key={r.id} className="border border-white/15 p-3">
            <h3 className="mb-1 font-semibold text-white">{r.name}</h3>
            <dl className="grid grid-cols-[7.5rem_1fr] gap-x-3 gap-y-1 text-sm">
              {r.cells.map((c, n) => (
                <div key={heads[n]} className="contents">
                  <dt className="text-white/55">{heads[n]}</dt>
                  <dd className="text-white/85">{c}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}
