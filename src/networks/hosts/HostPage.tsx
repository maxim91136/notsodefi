import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { netMeta } from "../meta";
import { NetShell } from "../NetShell";
import { net, type Lang } from "../paths";
import { BREAK_NOTE } from "../../../scripts/networks/source-break.mjs";
import { fmtShare, loadHosts, type Host } from "./data";
import "../reports/reports.css";
import "./hosts.css";

export function hostParams() {
  return loadHosts().map((h) => ({ slug: h.slug }));
}

export function hostMeta(lang: Lang, slug: string): Metadata {
  const h = loadHosts().find((x) => x.slug === slug);
  if (!h) return {};
  const de = lang === "de";
  return netMeta(
    lang,
    `/networks/hosts/${h.slug}`,
    de ? `${h.name} (${h.asn}) bei Bitcoin und Tor` : `${h.name} (${h.asn}) in Bitcoin and Tor`,
    de
      ? `${h.name} betreibt ${fmtShare(h.bitcoin.share, lang)} der Bitcoin-Knoten mit erkennbarem Hoster und ${fmtShare(h.tor.share, lang)} der Tor-Relays. Verlauf, Rang und was ein Ausfall bedeuten würde.`
      : `${h.name} runs ${fmtShare(h.bitcoin.share)} of Bitcoin nodes with a visible host and ${fmtShare(h.tor.share)} of Tor relays. History, rank and what an outage would mean.`,
    `/networks/og/${h.slug}.png`,
  );
}

function fmt(n: number, lang: Lang): string {
  return n.toLocaleString(lang === "de" ? "de-DE" : "en-US");
}

