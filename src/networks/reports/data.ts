// Build-time access to public/networks/data/reports.json (written by scripts/networks/prepare-data.mjs).
import { readFileSync } from "node:fs";
import path from "node:path";

export interface MetricStats {
  start: number;
  end: number;
  avg: number;
  min: number;
  max: number;
  prevAvg: number | null;
}

export interface SideReport {
  /** Break at the source of the Bitcoin node series: within this month (its numbers end before it) or before it (no comparison with the month before). */
  sourceBreak: "within" | "before" | null;
  metrics: { ni: MetricStats; hhi: MetricStats; nn: MetricStats; count: MetricStats };
  topHosts: { asn: string; name: string; shareEnd: number; shareStart: number }[];
  series: { ni: number[]; hhi: number[]; nn: number[] };
}

export interface MonthReport {
  month: string;
  label: string;
  labelDe: string;
  days: number;
  daysInMonth: number;
  from: string;
  to: string;
  staleDays: number;
  previous: string | null;
  bitcoin: SideReport;
  tor: SideReport;
  events: { date: string; network: "bitcoin" | "tor"; kind: string; tone: string; title: string; titleDe?: string }[];
  summary: string[];
  summaryDe: string[];
}

export function loadReports(): MonthReport[] {
  const file = path.join(process.cwd(), "public", "networks", "data", "reports.json");
  return JSON.parse(readFileSync(file, "utf-8")) as MonthReport[];
}
