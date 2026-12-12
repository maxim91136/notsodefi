import type { Metadata } from "next";
import { netMeta } from "../meta";
import { NetShell } from "../NetShell";
import { data, net, type Lang } from "../paths";
import { fmtShare, loadHosts } from "./data";
import "../reports/reports.css";
import "./hosts.css";

const T = {
  en: {
    title: "Hosting providers behind Bitcoin and Tor",
    description:
      "The 40 hosting providers (ASNs) that matter most to Bitcoin nodes and Tor relays together: share of each network, rank and history.",
    h1: "The hosting providers behind Bitcoin and Tor",
    lead: (n: number) =>
      `The ${n} providers that matter most to both networks together, ranked by their combined share of Bitcoin nodes with a visible host and of Tor relays. Each has its own page with its history since August 2026.`,
    region: "Hosting providers, scrolls sideways",
    provider: "Provider",
    country: "Country",
    note: (d: string) => `Shares as of ${d}: of Bitcoin nodes with a visible hosting provider, and of all Tor relays. Raw data: `,
  },
  de: {
    title: "Hoster hinter Bitcoin und Tor",
    description:
      "Die 40 Hosting-Anbieter (ASNs), die für Bitcoin-Knoten und Tor-Relays zusammen am meisten zählen: Anteil an jedem Netz, Rang und Verlauf.",
    h1: "Die Hoster hinter Bitcoin und Tor",
    lead: (n: number) =>
      `Die ${n} Anbieter, die für beide Netze zusammen am meisten zählen, geordnet nach ihrem gemeinsamen Anteil an Bitcoin-Knoten mit erkennbarem Hoster und an Tor-Relays. Jeder hat eine eigene Seite mit Verlauf seit August 2026.`,
    region: "Hoster, seitlich scrollbar",
    provider: "Anbieter",
    country: "Land",
    note: (d: string) => `Anteile vom ${d}: an Bitcoin-Knoten mit erkennbarem Hoster und an allen Tor-Relays. Rohdaten: `,
  },
} as const;

export function hostsMeta(lang: Lang): Metadata {
  const t = T[lang];
  return netMeta(lang, "/networks/hosts", t.title, t.description);
}

export default function HostsIndex({ lang }: { lang: Lang }) {
  const t = T[lang];
  const hosts = loadHosts();
  const asOf = hosts[0]?.tor.asOf ?? "";
  return (
    <NetShell lang={lang} current="/hosts" className="report">
      <div className="wrap report-head">
        <h1>{t.h1}</h1>
        <p className="report-lead">{t.lead(hosts.length)}</p>
      </div>
      <div className="wrap">
        <div className="hosts-scroll" role="region" aria-label={t.region} tabIndex={0}>
          <table className="hosts-table">
            <thead>
              <tr>
                <th scope="col" className="num">
                  #
                </th>
                <th scope="col">{t.provider}</th>
                <th scope="col">{t.country}</th>
                <th scope="col" className="r">
                  <span className="dot dot-btc" /> Bitcoin
                </th>
                <th scope="col" className="r">
                  <span className="dot dot-tor" /> Tor
                </th>
              </tr>
            </thead>
            <tbody>
              {hosts.map((h) => (
                <tr key={h.asn}>
                  <td className="num muted">{h.rank}</td>
                  <th scope="row">
                    <a href={net(lang, `/hosts/${h.slug}`)}>{h.name}</a>
                    <span className="hosts-asn">{h.asn}</span>
                  </th>
                  <td className="muted">{h.country}</td>
                  <td className="num r">{h.bitcoin.count > 0 ? fmtShare(h.bitcoin.share, lang) : "–"}</td>
                  <td className="num r">{h.tor.count > 0 ? fmtShare(h.tor.share, lang) : "–"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="report-note">
          {t.note(new Date(asOf + "T00:00:00Z").toLocaleDateString(lang === "de" ? "de-DE" : "en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }))}
          <a href={data("hosts.json")}>hosts.json</a>.
        </p>
      </div>
    </NetShell>
  );
}