function day(iso: string, lang: Lang): string {
  return new Date(iso + "T00:00:00Z").toLocaleDateString(lang === "de" ? "de-DE" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Both shares over time on one percentage axis, direct labels at the line ends. */
function ShareChart({ h, lang, narrow = false }: { h: Host; lang: Lang; narrow?: boolean }) {
  // Two drawings: a wide one for desktop and a narrow one for phones, so the
  // 12 px labels stay 12 px instead of shrinking with the viewBox.
  const W = narrow ? 360 : 760;
  const H = narrow ? 200 : 240;
  const L = 40;
  const R = narrow ? 84 : 70;
  const T = 12;
  const B = 28;
  const vals = h.series.flatMap((p) => [p.bitcoin, p.tor]).filter((v): v is number => v !== null);
  const max = Math.max(1, ...vals) * 1.15;
  const n = h.series.length;
  const x = (i: number) => L + (n === 1 ? 0 : (i / (n - 1)) * (W - L - R));
  const y = (v: number) => T + (1 - v / max) * (H - T - B);
  const step = max > 10 ? 5 : max > 4 ? 2 : max > 2 ? 1 : 0.5;
  const ticks: number[] = [];
  for (let v = 0; v <= max; v += step) ticks.push(v);

  const path = (key: "bitcoin" | "tor") => {
    let d = "";
    let pen = false;
    h.series.forEach((p, i) => {
      const v = p[key];
      if (v === null) {
        pen = false;
        return;
      }
      d += `${pen ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`;
      pen = true;
    });
    return d;
  };
  const lastOf = (key: "bitcoin" | "tor") => {
    for (let i = n - 1; i >= 0; i--) if (h.series[i]![key] !== null) return { i, v: h.series[i]![key]! };
    return null;
  };
  const lb = lastOf("bitcoin");
  const lt = lastOf("tor");
  // Keep the two end labels apart.
  let yb = lb ? y(lb.v) : 0;
  let yt = lt ? y(lt.v) : 0;
  if (lb && lt && Math.abs(yb - yt) < 16) {
    const mid = (yb + yt) / 2;
    if (yb <= yt) {
      yb = mid - 8;
      yt = mid + 8;
    } else {
      yb = mid + 8;
      yt = mid - 8;
    }
  }

  return (
    <figure className={`host-chart ${narrow ? "host-chart-narrow" : "host-chart-wide"}`}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={
          lang === "de"
            ? `Anteil von ${h.name} vom ${day(h.series[0]!.date, lang)} bis ${day(h.series[n - 1]!.date, lang)}: am Ende Bitcoin ${lb ? fmtShare(lb.v, lang) : "keiner"}, Tor ${lt ? fmtShare(lt.v, lang) : "keiner"}.`
            : `Share of ${h.name} from ${day(h.series[0]!.date, lang)} to ${day(h.series[n - 1]!.date, lang)}: Bitcoin ${lb ? fmtShare(lb.v) : "none"}, Tor ${lt ? fmtShare(lt.v) : "none"} at the end.`
        }
      >
        {ticks.map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="rgb(232 184 90 / 0.14)" strokeWidth={1} />
            <text x={L - 8} y={y(v) + 4} textAnchor="end" fontSize="12" fill="#9fb0cf">
              {lang === "de" ? `${String(v).replace(".", ",")} %` : `${v}%`}
            </text>
          </g>
        ))}
        <path d={path("tor")} fill="none" stroke="#5b8ce6" strokeWidth={2} strokeLinejoin="round" />
        <path d={path("bitcoin")} fill="none" stroke="#d9862f" strokeWidth={2} strokeLinejoin="round" />
        {lb && (
          <text x={x(lb.i) + 8} y={yb + 4} fontSize="12" fill="#f6ead2">
            Bitcoin {fmtShare(lb.v, lang)}
          </text>
        )}
        {lt && (
          <text x={x(lt.i) + 8} y={yt + 4} fontSize="12" fill="#f6ead2">
            Tor {fmtShare(lt.v, lang)}
          </text>
        )}
        <text x={L} y={H - 6} fontSize="12" fill="#9fb0cf">
          {day(h.series[0]!.date, lang)}
        </text>
        <text x={W - R} y={H - 6} fontSize="12" fill="#9fb0cf" textAnchor="end">
          {day(h.series[n - 1]!.date, lang)}
        </text>
      </svg>
      <figcaption>
        {lang === "de"
          ? "Anteil an Bitcoin-Knoten mit erkennbarem Hoster (orange) und an Tor-Relays (blau), ein Wert pro Tag. Lücken sind Tage, an denen sich die Bitcoin-Knotendaten nicht abrufen ließen. "
          : "Share of Bitcoin nodes with a visible host (amber) and of Tor relays (blue), one value per day. Gaps are days when Bitcoin node data could not be fetched. "}
        {BREAK_NOTE[lang]}
      </figcaption>
    </figure>
  );
}

function Side({ name, side, unit, dot, lang }: { name: string; side: Host["bitcoin"]; unit: string; dot: string; lang: Lang }) {
  return (
    <div className="host-side">
      <div className="host-side-head">
        <span className={`dot ${dot}`} /> {name}
      </div>
      {side.count > 0 ? (
        <>
          <div className="host-big num">{fmtShare(side.share, lang)}</div>
          <div className="host-sub">
            {fmt(side.count, lang)} {unit}
            {side.rank !== null && <>, {lang === "de" ? "Rang" : "rank"} {side.rank}</>}
          </div>
        </>
      ) : (
        <>
          <div className="host-big num muted">{lang === "de" ? "0 %" : "0%"}</div>
          <div className="host-sub">{lang === "de" ? `Keine ${unit} hier` : `No ${unit} here`}</div>
        </>
      )}
    </div>
  );
}

function countryDe(cc: string): string {
  try {
    return new Intl.DisplayNames(["de"], { type: "region" }).of(cc) ?? cc;
  } catch {
    return cc;
  }
}

