import type { ConsensusType } from '@/lib/framework';
import type { Lang } from '@/lib/i18n';

/** The class of a network and what power means in it. A label only: it changes no score. */
export const CONSENSUS: Record<'pow' | 'pos', { name: string; power: Record<Lang, string> }> = {
  pow: {
    name: 'Proof of Work',
    power: {
      en: 'Blocks are made with computing power, so the power over blocks lies with mining pools. Holding coins gives no vote there. Which rules apply is also up to node operators and developers.',
      de: 'Blöcke entstehen durch Rechenleistung, die Macht über die Blöcke liegt deshalb bei den Mining-Pools. Coins zu besitzen gibt dort keine Stimme. Welche Regeln gelten, entscheiden auch Node-Betreiber und Entwickler.',
    },
  },
  pos: {
    name: 'Proof of Stake',
    power: {
      en: 'Those who lock up coins as a deposit (stake) decide on blocks, often through staking providers, so power follows the deposited money. Coins that are only held give no vote. Which rules apply is also up to node operators and developers.',
      de: 'Über Blöcke entscheidet, wer Coins als Pfand hinterlegt (Stake), oft über Staking-Anbieter: Die Macht folgt dem hinterlegten Geld. Nur gehaltene Coins geben keine Stimme. Welche Regeln gelten, entscheiden auch Node-Betreiber und Entwickler.',
    },
  },
};

const TONE = { pow: 'border-[#e8b85a]/45 text-[#e8c477]', pos: 'border-[#9fc7e8]/55 text-[#b9d8f2]' };

export function ConsensusChip({ type }: { type: ConsensusType }) {
  if (type !== 'pow' && type !== 'pos') return null;
  return <span className={`inline-block whitespace-nowrap rounded-sm border px-1.5 py-0.5 font-mono text-[11px] leading-none ${TONE[type]}`}>{CONSENSUS[type].name}</span>;
}

/** Both classes with their sentence, for pages that list all networks. */
export function ConsensusLegend({ lang }: { lang: Lang }) {
  const de = lang === 'de';
  return (
    <div className="border-t border-white/15 pt-4">
      <p className="!max-w-none text-[15px] text-[#e1d2b3]">
        {de
          ? 'Eine Liste, eine Frage: Wie viele müssten sich zusammentun, um das Netz zu kontrollieren? Wo diese Macht liegt, hängt von der Art des Netzes ab.'
          : 'One list, one question: how many would have to team up to control the network? Where that power lies depends on the kind of network.'}
      </p>
      <dl className="mt-3 grid gap-3 sm:grid-cols-2 sm:gap-6">
        {(['pow', 'pos'] as const).map((type) => (
          <div key={type}>
            <dt><ConsensusChip type={type} /></dt>
            <dd className="mt-1.5 text-[14px] leading-snug text-[#b9a684]">{CONSENSUS[type].power[lang]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
