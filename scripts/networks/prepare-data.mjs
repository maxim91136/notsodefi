// Bereich „Netze“ (früher NoSinglePoint). Läuft vor jedem `next build` (package.json "prebuild").
// Liest data/networks/ und schreibt public/networks/data/*.json, public/networks/feed.xml und public/networks/badge/*.svg.
// Joins the latest daily snapshot with the deterministic ASN sphere layout
// into a single static JSON file the client fetches at runtime.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { detectEvents } from "./events.mjs";
import { buildReports, monthLabel } from "./reports.mjs";
import { buildHosts } from "./hosts.mjs";
import { countrySummary, byCountry, nakamoto as countryNakamoto } from "./countries.mjs";
import { badgeSvg, cardSvg } from "./badges.mjs";
import { buildGroups } from "./groups.mjs";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const DATA = path.join(ROOT, "data", "networks");
// NETWORKS_PUB: other output folder (tests write to a temporary one).
const PUB = process.env.NETWORKS_PUB ? path.resolve(process.env.NETWORKS_PUB) : path.join(ROOT, "public", "networks");
const SNAPSHOTS_DIR = path.join(DATA, "snapshots");
const LAYOUT_PATH = path.join(DATA, "layout", "asn-positions.json");
const SCORES_PATH = path.join(DATA, "scores", "latest.json");
const OUT_DIR = path.join(PUB, "data");
const OUT_PATH = path.join(OUT_DIR, "network.json");

function latestSnapshotFile() {
  const files = readdirSync(SNAPSHOTS_DIR).filter((f) => f.endsWith(".json"));
  if (files.length === 0) {
    throw new Error("No snapshots in data/snapshots — run the networks pipeline first");
  }
  files.sort();
  return files[files.length - 1];
}

const snapshotFile = latestSnapshotFile();
const snapshot = JSON.parse(readFileSync(path.join(SNAPSHOTS_DIR, snapshotFile), "utf-8"));
const layout = JSON.parse(readFileSync(LAYOUT_PATH, "utf-8"));
const rollingAverages = JSON.parse(readFileSync(SCORES_PATH, "utf-8"));
// The infrastructure averages are recomputed below by company; the pipeline stores them by ASN.

// Registered AS names from the IP -> ASN cache, as a readable fallback for
// ASNs outside the curated provider list ("HETZNER-AS - Hetzner Online GmbH, DE"
// becomes "Hetzner Online GmbH").
const ASN_CACHE_PATH = path.join(DATA, "asn-cache.json");
const asNameByAsn = new Map();
for (const info of Object.values(JSON.parse(readFileSync(ASN_CACHE_PATH, "utf-8")))) {
  if (!info.asName || asNameByAsn.has(info.asn)) continue;
  const afterDash = info.asName.includes(" - ") ? info.asName.split(" - ").slice(1).join(" - ") : info.asName;
  const name = afterDash.replace(/,\s*[A-Z]{2}$/, "").trim();
  if (name) asNameByAsn.set(info.asn, name);
}

const positionByAsn = new Map(layout.positions.map((p) => [p.asn, p]));
const countryOf = (asn) => positionByAsn.get(asn)?.country ?? "??";

// One company, several ASNs: all headline figures count the company (see groups.mjs).
const allDays = readdirSync(SNAPSHOTS_DIR).filter((f) => f.endsWith(".json")).sort()
  .map((f) => ({ date: f.replace(".json", ""), ...JSON.parse(readFileSync(path.join(SNAPSHOTS_DIR, f), "utf-8")) }));
const weight = {};
for (const d of allDays) {
  for (const net of [d.bitcoin, d.tor, d.nostr]) {
    for (const [asn, c] of Object.entries(net?.asn_distribution ?? {})) weight[asn] = (weight[asn] ?? 0) + c;
  }
}
const groups = buildGroups(JSON.parse(readFileSync(path.join(DATA, "provider-groups.json"), "utf-8")), asNameByAsn, weight);
const hostName = (asn) => groups.name(asn) ?? positionByAsn.get(asn)?.providerName ?? asNameByAsn.get(asn) ?? asn;

