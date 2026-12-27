import Link from 'next/link';
import { projects } from '@/lib/data/projects';
import { evidenceFor } from '@/lib/data/evidence';
import { B5_EVENTS } from '@/lib/data/evidence/events';
import { ENTRY, CHECKED, POWER_PRICE, powerPerMonth, type Fact } from '@/lib/data/entry-costs';
import { KeysOverview, SECURING } from './KeysOverview';
import { ModelStatus } from '@/components/scores/ModelStatus';
import { Collapse } from '@/components/ui';
import { localePath, fmt1, type Lang } from '@/lib/i18n';
import { formatDate } from '@/lib/utils/formatting';

const link = 'text-blue-400 hover:text-blue-300 underline';

/** The five keys, each answered with the evidence behind one criterion. No new rating. */
const KEYS: [id: string, en: string, de: string][] = [
  ['B5', 'Who can halt or freeze?', 'Wer kann anhalten oder einfrieren?'],
  ['B6', 'How have the rules changed?', 'Wie haben sich die Regeln geändert?'],
  ['B2', 'Who maintains the program?', 'Wer pflegt das Programm?'],
  ['B3', 'Who controls name and access?', 'Wer hat Name und Zugang?'],
  ['B4', 'Who holds treasury and upgrade keys?', 'Wer hält Kasse und Upgrade-Schlüssel?'],
];

function Source({ fact, lang }: { fact: Fact; lang: Lang }) {
  if (!fact.url) return null;
  return (
    <>
      {' '}
      <a className={link} href={fact.url} target="_blank" rel="noopener noreferrer">
        {fact.secondary ? (lang === 'de' ? 'Zweitquelle' : 'secondary source') : lang === 'de' ? 'Quelle' : 'source'}
      </a>
    </>
  );
}

