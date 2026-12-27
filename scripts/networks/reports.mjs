// Monthly "State of the networks" reports, built from the daily snapshots.
// Pure functions (no file access) so the numbers can be tested
// (tests/reports.test.mjs at the repo root).
//
// A month gets a report once it is over and has at least MIN_DAYS snapshots.
// Days whose Bitcoin node data was carried over (stale) are left out of the
// Bitcoin hosting numbers, exactly like the 7-day average on the site.
// The same goes for days from a break at the source on, in the month it falls
// into (source-break.mjs); the next month is not compared with the one before.

import { BREAK_NOTE, SOURCE_BREAK } from "./source-break.mjs";

export const MIN_DAYS = 7;

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/**
 * @typedef {{ count: number, nn: number, ni: number, hhi: number, stale?: boolean, dist: Record<string, number> }} SideDay
 * @typedef {{ date: string, bitcoin: SideDay, tor: SideDay }} Day
 */

export function monthLabel(month) {
  const [y, m] = month.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];

/** Deutscher Monatsname: "2026-11" → "November 2026". */
export function monthLabelDe(month) {
  const [y, m] = month.split("-").map(Number);
  return `${MONATE[m - 1]} ${y}`;
}

const round1 = (n) => Math.round(n * 10) / 10;
const de1 = (n) => String(n).replace(".", ",");

function stats(values) {
  if (values.length === 0) return null;
  const sum = values.reduce((a, b) => a + b, 0);
  return {
    start: values[0],
    end: values[values.length - 1],
    avg: round1(sum / values.length),
    min: Math.min(...values),
    max: Math.max(...values),
  };
}

/** Shares (%) of the largest hosts on a day, by ASN. */
function shares(dist) {
  const total = Object.values(dist).reduce((a, b) => a + b, 0);
  const out = {};
  for (const [asn, c] of Object.entries(dist)) out[asn] = total > 0 ? (c / total) * 100 : 0;
  return out;
}

function sideReport(days, side, prevDays, nameOf, brk) {
  const usable = (d) => !(side === "bitcoin" && d[side].stale);
  const cut = side === "bitcoin" && brk !== null;
  const splits = cut && days[0].date < brk.from && days[days.length - 1].date >= brk.from;
  const hostingDays = days.filter((d) => usable(d) && !(splits && d.date >= brk.from));
  const after = cut && days[0].date > brk.to && prevDays.some((d) => d.date <= brk.to);
  const prevHosting = after ? [] : prevDays.filter(usable);
  const metric = (key, list) => stats(list.map((d) => d[side][key]));
  const prevAvg = (key, list) => {
    const s = metric(key, list);
    return s ? s.avg : null;
  };

  const metrics = {
    ni: { ...metric("ni", hostingDays), prevAvg: prevAvg("ni", prevHosting) },
    hhi: { ...metric("hhi", hostingDays), prevAvg: prevAvg("hhi", prevHosting) },
    nn: { ...metric("nn", days), prevAvg: prevAvg("nn", prevDays) },
    count: { ...metric("count", hostingDays), prevAvg: prevAvg("count", prevHosting) },
  };

  let topHosts = [];
  if (hostingDays.length > 0) {
    const first = shares(hostingDays[0][side].dist);
    const last = shares(hostingDays[hostingDays.length - 1][side].dist);
    topHosts = Object.entries(last)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([asn, share]) => ({
        asn,
        name: nameOf(asn),
        shareEnd: round1(share),
        shareStart: round1(first[asn] ?? 0),
      }));
  }

  return {
    sourceBreak: splits ? "within" : after ? "before" : null,
    metrics,
    topHosts,
    series: {
      ni: hostingDays.map((d) => d[side].ni),
      hhi: hostingDays.map((d) => d[side].hhi),
      nn: days.map((d) => d[side].nn),
    },
  };
}

function compare(avg, prev, prevLabel, unitWord = "") {
  if (prev === null || prev === undefined) return "";
  if (avg === prev) return ` (the same as in ${prevLabel})`;
  return ` (${avg > prev ? "up" : "down"} from ${prev}${unitWord} in ${prevLabel})`;
}

function vergleich(avg, prev, prevLabel) {
  if (prev === null || prev === undefined) return "";
  if (avg === prev) return ` (gleich wie im ${prevLabel})`;
  return ` (${avg > prev ? "mehr als" : "weniger als"} ${de1(prev)} im ${prevLabel})`;
}

