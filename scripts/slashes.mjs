// Läuft nach "next build": schreibt out/_redirects. Für jede Seite X.html, neben der ein Ordner X/ liegt (z. B. /de, /projects),
// wird /X/ auf /X umgeleitet. Ohne diese Regel hat /X/ keine index.html und liefert einen Fehler.
import { readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = new URL("../out", import.meta.url).pathname;

function regeln(ordner, pfad) {
  const namen = readdirSync(ordner);
  return namen.flatMap((n) => {
    const p = join(ordner, n);
    if (!statSync(p).isDirectory() || n === "_next") return [];
    const url = `${pfad}/${n}`;
    const eigene = namen.includes(`${n}.html`) && !namen.includes(n + "/index.html") ? [`${url}/ ${url} 301`] : [];
    return [...eigene, ...regeln(p, url)];
  });
}

const zeilen = regeln(OUT, "");
writeFileSync(join(OUT, "_redirects"), zeilen.join("\n") + "\n");
console.log(`Weiterleitungen: ${zeilen.length} Regeln in out/_redirects`);
