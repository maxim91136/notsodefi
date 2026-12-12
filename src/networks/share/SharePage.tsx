import type { Metadata } from "next";
import { netMeta } from "../meta";
import { NetShell } from "../NetShell";
import { type Lang } from "../paths";
import { fmtDate, loadCards } from "./data";
import "../reports/reports.css";
import "../embed/embed.css";
import "./share.css";

const T = {
  en: {
    title: "Share cards: one number per network",
    description:
      "Ready-made images for Bitcoin, Tor, Lightning and Nostr: how many hosting providers hold more than half, with the date of the data. Rebuilt with every daily update.",
    h1: "Share cards",
    lead: "One number per network, always with the date of the data. The images are rebuilt with every daily update, so they show the latest day. Free to share; a link back is appreciated.",
    download: "Download the image (PNG)",
  },
  de: {
    title: "Bilder zum Teilen: eine Zahl pro Netz",
    description:
      "Fertige Bilder für Bitcoin, Tor, Lightning und Nostr: wie viele Hoster mehr als die Hälfte halten, mit dem Datum der Daten. Mit jedem Tagesstand neu gebaut.",
    h1: "Bilder zum Teilen",
    lead: "Eine Zahl pro Netz, immer mit dem Datum der Daten. Die Bilder werden mit jedem Tagesstand neu gebaut und zeigen den letzten Tag. Frei teilbar, ein Link zurück freut uns. Die Bilder sind englisch beschriftet.",
    download: "Bild herunterladen (PNG)",
  },
} as const;

export function shareMeta(lang: Lang): Metadata {
  const t = T[lang];
  return netMeta(lang, "/networks/share", t.title, t.description);
}

export default function SharePage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const cards = loadCards();
  return (
    <NetShell lang={lang} className="report">
      <div className="wrap report-head">
        <h1>{t.h1}</h1>
        <p className="report-lead">{t.lead}</p>
      </div>
      <div className="wrap embed-list">
        {cards.map((c) => (
          <section key={c.id} className="embed-item" aria-labelledby={`share-${c.id}`}>
            <h2 id={`share-${c.id}`}>{c.network}</h2>
            <figure className="share-fig">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/networks/share/card/${c.id}.png`}
                width={1200}
                height={630}
                loading="lazy"
                alt={`${c.network}: ${c.n} hosting provider${c.n === 1 ? "" : "s"} hold more than half. Data of ${fmtDate(c.date)}.`}
              />
            </figure>
            <p className="share-caption" lang="en">{c.caption}</p>
            <p>
              <a href={`/networks/share/card/${c.id}.png`} download={`notsodefi-networks-${c.id}.png`}>
                {t.download}
              </a>
            </p>
          </section>
        ))}
      </div>
    </NetShell>
  );
}