/** Smallest number of companies holding more than half. */
function half(values) {
  const sorted = [...values].sort((a, b) => b - a);
  const all = sorted.reduce((a, b) => a + b, 0);
  let sum = 0;
  let n = 0;
  while (all > 0 && sum <= all / 2) sum += sorted[n++];
  return n;
}
const hhi = (values) => {
  const all = values.reduce((a, b) => a + b, 0);
  return all > 0 ? values.reduce((a, c) => a + ((c / all) * 100) ** 2, 0) : 0;
};
/** A snapshot's network with its figures counted by company. The stored ASN distribution stays as measured. */
function byCompany(net) {
  if (!net) return net;
  const companies = groups.merge(net.asn_distribution);
  const values = Object.values(companies);
  return { ...net, companies, nakamoto_infra: half(values), hhi_infra: Math.round(hhi(values)) };
}
for (const d of allDays) {
  d.bitcoin = byCompany(d.bitcoin);
  d.tor = byCompany(d.tor);
  d.nostr = byCompany(d.nostr);
}
snapshot.bitcoin = byCompany(snapshot.bitcoin);
snapshot.tor = byCompany(snapshot.tor);

// Lightning and Nostr from the latest snapshot that has them (a source can fail on a day).
const latestWith = (key) => [...allDays].reverse().find((d) => d[key])?.[key] ?? null;
const lnSnap = latestWith("lightning");
const nostrSnap = latestWith("nostr");
const lnNodes = lnSnap?.asn_distribution ?? {};
const lnCapacity = lnSnap?.capacity_distribution ?? {};
const nostrRelays = nostrSnap?.asn_distribution ?? {};
const lnCapacityTotal = Object.values(lnCapacity).reduce((a, b) => a + b, 0);

const asns = new Set([
  ...Object.keys(snapshot.bitcoin.asn_distribution),
  ...Object.keys(snapshot.tor.asn_distribution),
  ...Object.keys(lnNodes),
  ...Object.keys(nostrRelays),
]);

const nodes = [...asns]
  .map((asn) => {
    const position = positionByAsn.get(asn);
    if (!position) return null; // layout not yet regenerated for this ASN
    return {
      asn,
      category: position.category,
      providerName: position.providerName,
      asName: asNameByAsn.get(asn) ?? null,
      company: groups.of(asn),
      companyName: groups.name(groups.of(asn)) ?? hostName(groups.of(asn)),
      country: position.country,
      x: position.x,
      y: position.y,
      z: position.z,
      bitcoinCount: snapshot.bitcoin.asn_distribution[asn] ?? 0,
      torCount: snapshot.tor.asn_distribution[asn] ?? 0,
      lightningNodes: lnNodes[asn] ?? 0,
      lightningCapacity: lnCapacity[asn] ?? 0,
      nostrRelays: nostrRelays[asn] ?? 0,
    };
  })
  .filter((n) => n !== null);

// Providers that carry at least two of the four networks, ranked by their
// summed share (Lightning by channel capacity). The 3D scene draws these as
// roots between the clusters; a short list keeps it readable.
const TOP_LINKS = 20;
const shareSum = (n) =>
  n.bitcoinCount / snapshot.bitcoin.node_count +
  n.torCount / snapshot.tor.relay_count +
  (lnCapacityTotal ? n.lightningCapacity / lnCapacityTotal : 0) +
  (nostrSnap ? n.nostrRelays / nostrSnap.relay_count : 0);
const links = nodes
  .map((n) => ({
    asn: n.asn,
    networks: [n.bitcoinCount, n.torCount, n.lightningCapacity, n.nostrRelays].filter((c) => c > 0).length,
    weight: shareSum(n),
  }))
  .filter((l) => l.networks >= 2)
  .sort((a, b) => b.weight - a.weight)
  .slice(0, TOP_LINKS);

// Cross-layer highlight: ASNs present in both networks, ranked by combined
// dominance (their share of Bitcoin nodes plus their share of Tor relays).
// Only the top N are surfaced as connections — with 410+ overlapping ASNs
// in a typical snapshot, drawing all of them would be a hairball; the
// point is to highlight the infrastructure that matters, not enumerate
// every incidental overlap.
const TOP_CONNECTIONS = 50;

const connections = Object.keys(snapshot.bitcoin.companies)
  .filter((asn) => (snapshot.tor.companies[asn] ?? 0) > 0)
  .map((asn) => ({
    asn,
    dominance: snapshot.bitcoin.companies[asn] / snapshot.bitcoin.node_count + snapshot.tor.companies[asn] / snapshot.tor.relay_count,
  }))
  .sort((a, b) => b.dominance - a.dominance)
  .slice(0, TOP_CONNECTIONS);

