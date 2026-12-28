/** One earlier version in full, as it was. */
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Collapse } from '@/components/ui';
import type { ArchiveVersion, Block } from '@/lib/archive';
import { fmt1, localePath, type Lang } from '@/lib/i18n';
import { fmtRange } from '@/lib/range-format';
import { formatDate } from '@/lib/utils/formatting';
import { BandTable, link, num } from './shared';

/** The wording of then: headings, paragraphs, lists and tables. */
function Wording({ blocks, label }: { blocks: Block[]; label: string }) {
  const out: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (!list.length) return;
    out.push(<ul key={`l${out.length}`} className="list-disc space-y-1 pl-6">{list.map((x, i) => <li key={i}>{x}</li>)}</ul>);
    list = [];
  };
  blocks.forEach((b, i) => {
    if (b[0] === 'li') { list.push(b[1] as string); return; }
    flush();
    if (b[0] === 'h') out.push(<h3 key={i} className="pt-3 text-lg font-semibold text-white">{b[1]}</h3>);
    else if (b[0] === 'p') out.push(<p key={i}>{b[1]}</p>);
    else {
      out.push(
        <div key={i} className="overflow-x-auto" tabIndex={0} role="region" aria-label={label}>
          <table className="w-full text-sm">
            <tbody>
              {(b[1] as string[][]).map((row, r) => (
                <tr key={r} className="border-b border-white/10">
                  {row.map((cell, c) => <td key={c} colSpan={row.length === 1 ? 5 : 1} className="py-1 pr-3 align-top">{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
    }
  });
  flush();
  return <div className="space-y-3">{out}</div>;
}

export function Archived({ lang, data }: { lang: Lang; data: ArchiveVersion }) {
  const de = lang === 'de';
  const t = (en: string, d: string) => (de ? d : en);
  const href = (p: string) => localePath(lang, p);
  const v = data.version;
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-white/80">
      <p className="mb-2 text-sm"><Link className={link} href={href('/methodology/versions')}>← {t('All versions', 'Alle Versionen')}</Link></p>
      <h1 className="mb-4 text-4xl font-bold text-white">{t(`Model ${v}`, `Modell ${v}`)}</h1>
      <p className="mb-8 rounded-md border border-[#e8a07a]/50 px-4 py-3 text-white/90">
        <strong>{t('Old version. It no longer applies.', 'Alte Version. Sie gilt nicht mehr.')}</strong>{' '}
        {t(`This is model ${v} (${formatDate(data.date, lang)}) as it stood at its end. `, `Hier steht Modell ${v} (${formatDate(data.date, lang)}), so wie es zuletzt war. `)}
        <Link className={link} href={href('/methodology')}>{t('Current methodology', 'Aktuelle Methodik')}</Link>
        {' · '}
        <a className={link} href={`https://github.com/maxim91136/notsodefi/tree/${data.commit}`} target="_blank" rel="noopener noreferrer">{t('code of then', 'Code von damals')}</a>
      </p>

      <h2 className="mb-3 text-2xl text-white">{t('Results', 'Ergebnisse')}</h2>
      <div className="mb-8 overflow-x-auto" tabIndex={0} role="region" aria-label={t('Results', 'Ergebnisse')}>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/20">
              <th className="py-2 pr-3 text-left">{t('Network', 'Netz')}</th>
              <th className="py-2 pr-3 text-right">{data.projects[0].range ? t('Range', 'Spanne') : t('Score', 'Note')}</th>
              <th className="py-2 pr-3 text-right">Chain</th>
              <th className="py-2 pr-3 text-right">Control</th>
              <th className="py-2 text-right">Fairness</th>
            </tr>
          </thead>
          <tbody>
            {data.projects.map((p) => (
              <tr key={p.id} className="border-b border-white/10">
                <td className="py-2 pr-3">{p.name}</td>
                <td className="whitespace-nowrap py-2 pr-3 text-right font-mono">{p.range ? fmtRange(lang, p.range) : fmt1(lang, p.total!)}</td>
                <td className="py-2 pr-3 text-right font-mono">{fmt1(lang, p.chain)}</td>
                <td className="py-2 pr-3 text-right font-mono">{fmt1(lang, p.control)}</td>
                <td className="py-2 text-right font-mono">{fmt1(lang, p.fairness)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Collapse title={t('The methodology page of then, word for word', 'Die Methodik-Seite von damals im Wortlaut')} defaultOpen>
        <Wording blocks={data.text[lang]} label={t('Table', 'Tabelle')} />
      </Collapse>

      <Collapse title={t('Criteria and tables of then', 'Kriterien und Stufen von damals')}>
        <div className="space-y-6">
          {data.criteria.map((c) => (
            <section key={c.id} className="space-y-2">
              <h3 className="font-semibold text-white">{c.id} {c.name[lang]}</h3>
              <p>{c.description[lang]}</p>
              <BandTable lang={lang} bands={c.bands} />
              <p className="text-sm text-white/60">{c.bands.map((b) => b.label[lang]).join(' · ')}</p>
            </section>
          ))}
        </div>
      </Collapse>

      <h2 className="mb-2 mt-8 text-2xl text-white">{t('Values of then', 'Werte von damals')}</h2>
      {data.projects.map((p) => (
        <Collapse key={p.id} title={p.name}>
          <ul className="space-y-3">
            {p.criteria.map((c) => (
              <li key={c.id} className="border-b border-white/10 pb-2">
                <p className="text-white">
                  {c.id} {data.criteria.find((x) => x.id === c.id)?.name[lang]}: {c.state === 'unknown' ? t('unknown', 'unbekannt') : c.state === 'does-not-apply' ? t('does not apply', 'trifft nicht zu') : c.value === null ? t('N/A', 'k. A.') : typeof c.value === 'number' ? num(lang, c.value) : c.value}
                  {c.score !== null && <span className="text-white/60"> → {fmt1(lang, c.score)} {t('points', 'Punkte')}</span>}
                </p>
                {c.why && <p className="text-sm">{c.why[lang]}{c.asOf && <span className="text-white/55"> ({t('as of', 'Stand')} {c.asOf})</span>}</p>}
                {c.sources && c.sources.length > 0 && (
                  <p className="break-all text-xs text-white/55">
                    {c.sources.map((s, i) => <a key={s} className="mr-3 underline" href={s} target="_blank" rel="noopener noreferrer">{t('Source', 'Quelle')} {i + 1}</a>)}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </Collapse>
      ))}
    </div>
  );
}


