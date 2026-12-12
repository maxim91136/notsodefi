// Strukturierte Daten des Bereichs „Netze“: der offene Datensatz. Inline auf /networks und /de/networks.
// Herausgeber ist die Person wie im übrigen Dreier-Labs-Standard (keine Organisation).
import type { Lang } from "./paths";

const BASE = "https://notsodefi.com";
const STEVE = { "@type": "Person", "@id": "https://dreierlabs.com/#steve", name: "Steve Dreier", url: "https://dreierlabs.com/" };

export function networksJsonLd(lang: Lang) {
  const de = lang === "de";
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "@id": `${BASE}/networks#data`,
    name: de
      ? "NotSoDeFi Netze: Hosting- und Länderbündelung von Bitcoin, Tor, Lightning und Nostr"
      : "NotSoDeFi Networks: hosting and country concentration of Bitcoin, Tor, Lightning and Nostr",
    description: de
      ? "Tägliche Stände dazu, wie viele Hoster (ASNs) und Länder mehr als die Hälfte der Bitcoin-Knoten, Tor-Relays, Lightning-Knoten und Nostr-Relays betreiben, mit Nakamoto-Koeffizient und HHI."
      : "Daily snapshots of how many hosting providers (ASNs) and countries run more than half of the Bitcoin nodes, Tor relays, Lightning nodes and Nostr relays, with Nakamoto coefficient and HHI.",
    url: de ? `${BASE}/de/networks` : `${BASE}/networks`,
    inLanguage: lang,
    creator: STEVE,
    license: "https://creativecommons.org/licenses/by/4.0/",
    isAccessibleForFree: true,
    temporalCoverage: "2026-08/..",
    measurementTechnique:
      "Nakamoto coefficient and Herfindahl-Hirschman Index per network, computed from public node and relay lists resolved to ASNs",
    distribution: ["network.json", "reports.json", "hosts.json"].map((f) => ({
      "@type": "DataDownload",
      encodingFormat: "application/json",
      contentUrl: `${BASE}/networks/data/${f}`,
    })),
  };
}
