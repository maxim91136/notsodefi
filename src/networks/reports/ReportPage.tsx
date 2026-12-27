import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { netMeta } from "../meta";
import { NetShell } from "../NetShell";
import { net, type Lang } from "../paths";
import { loadReports, type MetricStats, type MonthReport, type SideReport } from "./data";
import "./reports.css";

export function reportParams() {
  return loadReports().map((r) => ({ month: r.month }));
}

export function reportMeta(lang: Lang, month: string): Metadata {
  const r = loadReports().find((x) => x.month === month);
  if (!r) return {};
  const de = lang === "de";
  return netMeta(
    lang,
    `/networks/reports/${r.month}`,
    de ? `Lage der Netze: ${r.labelDe}` : `State of the networks: ${r.label}`,
    (de ? r.summaryDe : r.summary).slice(0, 2).join(" "),
  );
}

const loc = (lang: Lang) => (lang === "de" ? "de-DE" : "en-US");

function fmt(n: number, lang: Lang, digits = 0): string {
  return n.toLocaleString(loc(lang), { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function day(iso: string, lang: Lang): string {
  return new Date(iso + "T00:00:00Z").toLocaleDateString(lang === "de" ? "de-DE" : "en-GB", { day: "numeric", month: lang === "de" ? "long" : "short", timeZone: "UTC" });
}

/** Server-rendered line for one metric over the month. */
function Line({ values, color, label }: { values: number[]; color: string; label: string }) {
  if (values.length < 2) return null;
  const W = 240;
  const H = 40;
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min === max) {
    min -= 1;
    max += 1;
  }
  const pts = values
    .map((v, i) => `${((i / (values.length - 1)) * W).toFixed(1)},${(4 + (1 - (v - min) / (max - min)) * (H - 8)).toFixed(1)}`)
    .join(" ");
  return (
    <svg className="report-line" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={label}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth={1.75} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  );
}

function Change({ m, better, prevLabel, broken, lang }: { m: MetricStats; better: 1 | -1; prevLabel: string | null; broken: boolean; lang: Lang }) {
  const de = lang === "de";
  if (m.prevAvg === null && prevLabel !== null && broken)
    return <span className="report-change">{de ? `nicht mit ${prevLabel} vergleichbar` : `not comparable with ${prevLabel}`}</span>;
  if (m.prevAvg === null || prevLabel === null) return <span className="report-change">{de ? "erster Monat" : "first month"}</span>;
  const diff = Math.round((m.avg - m.prevAvg) * 10) / 10;
  if (diff === 0) return <span className="report-change">{de ? `gleich wie im ${prevLabel}` : `same as ${prevLabel}`}</span>;
  const good = Math.sign(diff) === better;
  return (
    <span className={`report-change ${good ? "is-good" : "is-bad"}`}>
      <span aria-hidden="true">{diff > 0 ? "▲" : "▼"}</span> {diff > 0 ? "+" : "−"}
      {fmt(Math.abs(diff), lang, 1)} {de ? "ggü." : "vs"} {prevLabel}
      <span className="sr-only">{good ? (de ? ", breiter verteilt" : ", more spread out") : de ? ", stärker gebündelt" : ", more concentrated"}</span>
    </span>
  );
}

const ROWS: { key: "ni" | "hhi" | "nn"; name: (side: "bitcoin" | "tor", lang: Lang) => string; better: 1 | -1; digits: number }[] = [
  { key: "ni", name: (_s, l) => (l === "de" ? "Nakamoto-Koeffizient, Hosting" : "Nakamoto coefficient, hosting"), better: 1, digits: 1 },
  { key: "hhi", name: (_s, l) => (l === "de" ? "Bündelung (HHI), Hosting" : "Concentration (HHI), hosting"), better: -1, digits: 0 },
  {
    key: "nn",
    name: (side, l) =>
      side === "bitcoin"
        ? l === "de"
          ? "Nakamoto-Koeffizient, Mining-Pools"
          : "Nakamoto coefficient, mining pools"
        : l === "de"
          ? "Nakamoto-Koeffizient, Relay-Familien"
          : "Nakamoto coefficient, relay families",
    better: 1,
    digits: 1,
  },
];

function SideBlock({ r, side, lang }: { r: MonthReport; side: "bitcoin" | "tor"; lang: Lang }) {
  const de = lang === "de";
  const s: SideReport = r[side];
  const color = side === "bitcoin" ? "var(--btc)" : "var(--tor)";
  const prevLabel = r.previous
    ? new Date(r.previous + "-01T00:00:00Z").toLocaleDateString(de ? "de-DE" : "en-GB", { month: "long", timeZone: "UTC" })
    : null;
  return (
    <section className="report-side" aria-labelledby={`${side}-h`}>
      <h2 id={`${side}-h`}>
        <span className={`dot dot-${side === "bitcoin" ? "btc" : "tor"}`} /> {side === "bitcoin" ? "Bitcoin" : "Tor"}
      </h2>
      <table className="report-table">
        <thead>
          <tr>
            <th scope="col">{de ? "Kennzahl" : "Metric"}</th>
            <th scope="col">{de ? "Schnitt" : "Average"}</th>
            <th scope="col">{de ? "Spanne" : "Range"}</th>
            <th scope="col">
              <span className="sr-only">{de ? "Tageswerte" : "Daily values"}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row) => {
            const m = s.metrics[row.key];
            if (m.avg === undefined) return null;
            return (
              <tr key={row.key}>
                <th scope="row">
                  {row.name(side, lang)}
                  <Change m={m} better={row.better} prevLabel={prevLabel} broken={s.sourceBreak !== null} lang={lang} />
                </th>
                <td className="num report-avg" style={{ color }}>
                  {fmt(m.avg, lang, row.digits)}
                </td>
                <td className="num">
                  {fmt(m.min, lang)}–{fmt(m.max, lang)}
                </td>
                <td>
                  <Line
                    values={s.series[row.key]}
                    color={color}
                    label={de ? `${row.name(side, lang)}, Tageswerte im ${r.labelDe}` : `${row.name(side, lang)}, daily values in ${r.label}`}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {s.topHosts.length > 0 && (
        <>
          <h3>
            {de ? "Größte Hoster" : "Largest hosting providers"}{" "}
            {s.sourceBreak === "within" ? (de ? "am 24. Oktober" : "on 24 October") : de ? "zum Monatsende" : "at month end"}
          </h3>
          <ol className="report-hosts">
            {s.topHosts.map((h) => {
              const d = Math.round((h.shareEnd - h.shareStart) * 10) / 10;
              return (
                <li key={h.asn}>
                  <span className="report-host-name" title={h.asn}>
                    {h.name}
                  </span>
                  <span className="report-host-bar" aria-hidden="true">
                    <span style={{ width: `${Math.min(100, h.shareEnd * 5)}%`, background: color }} />
                  </span>
                  <span className="num report-host-share">
                    {fmt(h.shareEnd, lang, 1)}
                    {de ? " %" : "%"}
                  </span>
                  <span className="num report-host-delta">{d === 0 ? "±0" : `${d > 0 ? "+" : "−"}${fmt(Math.abs(d), lang, 1)}`}</span>
                </li>
              );
            })}
          </ol>
          <p className="report-small">
            {de
              ? `Anteil an ${side === "bitcoin" ? "Knoten mit erkennbarem Hoster" : "Relays"} und Veränderung seit dem ${new Date(r.from + "T00:00:00Z").toLocaleDateString("de-DE", { day: "numeric", month: "long", timeZone: "UTC" })}. Balken: volle Breite sind 20 %.`
              : `Share of ${side === "bitcoin" ? "nodes with a visible host" : "relays"}, and change since ${day(r.from, lang)}. Bar scale: full width is 20%.`}
          </p>
        </>
      )}
    </section>
  );
}

export default function ReportPage({ lang, month }: { lang: Lang; month: string }) {
  const de = lang === "de";
  const reports = loadReports();
  const i = reports.findIndex((x) => x.month === month);
  if (i < 0) notFound();
  const r = reports[i]!;
  const newer = reports[i - 1];
  const older = reports[i + 1];
  const label = (x: MonthReport) => (de ? x.labelDe : x.label);
  const missing = r.daysInMonth - r.days;

  return (
    <NetShell lang={lang} current="/reports" className="report">
      <div className="wrap report-head">
        <p className="report-kicker">
          <a href={net(lang, "/reports")}>{de ? "Monatsbericht" : "Monthly report"}</a>
        </p>
        <h1>{de ? `Lage der Netze: ${r.labelDe}` : `State of the networks: ${r.label}`}</h1>
        {de ? (
          <p className="report-meta">
            {r.days} Tagesstände, {day(r.from, lang)} bis {day(r.to, lang)}
            {missing > 0 ? ` (${missing} ${missing === 1 ? "Tag" : "Tage"} ohne Tagesstand)` : ""}.
            {r.staleDays > 0 &&
              ` An ${r.staleDays} ${r.staleDays === 1 ? "Tag" : "Tagen"} ließen sich die Bitcoin-Knotendaten nicht abrufen; ${r.staleDays === 1 ? "dieser Tag fehlt" : "diese Tage fehlen"} in den Bitcoin-Hosting-Zahlen.`}
          </p>
        ) : (
          <p className="report-meta">
            {r.days} daily snapshots, {day(r.from, lang)} to {day(r.to, lang)}
            {missing > 0 ? ` (${missing} ${missing === 1 ? "day" : "days"} without a snapshot)` : ""}.
            {r.staleDays > 0 &&
              ` On ${r.staleDays} ${r.staleDays === 1 ? "day" : "days"} the Bitcoin node data could not be fetched; ${r.staleDays === 1 ? "that day is" : "those days are"} left out of the Bitcoin hosting numbers.`}
          </p>
        )}
        <ul className="report-summary">
          {(de ? r.summaryDe : r.summary).map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>

      <div className="wrap report-sides">
        <SideBlock r={r} side="bitcoin" lang={lang} />
        <SideBlock r={r} side="tor" lang={lang} />
      </div>

      <div className="wrap report-events">
        <h2>{de ? "Was sich in diesem Monat geändert hat" : "What changed this month"}</h2>
        {r.events.length === 0 ? (
          <p className="report-small">{de ? "Keine auffälligen Verschiebungen in diesem Monat." : "No notable shifts this month."}</p>
        ) : (
          <ol>
            {[...r.events].reverse().map((e, k) => (
              <li key={k}>
                <time dateTime={e.date}>{day(e.date, lang)}</time>
                <span>{de ? (e.titleDe ?? e.title) : e.title}</span>
              </li>
            ))}
          </ol>
        )}
      </div>

      <nav className="wrap report-pager" aria-label={de ? "Andere Monate" : "Other months"}>
        {older ? (
          <a className="btn" href={net(lang, `/reports/${older.month}`)}>
            {de ? "Vorher" : "Previous"}: {label(older)}
          </a>
        ) : (
          <span />
        )}
        {newer ? (
          <a className="btn" href={net(lang, `/reports/${newer.month}`)}>
            {de ? "Danach" : "Next"}: {label(newer)}
          </a>
        ) : (
          <a className="btn" href={net(lang)}>
            {de ? "Heutige Tageswerte" : "Today’s live data"}
          </a>
        )}
      </nav>
    </NetShell>
  );
}