// Daily history of the headline numbers, oldest first, for the trend section.
// One small row per snapshot (~100 bytes), so the full archive stays cheap.
const history = allDays.map((s) => {
    const row = (n, count) => {
      // Largest hosting provider that day, by readable name.
      let topAsn = null;
      let topCount = 0;
      let sum = 0;
      for (const [asn, c] of Object.entries(n.companies)) {
        sum += c;
        if (c > topCount) {
          topCount = c;
          topAsn = asn;
        }
      }
      return {
      count,
      nn: n.nakamoto_network,
      ni: n.nakamoto_infra,
      hhi: Math.round(n.hhi_infra),
      stale: n.stale_since ? true : undefined,
      top: topAsn ? hostName(topAsn) : undefined,
      topShare: sum > 0 ? Math.round((topCount / sum) * 1000) / 10 : undefined,
      dist: n.companies,
      nc: countryNakamoto(byCountry(n.asn_distribution, countryOf)),
      raw: n.asn_distribution,
      };
    };
    return {
      date: s.date,
      bitcoin: row(s.bitcoin, s.bitcoin.node_count),
      tor: row(s.tor, s.tor.relay_count),
      ...(s.nostr ? { nostr: { count: s.nostr.relay_count, ni: s.nostr.nakamoto_infra, hhi: s.nostr.hhi_infra } } : {}),
      ...(s.lightning
        ? { lightning: { count: s.lightning.node_count, ni: s.lightning.nakamoto_infra, hhi: s.lightning.hhi_infra, nc: s.lightning.nakamoto_capacity } }
        : {}),
    };
  });

const allEvents = detectEvents(history);
const events = allEvents.slice(0, 60);
// Hand-written product news (data/neu.json): date, title, link, one sentence. Feeds the site block and the Atom feed.
const news = JSON.parse(readFileSync(path.join(DATA, "neu.json"), "utf-8"))
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 20);
const reports = buildReports(history, hostName, allEvents, snapshotFile.replace(".json", ""));
const hosts = buildHosts(history, (asn) => ({
  name: hostName(asn),
  country: positionByAsn.get(asn)?.country ?? "??",
  category: positionByAsn.get(asn)?.category ?? "Unknown",
}));

// Lightning (third network, since December 2026): latest snapshot that has it.
function lightningSummary() {
  for (const day of [...allDays].reverse()) {
    const l = day.lightning;
    if (!l) continue;
    const capTotal = Object.values(l.capacity_distribution).reduce((a, b) => a + b, 0);
    const top = Object.entries(l.asn_distribution)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([asn, nodes]) => {
        // A provider group (e.g. Amazon) can span several ASNs; count Bitcoin and Tor on all of them.
        const companies = new Set((l.asn_groups?.[asn] ?? [asn]).map(groups.of));
        const sum = (dist) => [...companies].reduce((acc, a) => acc + (dist[a] ?? 0), 0);
        const node = { b: sum(snapshot.bitcoin.companies), t: sum(snapshot.tor.companies) };
        return {
          asn,
          name: l.asn_names[asn] ?? hostName(asn),
          nodes,
          share: Math.round((nodes / l.node_count) * 1000) / 10,
          capacityShare: capTotal > 0 ? Math.round(((l.capacity_distribution[asn] ?? 0) / capTotal) * 1000) / 10 : 0,
          bitcoinNodes: node.b,
          torRelays: node.t,
        };
      });
    return {
      date: day.date,
      node_count: l.node_count,
      nakamoto_infra: l.nakamoto_infra,
      hhi_infra: l.hhi_infra,
      nakamoto_capacity: l.nakamoto_capacity,
      tor_capacity_share: l.tor_capacity_share,
      providers: Object.keys(l.asn_distribution).length,
      top,
    };
  }
  return null;
}

