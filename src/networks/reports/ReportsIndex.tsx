import type { Metadata } from "next";
import { netMeta } from "../meta";
import { NetShell } from "../NetShell";
import { data, net, type Lang } from "../paths";
import { loadReports } from "./data";
import "./reports.css";

const T = {
  en: {
    title: "Monthly reports: the state of Bitcoin and Tor decentralization",
    description:
      "One report per month on how concentrated Bitcoin and Tor are by hosting provider: averages, changes, largest hosts and notable events.",
    h1: "State of the networks",
    lead: "A short report at the end of every month: how concentrated Bitcoin and Tor were, what changed against the month before, and which hosting providers mattered most. Built automatically from the daily snapshots.",
    days: (d: number, all: number) => (d < all ? `${d} of ${all} days` : `${d} days`),
  },
  de: {
    title: "Monatsberichte: wie dezentral Bitcoin und Tor sind",
    description:
      "Ein Bericht pro Monat dazu, wie stark Bitcoin und Tor bei wenigen Hostern gebündelt sind: Durchschnitte, Veränderungen, größte Hoster und auffällige Ereignisse.",
    h1: "Lage der Netze",
    lead: "Ein kurzer Bericht am Ende jedes Monats: wie gebündelt Bitcoin und Tor waren, was sich gegenüber dem Vormonat verändert hat und welche Hoster am meisten zählten. Automatisch aus den Tagesständen gebaut.",
    days: (d: number, all: number) => (d < all ? `${d} von ${all} Tagen` : `${d} Tage`),
  },
} as const;

export function reportsMeta(lang: Lang): Metadata {
  const t = T[lang];
  return netMeta(lang, "/networks/reports", t.title, t.description);
}

export default function ReportsIndex({ lang }: { lang: Lang }) {
  const t = T[lang];
  const de = lang === "de";
  const n = (v: number) => (de ? String(v).replace(".", ",") : String(v));
  const reports = loadReports();
  return (
    <NetShell lang={lang} current="/reports" className="report">
      <div className="wrap report-head">
        <h1>{t.h1}</h1>
        <p className="report-lead">{t.lead}</p>
      </div>
      <div className="wrap">
        <ol className="report-list">
          {reports.map((r) => (
            <li key={r.month}>
              <a href={net(lang, `/reports/${r.month}`)}>
                <span className="report-list-month">{de ? r.labelDe : r.label}</span>
                <span className="report-list-meta">{t.days(r.days, r.daysInMonth)}</span>
                <span className="report-list-nums num">
                  <span>
                    <span className="dot dot-btc" /> {n(r.bitcoin.metrics.ni.avg)}
                  </span>
                  <span>
                    <span className="dot dot-tor" /> {n(r.tor.metrics.ni.avg)}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ol>
        {de ? (
          <p className="report-note">
            Zahlen pro Monat: die durchschnittliche Zahl der Hoster, die zusammen mehr als die Hälfte der Bitcoin-Knoten
            mit erkennbarem Hoster (<span className="dot dot-btc" />) und aller Tor-Relays (<span className="dot dot-tor" />)
            betreiben. Höher heißt breiter verteilt. Der laufende Monat bekommt seinen Bericht, sobald er vorbei ist.
            Rohdaten: <a href={data("reports.json")}>reports.json</a>.
          </p>
        ) : (
          <p className="report-note">
            Numbers per month: the average count of hosting providers that together run more than half of the Bitcoin
            nodes with a visible host (<span className="dot dot-btc" />) and of all Tor relays (<span className="dot dot-tor" />
            ). Higher is more spread out. The current month gets its report once it is over. Raw data:{" "}
            <a href={data("reports.json")}>reports.json</a>.
          </p>
        )}
      </div>
    </NetShell>
  );
}
