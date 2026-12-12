// Build-time access to public/networks/data/hosts.json (written by scripts/networks/prepare-data.mjs).
import { readFileSync } from "node:fs";
import path from "node:path";

export interface HostSide {
  count: number;
  share: number;
  rank: number | null;
  moreToHalf: number;
  before: number;
  asOf: string;
}

export interface Host {
  asn: string;
  slug: string;
  rank: number;
  name: string;
  country: string;
  category: string;
  bitcoin: HostSide;
  tor: HostSide;
  series: { date: string; bitcoin: number | null; tor: number | null }[];
}

export function loadHosts(): Host[] {
  return JSON.parse(readFileSync(path.join(process.cwd(), "public", "networks", "data", "hosts.json"), "utf-8")) as Host[];
}

export function fmtShare(n: number, lang: "en" | "de" = "en"): string {
  const v = n.toLocaleString(lang === "de" ? "de-DE" : "en-US", { maximumFractionDigits: n < 1 ? 2 : 1 });
  return lang === "de" ? `${v} %` : `${v}%`;
}
