// Läuft nach "next build" (siehe package.json). Next.js schreibt beim statischen Export Inline-Skripte in jede Seite.
// Statt 'unsafe-inline' zu erlauben, erzeugt dieses Skript pro Seite eine Content-Security-Policy mit den SHA-256-Prüfsummen genau dieser Skripte
// und hängt sie als Regeln an out/_headers (Cloudflare Pages). Ohne Lauf dieses Skripts gibt es keine CSP (die Seite bleibt funktionsfähig, nur ungehärtet).
// Nur Standardbibliothek von Node.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync, appendFileSync, existsSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = new URL("../out", import.meta.url).pathname;
const MAX_ZEILE = 2000; // Cloudflare Pages: höchstens 2000 Zeichen je Kopfzeile, höchstens 100 Regeln

function htmlDateien(ordner) {
  return readdirSync(ordner).flatMap((n) => {
    const p = join(ordner, n);
    if (statSync(p).isDirectory()) return n === "_next" ? [] : htmlDateien(p);
    return n.endsWith(".html") ? [p] : [];
  });
}

export function inlineSkripte(html) {
  const treffer = [];
  const re = /<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g;
  let m;
  while ((m = re.exec(html))) {
    if (/type="application\/ld\+json"/.test(m[1])) continue; // Daten, kein ausführbares Skript
    treffer.push(m[2]);
  }
  return treffer;
}

export function richtlinie(skripte) {
  const hashes = [...new Set(skripte.map((s) => "'sha256-" + createHash("sha256").update(s, "utf8").digest("base64") + "'"))];
  return [
    "default-src 'none'",
    ["script-src 'self'", ...hashes].join(" "),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "manifest-src 'self'",
    "base-uri 'self'",
    "form-action 'none'",
    "frame-ancestors 'none'",
    "object-src 'none'",
  ].join("; ");
}

// Viele gleichartige Seiten (Bereich „Netze“: je ein Hoster, je ein Monatsbericht, auf Englisch und Deutsch) würden die
// Regelgrenze von Cloudflare sprengen. Sie bekommen dieselbe Richtlinie als <meta http-equiv> direkt hinter <meta charset>
// (vor jedem Skript) und eine gemeinsame Kopfzeilen-Regel je Ordner für das, was nur als Kopfzeile wirkt.
export const META_SEITEN = /^\/(de\/)?networks\/(hosts|reports)\/[^/]+$/;
export const META_ORDNER = ["/networks/hosts/*", "/networks/reports/*", "/de/networks/hosts/*", "/de/networks/reports/*"];
export const NUR_KOPF = "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'none'";

/** Richtlinie als Meta-Tag in die Seite schreiben (frame-ancestors wirkt dort nicht und bleibt in der Kopfzeile). */
export function mitMeta(html, csp) {
  const ohneRahmen = csp.split("; ").filter((d) => !d.startsWith("frame-ancestors")).join("; ");
  const tag = `<meta http-equiv="Content-Security-Policy" content="${ohneRahmen}"/>`;
  const m = html.match(/<meta charSet="utf-8"\/?>/i);
  if (!m) throw new Error("<meta charset> fehlt, Meta-CSP kann nicht vor die Skripte");
  const i = m.index + m[0].length;
  if (/<script/i.test(html.slice(0, i))) throw new Error("Skript vor <meta charset>");
  return html.slice(0, i) + tag + html.slice(i);
}

export function route(rel) {
  const r = "/" + rel.replace(/\\/g, "/").replace(/\.html$/, "");
  return r === "/index" ? "/" : r;
}

/** out: Ordner des statischen Exports (Standard out/; Tests nehmen einen temporären). */
export function main(out = OUT) {
  const datei = join(out, "_headers");
  if (!existsSync(datei)) throw new Error("out/_headers fehlt (public/_headers wurde nicht kopiert)");
  let regeln = 0, meta = 0, ausgabe = "\n# Erzeugt von scripts/csp.mjs, nicht von Hand ändern\n";
  for (const f of htmlDateien(out).sort()) {
    const rel = relative(out, f);
    // Schutz: absolute Meta-URLs (og:image usw.) dürfen nie auf eine lokale Adresse zeigen.
    if (/https?:\/\/localhost[:/]/.test(readFileSync(f, "utf8"))) throw new Error(rel + " enthält eine localhost-Adresse (metadataBase prüfen)");
    if (rel === "404.html" || rel === "_not-found.html") continue;
    const html = readFileSync(f, "utf8");
    const csp = richtlinie(inlineSkripte(html));
    if (META_SEITEN.test(route(rel))) {
      writeFileSync(f, mitMeta(html, csp));
      meta++;
      continue;
    }
    const zeile = "  Content-Security-Policy: " + csp;
    if (zeile.length > MAX_ZEILE) throw new Error("CSP für " + rel + " ist " + zeile.length + " Zeichen lang (Grenze " + MAX_ZEILE + ")");
    ausgabe += route(rel) + "\n" + zeile + "\n";
    regeln++;
  }
  for (const o of META_ORDNER) {
    ausgabe += o + "\n  Content-Security-Policy: " + NUR_KOPF + "\n";
    regeln++;
  }
  if (regeln > 90) throw new Error("zu viele Regeln für Cloudflare Pages: " + regeln);
  appendFileSync(datei, ausgabe);
  console.log("CSP: " + regeln + " Seitenregeln in out/_headers, " + meta + " Seiten mit Meta-CSP");
}

if (process.argv[1] && process.argv[1].endsWith("csp.mjs")) main();