// Nostr relays (fourth network, since December 2026): latest snapshot that has them.
function nostrSummary() {
  for (const day of [...allDays].reverse()) {
    const n = day.nostr;
    if (!n) continue;
    return {
      date: day.date,
      relay_count: n.relay_count,
      relays_listed: n.relays_listed,
      nakamoto_infra: n.nakamoto_infra,
      hhi_infra: n.hhi_infra,
      providers: Object.keys(n.companies).length,
      countries: countrySummary(n.asn_distribution, countryOf, 3),
      top: Object.entries(n.companies)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([asn, relays]) => ({
          asn,
          name: hostName(asn),
          relays,
          share: Math.round((relays / n.relay_count) * 1000) / 10,
          bitcoinNodes: snapshot.bitcoin.companies[asn] ?? 0,
          torRelays: snapshot.tor.companies[asn] ?? 0,
        })),
    };
  }
  return null;
}

// Same window as the pipeline; days with carried-over node data do not count.
for (const key of ["bitcoin", "tor"]) {
  const window = allDays.slice(-rollingAverages.window_days).map((d) => d[key]).filter(Boolean);
  const fresh = window.filter((e) => !e.stale_since);
  const infra = fresh.length > 0 ? fresh : window;
  const avg = (values) => Math.round((values.reduce((a, b) => a + b, 0) / values.length) * 100) / 100;
  rollingAverages[key].avg_nakamoto_infra = avg(infra.map((e) => e.nakamoto_infra));
  rollingAverages[key].avg_hhi_infra = avg(infra.map((e) => e.hhi_infra));
}

const output = {
  generated_at: new Date().toISOString(),
  snapshot_date: snapshotFile.replace(".json", ""),
  bitcoin: {
    node_count: snapshot.bitcoin.node_count,
    // Nodes with a public IP that resolved to an ASN (the rest are onion/I2P/CJDNS).
    resolved_count: Object.values(snapshot.bitcoin.asn_distribution).reduce((a, b) => a + b, 0),
    stale_since: snapshot.bitcoin.stale_since ?? null,
    nakamoto_network: snapshot.bitcoin.nakamoto_network,
    nakamoto_infra: snapshot.bitcoin.nakamoto_infra,
    hhi_infra: snapshot.bitcoin.hhi_infra,
  },
  tor: {
    relay_count: snapshot.tor.relay_count,
    nakamoto_network: snapshot.tor.nakamoto_network,
    nakamoto_infra: snapshot.tor.nakamoto_infra,
    hhi_infra: snapshot.tor.hhi_infra,
  },
  nodes,
  connections,
  history: history.map(({ date, bitcoin, tor }) => ({
    date,
    bitcoin: { ...bitcoin, top: undefined, topShare: undefined, dist: undefined, raw: undefined },
    tor: { ...tor, top: undefined, topShare: undefined, dist: undefined, raw: undefined },
  })),
  events,
  news,
  hostSlugs: hosts.map((h) => h.slug),
  links,
  sceneTotals: {
    lightningNodes: lnSnap?.node_count ?? 0,
    lightningCapacity: lnCapacityTotal,
    nostrRelays: nostrSnap?.relay_count ?? 0,
  },
  // Country level. Bitcoin uses the last day with fresh node data.
  lightning: lightningSummary(),
  nostr: nostrSummary(),
  countries: {
    bitcoin: {
      ...countrySummary(([...history].reverse().find((d) => !d.bitcoin.stale) ?? history.at(-1)).bitcoin.raw, countryOf),
      asOf: ([...history].reverse().find((d) => !d.bitcoin.stale) ?? history.at(-1)).date,
    },
    tor: { ...countrySummary(history.at(-1).tor.raw, countryOf), asOf: history.at(-1).date },
  },
  rollingAverage: {
    window_days: rollingAverages.window_days,
    bitcoin: {
      avg_nakamoto_network: rollingAverages.bitcoin.avg_nakamoto_network,
      avg_nakamoto_infra: rollingAverages.bitcoin.avg_nakamoto_infra,
      avg_hhi_infra: rollingAverages.bitcoin.avg_hhi_infra,
    },
    tor: {
      avg_nakamoto_network: rollingAverages.tor.avg_nakamoto_network,
      avg_nakamoto_infra: rollingAverages.tor.avg_nakamoto_infra,
      avg_hhi_infra: rollingAverages.tor.avg_hhi_infra,
    },
  },
};

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, JSON.stringify(output));
console.log(`Wrote ${nodes.length} nodes from ${snapshotFile} to ${OUT_PATH}`);