/** Dieselben Sätze wie summarize(), auf Deutsch. */
function summarizeDe(r) {
  const prev = r.previous ? monthLabelDe(r.previous) : null;
  const b = r.bitcoin.metrics;
  const t = r.tor.metrics;
  const lines = [];
  if (b.ni.avg !== undefined) {
    lines.push(
      `Bitcoin-Hosting: An einem durchschnittlichen Tag betrieben ${de1(b.ni.avg)} Hoster mehr als die Hälfte der Knoten mit erkennbarem Hoster${prev ? vergleich(b.ni.avg, b.ni.prevAvg, prev) : ""}.`,
    );
  }
  lines.push(
    `Tor-Hosting: An einem durchschnittlichen Tag betrieben ${de1(t.ni.avg)} Hoster mehr als die Hälfte aller Relays${prev ? vergleich(t.ni.avg, t.ni.prevAvg, prev) : ""}.`,
  );
  lines.push(
    b.nn.min === b.nn.max
      ? `Bitcoin-Mining: ${b.nn.min} Pools fanden an jedem Tag des Monats mehr als die Hälfte aller Blöcke.`
      : `Bitcoin-Mining: Zwischen ${b.nn.min} und ${b.nn.max} Pools fanden mehr als die Hälfte aller Blöcke, im Schnitt ${de1(b.nn.avg)}.`,
  );
  const bTop = r.bitcoin.topHosts[0];
  const tTop = r.tor.topHosts[0];
  if (bTop && tTop) {
    lines.push(
      `Größte Hoster zum Monatsende: ${bTop.name} bei Bitcoin (${de1(bTop.shareEnd)} %) und ${tTop.name} bei Tor (${de1(tTop.shareEnd)} %).`,
    );
  }
  return lines;
}

function summarize(r) {
  const prev = r.previous ? monthLabel(r.previous) : null;
  const b = r.bitcoin.metrics;
  const t = r.tor.metrics;
  const lines = [];
  if (b.ni.avg !== undefined) {
    lines.push(
      `Bitcoin hosting: on an average day, ${b.ni.avg} hosting providers ran more than half of the nodes with a visible host${prev ? compare(b.ni.avg, b.ni.prevAvg, prev) : ""}.`,
    );
  }
  lines.push(
    `Tor hosting: on an average day, ${t.ni.avg} hosting providers ran more than half of all relays${prev ? compare(t.ni.avg, t.ni.prevAvg, prev) : ""}.`,
  );
  lines.push(
    b.nn.min === b.nn.max
      ? `Bitcoin mining: ${b.nn.min} pools found more than half of all blocks on every day of the month.`
      : `Bitcoin mining: between ${b.nn.min} and ${b.nn.max} pools found more than half of all blocks, ${b.nn.avg} on average.`,
  );
  const bTop = r.bitcoin.topHosts[0];
  const tTop = r.tor.topHosts[0];
  if (bTop && tTop) {
    lines.push(
      `Largest hosts at month end: ${bTop.name} for Bitcoin (${bTop.shareEnd}%) and ${tTop.name} for Tor (${tTop.shareEnd}%).`,
    );
  }
  return lines;
}

/**
 * @param {Day[]} days all daily snapshots, oldest first
 * @param {(asn: string) => string} nameOf readable host name
 * @param {{ date: string }[]} events all detected events
 * @param {string} today ISO date of the latest snapshot; its month is still running
 * @param {{ from: string, to: string } | null} [brk] break in the Bitcoin node series
 */
export function buildReports(days, nameOf, events, today, brk = SOURCE_BREAK) {
  const byMonth = new Map();
  for (const d of days) {
    const m = d.date.slice(0, 7);
    if (!byMonth.has(m)) byMonth.set(m, []);
    byMonth.get(m).push(d);
  }
  const running = today.slice(0, 7);
  const months = [...byMonth.keys()].sort();
  const reports = [];

  for (let i = 0; i < months.length; i++) {
    const month = months[i];
    const mdays = byMonth.get(month);
    if (month >= running || mdays.length < MIN_DAYS) continue;
    const prevMonth = i > 0 ? months[i - 1] : null;
    const prevDays = prevMonth ? byMonth.get(prevMonth) : [];
    const [y, m] = month.split("-").map(Number);
    const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();

    const r = {
      month,
      label: monthLabel(month),
      labelDe: monthLabelDe(month),
      days: mdays.length,
      daysInMonth,
      from: mdays[0].date,
      to: mdays[mdays.length - 1].date,
      staleDays: mdays.filter((d) => d.bitcoin.stale).length,
      previous: prevMonth && prevDays.length >= MIN_DAYS ? prevMonth : null,
      bitcoin: sideReport(mdays, "bitcoin", prevMonth && prevDays.length >= MIN_DAYS ? prevDays : [], nameOf, brk),
      tor: sideReport(mdays, "tor", prevMonth && prevDays.length >= MIN_DAYS ? prevDays : [], nameOf, null),
      events: events.filter((e) => e.date.startsWith(month)),
    };
    r.summary = summarize(r);
    r.summaryDe = summarizeDe(r);
    if (r.bitcoin.sourceBreak) {
      const split = r.bitcoin.sourceBreak === "within";
      r.summary.push(BREAK_NOTE.en + (split ? " The Bitcoin hosting numbers of this month therefore end on 24 October." : ""));
      r.summaryDe.push(BREAK_NOTE.de + (split ? " Die Bitcoin-Hosting-Zahlen dieses Monats enden deshalb am 24. Oktober." : ""));
    }
    reports.push(r);
  }
  return reports.reverse();
}