export function KeysView({ lang }: { lang: Lang }) {
  const de = lang === 'de';
  const t = (en: string, d: string) => (de ? d : en);
  const usd = (n: number) => `${n.toLocaleString(de ? 'de-DE' : 'en-US')} ${t('US dollars', 'US-Dollar')}`;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold mb-4">{t('Who has the keys?', 'Wer hat die Schlüssel?')}</h1>
      <ModelStatus lang={lang} className="mb-4" />
      <p className="mb-8 max-w-2xl text-white/70">
        {t(
          'The central question of model 1.2, asked the same way for every rated network: who can stop it, change it or speak for it, and what does it cost to check or to take part? Nothing here is a new score.',
          'Die zentrale Frage von Modell 1.2, für jedes bewertete Netz gleich gestellt: Wer kann es anhalten, ändern oder für es sprechen, und was kostet es, zu prüfen oder mitzubestimmen? Nichts hier ist eine neue Note.',
        )}
      </p>

      <h2 className="mb-3 text-2xl">{t('All eight at a glance', 'Alle acht auf einen Blick')}</h2>
      <KeysOverview lang={lang} />

      <h2 className="mt-12 mb-3 text-2xl">{t('The keys, network by network', 'Die Schlüssel, Netz für Netz')}</h2>
      {projects.map((p) => {
        const e = evidenceFor(p.id);
        const decided = (B5_EVENTS[p.id] ?? []).map((x) => ({ when: `${x.date.slice(5, 7)}/${x.date.slice(0, 4)}`, who: x.by?.[lang] ?? t('not documented', 'nicht belegt') }));
        return (
          <Collapse key={p.id} title={p.name} hint={ENTRY[p.id].method[lang]}>
            <dl className="space-y-4 text-white/80">
              {SECURING[p.id] && (
                <div>
                  <dt className="font-semibold text-white">{t('Has the way it is secured changed?', 'Wurde geändert, wie es gesichert wird?')}</dt>
                  <dd className="mt-1 text-sm">
                    {SECURING[p.id].long[de ? 1 : 0]}
                    {SECURING[p.id].url && <> <a className={link} href={SECURING[p.id].url} target="_blank" rel="noopener noreferrer">{t('source', 'Quelle')}</a></>}
                  </dd>
                </div>
              )}
              {KEYS.map(([id, en, d]) => (
                <div key={id}>
                  <dt className="font-semibold text-white">{t(en, d)}</dt>
                  <dd className="mt-1 text-sm">
                    {e[id].why[lang]}
                    {e[id].sources.slice(0, 2).map((s) => (
                      <span key={s.url}>
                        {' '}
                        <a className={link} href={s.url} target="_blank" rel="noopener noreferrer">{t('source', 'Quelle')}</a>
                      </span>
                    ))}
                    {id === 'B5' && decided.length > 0 && (
                      <span className="mt-1 block text-white/65">{t('Who decided: ', 'Wer entschied: ')}{decided.map((x) => `${x.when} ${x.who}`).join('; ')}.</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm">
              <Link className={link} href={localePath(lang, `/projects/${p.id}`)}>{t(`All 14 criteria of ${p.name}`, `Alle 14 Kriterien von ${p.name}`)} →</Link>
            </p>
          </Collapse>
        );
      })}

      <h2 className="mt-12 mb-3 text-2xl">{t('Check it yourself: a node of your own', 'Selbst prüfen: eine eigene Node')}</h2>
      <ul className="space-y-3 text-sm text-white/80">
        {projects.map((p) => (
          <li key={p.id} className="border-b border-white/10 pb-3">
            <span className="font-semibold text-white">{p.name}:</span> {ENTRY[p.id].node[lang]}.
            <Source fact={ENTRY[p.id].node} lang={lang} />
          </li>
        ))}
      </ul>

      <h2 className="mt-12 mb-3 text-2xl">{t('Take part: what it takes to help decide', 'Mitbestimmen: was es dafür braucht')}</h2>
      <p className="mb-3 text-sm text-white/70">
        {t('At proof of work, one device alone practically never finds a block: miners join a pool. The pool, not the miner, decides what goes into its blocks.', 'Bei Proof of Work findet ein einzelnes Gerät praktisch nie allein einen Block: Miner schließen sich einem Pool an. Was in die Blöcke kommt, bestimmt der Pool, nicht der Miner.')}
      </p>
      <ul className="space-y-3 text-sm text-white/80">
        {projects.map((p) => {
          const c = ENTRY[p.id];
          return (
            <li key={p.id} className="border-b border-white/10 pb-3">
              <span className="font-semibold text-white">{p.name}:</span>{' '}
              {c.device && (
                <>
                  {t('one device, for example', 'ein Gerät, zum Beispiel')} {de ? c.device.name.replace('13.5', fmt1('de', 13.5)) : c.device.name}: {t('about', 'rund')} {usd(c.device.price)}{' '}
                  <a className={link} href={c.device.priceSource} target="_blank" rel="noopener noreferrer">{t(`price of ${formatDate(c.device.priceDate, lang)}`, `Preis vom ${formatDate(c.device.priceDate, lang)}`)}</a>
                  , {t('electricity about', 'Strom rund')} {usd(powerPerMonth(c.device.watts))} {t('a month', 'im Monat')}.{' '}
                </>
              )}
              {c.participate[lang]}
              <Source fact={c.participate} lang={lang} />
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-sm text-white/60">
        {t(
          `As of ${formatDate(CHECKED, lang)}. Electricity: continuous use at ${POWER_PRICE.usd} US dollars per kWh, the world average for businesses in the third quarter of 2026. `,
          `Stand ${formatDate(CHECKED, lang)}. Strom: Dauerbetrieb zu ${fmt1(lang, POWER_PRICE.usd, 3)} US-Dollar je kWh, Weltmittel für Gewerbe im dritten Quartal 2026. `,
        )}
        <a className={link} href={POWER_PRICE.url} target="_blank" rel="noopener noreferrer">GlobalPetrolPrices</a>
        {t(
          '. Device prices are single list offers; miners often pay less for power. The figures are not measured by one common rule, so they are shown and not scored.',
          '. Gerätepreise sind einzelne Angebotspreise; Miner zahlen für Strom oft weniger. Die Angaben sind nicht nach einer gemeinsamen Regel gemessen, deshalb werden sie gezeigt und nicht benotet.',
        )}
      </p>
    </div>
  );
}