export default function HostPage({ lang, slug }: { lang: Lang; slug: string }) {
  const hosts = loadHosts();
  const i = hosts.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const h = hosts[i]!;
  const prev = hosts[i - 1];
  const next = hosts[i + 1];
  const both = h.bitcoin.count > 0 && h.tor.count > 0;
  const de = lang === "de";
  const all = net(lang, "/hosts");
  const sh = (n: number) => fmtShare(n, lang);

  return (
    <NetShell lang={lang} current="/hosts" className="report">
      <div className="wrap report-head">
        <p className="report-kicker">
          <a href={all}>{de ? "Hoster" : "Hosting providers"}</a>
        </p>
        <h1>{h.name}</h1>
        <p className="report-meta">
          {de
            ? `${h.asn}, Registrierungsland: ${countryDe(h.country)}. Nummer ${h.rank} der ${hosts.length} Anbieter, die für Bitcoin und Tor zusammen am meisten zählen.`
            : `${h.asn}, registered in ${h.country}. Number ${h.rank} of the ${hosts.length} providers that matter most to Bitcoin and Tor together.`}
        </p>
      </div>

      <div className="wrap host-grid">
        <Side name="Bitcoin" side={h.bitcoin} unit={de ? "Knoten mit erkennbarem Hoster" : "nodes with a visible host"} dot="dot-btc" lang={lang} />
        <Side name="Tor" side={h.tor} unit="Relays" dot="dot-tor" lang={lang} />
        <div className="host-outage">
          <h2>{de ? `Wenn ${h.name} ausfiele` : `If ${h.name} went down`}</h2>
          {de ? (
            <p>
              {both ? "Beide Netze wären auf einmal getroffen. " : ""}
              {h.bitcoin.count > 0 &&
                `Bitcoin verlöre ${sh(h.bitcoin.share)} seiner Knoten mit erkennbarem Hoster, danach würden ${h.bitcoin.moreToHalf} weitere Anbieter die Hälfte wegnehmen (sonst ${h.bitcoin.before}). `}
              {h.tor.count > 0 &&
                `Tor verlöre ${sh(h.tor.share)} seiner Relays, danach würden ${h.tor.moreToHalf} weitere Anbieter die Hälfte wegnehmen (sonst ${h.tor.before}).`}
            </p>
          ) : (
            <p>
              {both ? "Both networks would be hit at once. " : ""}
              {h.bitcoin.count > 0 &&
                `Bitcoin would lose ${sh(h.bitcoin.share)} of its nodes with a visible host, and ${h.bitcoin.moreToHalf} more providers would then take out half (normally ${h.bitcoin.before}). `}
              {h.tor.count > 0 &&
                `Tor would lose ${sh(h.tor.share)} of its relays, and ${h.tor.moreToHalf} more providers would then take out half (normally ${h.tor.before}).`}
            </p>
          )}
          <a className="btn" href={`${net(lang)}#whatif=${h.asn}`}>
            {de ? "Im Simulator ausprobieren" : "Try it in the simulator"}
          </a>
        </div>
      </div>

      <div className="wrap host-history">
        <h2>{de ? "Anteil im Verlauf" : "Share over time"}</h2>
        <ShareChart h={h} lang={lang} />
        <ShareChart h={h} lang={lang} narrow />
      </div>

      <nav className="wrap report-pager" aria-label={de ? "Andere Anbieter" : "Other providers"}>
        {prev ? (
          <a className="btn" href={net(lang, `/hosts/${prev.slug}`)}>
            {de ? "Nummer" : "Number"} {prev.rank}: {prev.name}
          </a>
        ) : (
          <a className="btn" href={all}>
            {de ? "Alle Anbieter" : "All providers"}
          </a>
        )}
        {next ? (
          <a className="btn" href={net(lang, `/hosts/${next.slug}`)}>
            {de ? "Nummer" : "Number"} {next.rank}: {next.name}
          </a>
        ) : (
          <a className="btn" href={all}>
            {de ? "Alle Anbieter" : "All providers"}
          </a>
        )}
      </nav>
    </NetShell>
  );
}
