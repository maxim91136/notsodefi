import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import { netMeta } from "../meta";
import { NetShell } from "../NetShell";
import { SITE, data, net, type Lang } from "../paths";
import CopyBox from "./CopyBox";
import "../reports/reports.css";
import "./embed.css";

const NETWORKS = [
  { id: "bitcoin", name: "Bitcoin" },
  { id: "tor", name: "Tor" },
  { id: "lightning", name: "Lightning" },
  { id: "nostr", name: "Nostr" },
];

const T = {
  en: {
    title: "Embed the numbers: badges and cards",
    description: "Free badges and cards that show how many hosting providers hold half of Bitcoin, Tor, Lightning and Nostr, updated every day.",
    h1: "Embed the numbers",
    lead: "Show on your own site or README how many hosting providers hold half of a network. The images update every day and link back here. Free to use, no tracking, no script: just an image.",
    badge: "Badge",
    card: "Card",
    copy: "Copy",
    copied: "Copied",
  },
  de: {
    title: "Zahlen einbinden: Abzeichen und Karten",
    description: "Freie Abzeichen und Karten, die zeigen, wie viele Hoster die Hälfte von Bitcoin, Tor, Lightning und Nostr halten, täglich aktualisiert.",
    h1: "Die Zahlen einbinden",
    lead: "Auf der eigenen Seite oder im README zeigen, wie viele Hoster die Hälfte eines Netzes halten. Die Bilder werden täglich neu gebaut und verlinken hierher. Frei nutzbar, kein Tracking, kein Skript: nur ein Bild. Die Bilder sind englisch beschriftet.",
    badge: "Abzeichen",
    card: "Karte",
    copy: "Kopieren",
    copied: "Kopiert",
  },
} as const;

export function embedMeta(lang: Lang): Metadata {
  const t = T[lang];
  return netMeta(lang, "/networks/embed", t.title, t.description);
}

export default function EmbedPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const de = lang === "de";
  const home = `${SITE}/networks`;
  const available = NETWORKS.filter((n) => existsSync(path.join(process.cwd(), "public", "networks", "badge", `${n.id}.svg`)));
  return (
    <NetShell lang={lang} current="/embed" className="report">
      <div className="wrap report-head">
        <h1>{t.h1}</h1>
        <p className="report-lead">{t.lead}</p>
      </div>
      <div className="wrap embed-list">
        {available.map((n) => {
          const badge = `${SITE}/networks/badge/${n.id}.svg`;
          const card = `${SITE}/networks/badge/${n.id}-card.svg`;
          return (
            <section key={n.id} className="embed-item" aria-labelledby={`embed-${n.id}`}>
              <h2 id={`embed-${n.id}`}>{n.name}</h2>
              <div className="embed-previews">
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/networks/badge/${n.id}.svg`} alt={de ? `${n.name}-Hosting-Abzeichen` : `${n.name} hosting badge`} />
                  <figcaption>{t.badge}</figcaption>
                </figure>
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/networks/badge/${n.id}-card.svg`} alt={de ? `${n.name}-Hosting-Karte` : `${n.name} hosting card`} width={340} height={120} />
                  <figcaption>{t.card}</figcaption>
                </figure>
              </div>
              <div className="embed-codes">
                <CopyBox label={de ? "Markdown (Abzeichen)" : "Markdown (badge)"} code={`[![${n.name} hosting](${badge})](${home})`} copy={t.copy} copied={t.copied} />
                <CopyBox
                  label={de ? "HTML (Karte)" : "HTML (card)"}
                  code={`<a href="${home}"><img src="${card}" width="340" height="120" alt="${n.name}: hosting providers that hold half, from NotSoDeFi.com"></a>`}
                  copy={t.copy}
                  copied={t.copied}
                />
              </div>
            </section>
          );
        })}
      </div>
      <div className="wrap">
        {de ? (
          <p className="report-note">
            Die Werte sind der Hosting-Nakamoto-Koeffizient des letzten Tagesstands (bei Lightning nach Kanal-Kapazität).
            Bilder werden bis zu einer Stunde zwischengespeichert. Lieber die Rohzahlen? Dafür gibt es{" "}
            <a href={data("network.json")}>network.json</a>. Code und Methodik sind offen auf{" "}
            <a href="https://github.com/maxim91136/notsodefi">GitHub</a>.
          </p>
        ) : (
          <p className="report-note">
            The values are the hosting Nakamoto coefficient of the latest daily snapshot (for Lightning: by channel capacity).
            Images are cached for up to an hour. Need the raw numbers instead? Use{" "}
            <a href={data("network.json")}>network.json</a>. Code and methodology are open on{" "}
            <a href="https://github.com/maxim91136/notsodefi">GitHub</a>.
          </p>
        )}
        <p className="report-note">
          <a href={net(lang, "/share")}>{de ? "Fertige Bilder zum Teilen" : "Ready-made share cards"}</a>
        </p>
      </div>
    </NetShell>
  );
}