// Atom feed of the same events, so people can follow changes without visiting.
const SITE = "https://notsodefi.com";
const SEC = `${SITE}/networks`;
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Monthly reports: open data file for the /reports pages, plus sitemap entries.
writeFileSync(path.join(OUT_DIR, "reports.json"), JSON.stringify(reports));
writeFileSync(path.join(OUT_DIR, "hosts.json"), JSON.stringify(hosts));
// Sitemap: src/app/sitemap.ts liest reports.json und hosts.json selbst.
console.log(`Wrote ${reports.length} monthly reports, ${hosts.length} host profiles`);

const reportEntries = reports.slice(0, 12).map(
  (r) => `  <entry>
    <id>tag:notsodefi.com,networks:${r.to}:report-${r.month}</id>
    <title>${esc(`State of the networks: ${monthLabel(r.month)}`)}</title>
    <updated>${r.to}T23:59:00Z</updated>
    <link href="${SEC}/reports/${r.month}"/>
    <summary>${esc(r.summary.join(" "))}</summary>
  </entry>`,
);
const newsEntries = news.map(
  (n, i) => `  <entry>
    <id>${esc(`tag:notsodefi.com,networks:${n.date}:news-${i}`)}</id>
    <title>${esc(n.title)}</title>
    <updated>${n.date}T12:00:00Z</updated>
    <link href="${SEC}${n.link === "/" ? "" : n.link}"/>
    <summary>${esc(n.text)}</summary>
  </entry>`,
);
const feedEntries = events.slice(0, 30).map((e, i) => {
  return `  <entry>
    <id>${esc(`tag:notsodefi.com,networks:${e.date}:${e.network}-${e.kind}`)}</id>
    <title>${esc(e.title)}</title>
    <updated>${e.date}T12:00:00Z</updated>
    <link href="${SEC}#events"/>
    <summary>${esc(e.title)}</summary>
  </entry>`;
});
const feed = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>NotSoDeFi Networks: changes in Bitcoin, Tor, Lightning and Nostr decentralization</title>
  <subtitle>Notable day-to-day changes in how concentrated Bitcoin and Tor are, plus monthly reports, from daily snapshots.</subtitle>
  <id>${SEC}</id>
  <link href="${SEC}"/>
  <link rel="self" href="${SEC}/feed.xml"/>
  <updated>${(events[0]?.date ?? snapshotFile.replace(".json", ""))}T12:00:00Z</updated>
  <author><name>NotSoDeFi.com</name></author>
${[...newsEntries, ...reportEntries, ...feedEntries].join("\n")}
</feed>
`;
writeFileSync(path.join(PUB, "feed.xml"), feed);
console.log(`Wrote ${events.length} events, feed with ${feedEntries.length} entries`);

// Embeddable badges (see /networks/embed): rebuilt with every deploy, so they always show the latest day.
const BADGE_DIR = path.join(PUB, "badge");
mkdirSync(BADGE_DIR, { recursive: true });
const badgeDate = new Date(output.snapshot_date + "T00:00:00Z").toLocaleDateString("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const badgeSets = [
  { id: "bitcoin", network: "Bitcoin", n: output.bitcoin.nakamoto_infra, color: "#d9862f", unit: "nodes" },
  { id: "tor", network: "Tor", n: output.tor.nakamoto_infra, color: "#5b8ce6", unit: "relays" },
  ...(output.lightning
    ? [{ id: "lightning", network: "Lightning", n: output.lightning.nakamoto_capacity, color: "#d8729f", unit: "channel capacity" }]
    : []),
  ...(output.nostr ? [{ id: "nostr", network: "Nostr", n: output.nostr.nakamoto_infra, color: "#2a9a7c", unit: "relays" }] : []),
];
for (const b of badgeSets) {
  const what = b.unit === "channel capacity" ? "of the channel capacity" : `of the ${b.unit}`;
  writeFileSync(
    path.join(BADGE_DIR, `${b.id}.svg`),
    badgeSvg({
      label: `${b.network} hosting`,
      value: `${b.n} providers hold half`,
      color: b.color,
      title: `${b.network}: ${b.n} hosting providers hold more than half ${what} (NotSoDeFi Networks, ${badgeDate})`,
    }),
  );
  writeFileSync(
    path.join(BADGE_DIR, `${b.id}-card.svg`),
    cardSvg({
      network: `${b.network} hosting`,
      number: String(b.n),
      line: `hosting providers hold|more than half ${what}`,
      date: badgeDate,
      color: b.color,
    }),
  );
}
console.log(`Wrote ${badgeSets.length} badges`);
