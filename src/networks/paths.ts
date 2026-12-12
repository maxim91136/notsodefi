// Adressen im Bereich „Netze“. Englisch unter /networks, Deutsch unter /de/networks (wie der Rest von NotSoDeFi).
// Offene Daten, Abzeichen und Feed liegen sprachunabhängig unter /networks/…
export type Lang = "en" | "de";

/** Seite im Bereich: net("de", "/hosts") → "/de/networks/hosts". */
export function net(lang: Lang, p = ""): string {
  return (lang === "de" ? "/de/networks" : "/networks") + p;
}

/** Offene Datei: data("network.json") → "/networks/data/network.json". */
export const data = (file: string): string => `/networks/data/${file}`;

export const FEED = "/networks/feed.xml";
export const SITE = "https://notsodefi.com";
