"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { NetworkData } from "./networkData";
import ScoreTable from "./ScoreTable";
import Trends from "./Trends";
import WhatIf from "./WhatIf";
import Events from "./Events";
import Countries from "./Countries";
import Lightning from "./Lightning";
import Nostr from "./Nostr";
import type { HeroData } from "./heroData";
import { LangContext, fmtLongDate, type Lang } from "./lang";
import { NetNav, NetFooter } from "./NetShell";
import { data as dataUrl } from "./paths";
import "./globals.css";
import "./home.css";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

const COPY = {
  en: {
        headline: "How centralized are the networks we call decentralized?",
    text: "Bitcoin, Tor, Lightning and Nostr are built to have no single point of failure. Every day this page checks which hosting providers (ASNs, the networks of companies like Hetzner or Amazon) run their computers, and how few of those companies would control half of each network.",
    ask: "How many hosting providers would have to fail before half of a network is gone? Measured daily.",
    why: "For anyone who relies on cloud and hosting providers: concentration risk in numbers instead of opinion.",
    guide: "Read the two-minute guide",
    guideHref: "/networks/guide",
    snapshot: "Latest daily snapshot",
    btcFact: "hosting providers run more than half of the Bitcoin nodes with a visible host",
    torFact: "hosting providers run more than half of all Tor relays",
    noscript:
      "The 3D map and the daily scores load with JavaScript, which is off or blocked here. The open data is still available as",
    levels: (a: number, b: number, c: number, d: number) =>
      `Why the numbers differ: they count two different things. Hosting (the two big numbers above) is where the computers run; the protocol level is who controls the network. Bitcoin: ${a} mining pools hold more than half of the mining, but for more than half of the nodes with a visible host it takes ${b} hosting providers. Tor: it takes ${c} relay families to hold more than half, but only ${d} hosting providers.`,
    legend:
      "Each dot is a hosting provider, sized by its nodes or relays (Lightning: by channel capacity). Lines join the 20 providers that matter most across several networks. Use the network buttons to show or hide one.",
  },
  de: {
        headline: "Wie zentral sind die Netze, die wir dezentral nennen?",
    text: "Bitcoin, Tor, Lightning und Nostr sollen keinen einzelnen Ausfallpunkt haben. Diese Seite prüft täglich, bei welchen Hosting-Anbietern (ASNs, also den Netzen von Firmen wie Hetzner oder Amazon) ihre Rechner laufen und wie wenige dieser Firmen die Hälfte eines Netzes kontrollieren würden.",
    ask: "Wie viele Hosting-Anbieter müssten ausfallen, bis die Hälfte eines Netzes weg ist? Täglich nachgemessen.",
    why: "Für alle, die auf Cloud- und Hosting-Anbieter bauen: Konzentrationsrisiko in Zahlen statt Meinung.",
    guide: "Zur Zwei-Minuten-Einführung",
    guideHref: "/de/networks/guide",
    snapshot: "Letzter Tagesstand",
    btcFact: "Hoster betreiben mehr als die Hälfte der Bitcoin-Knoten, deren Hoster sich erkennen lässt",
    torFact: "Hoster betreiben mehr als die Hälfte aller Tor-Relays",
    noscript:
      "Karte und Tageswerte laden per JavaScript, das hier aus oder blockiert ist. Die offenen Daten gibt es als",
    levels: (a: number, b: number, c: number, d: number) =>
      `Warum die Zahlen auseinanderliegen: Sie zählen zwei verschiedene Dinge. Hosting (die zwei großen Zahlen oben) ist, wo die Rechner laufen; die Protokoll-Ebene ist, wer das Netz kontrolliert. Bitcoin: ${a} Mining-Pools halten mehr als die Hälfte des Minings, für mehr als die Hälfte der Knoten mit erkennbarem Hoster braucht es aber ${b} Hoster. Tor: Für mehr als die Hälfte braucht es ${c} Relay-Familien, aber nur ${d} Hoster.`,
    legend:
      "Jeder Punkt ist ein Hoster, so groß wie seine Knoten oder Relays (Lightning: nach Kanal-Kapazität). Linien verbinden die 20 wichtigsten Hoster, die mehrere Netze tragen. Mit den Netz-Knöpfen blendet man eines ein oder aus.",
  },
} as const;

export default function Home({ initialLang = "de", hero = null }: { initialLang?: Lang; hero?: HeroData | null }) {
  const [data, setData] = useState<NetworkData | null>(null);
  // The address decides the language: /networks is English, /de/networks German. Nothing is stored.
  const lang: Lang = initialLang;
  const t = COPY[lang];
  // Built-in numbers from the build step; the fetched file takes over once it arrives.
  const snap = data?.snapshot_date ?? hero?.snapshot_date;
  const btc = data?.bitcoin.nakamoto_infra ?? hero?.btcInfra;
  const tor = data?.tor.nakamoto_infra ?? hero?.torInfra;
  const btcNet = data?.bitcoin.nakamoto_network ?? hero?.btcNetwork;
  const torNet = data?.tor.nakamoto_network ?? hero?.torNetwork;

  useEffect(() => {
    fetch(dataUrl("network.json"))
      .then((r) => r.json())
      .then(setData)
      .catch(() => setData(null));
  }, []);

  return (
    <LangContext.Provider value={lang}>
      <div className="nsp">
      <NetNav lang={lang} current="" />

      <div lang={lang}>
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy" lang={lang}>
              <p className="hero-status">
                <span className="live-dot" aria-hidden="true" />
                {t.snapshot}
                {snap ? `: ${fmtLongDate(snap, lang)}` : ""}
              </p>
              <h1>{t.headline}</h1>
              <p className="hero-ask">{t.ask}</p>
              <p className="hero-text">{t.text}</p>
              <p className="hero-why">{t.why}</p>
              <p className="hero-links">
                <a href={t.guideHref}>{t.guide}</a>
              </p>

              <dl className="hero-facts">
                <div>
                  <dt className="num" style={{ color: "var(--btc)" }}>
                    {btc ?? "–"}
                  </dt>
                  <dd>{t.btcFact}</dd>
                </div>
                <div>
                  <dt className="num" style={{ color: "var(--tor)" }}>
                    {tor ?? "–"}
                  </dt>
                  <dd>{t.torFact}</dd>
                </div>
              </dl>
              {btc != null && tor != null && btcNet != null && torNet != null && (
                <p className="hero-levels">{t.levels(btcNet, btc, torNet, tor)}</p>
              )}

              <noscript>
                <p className="noscript-note">
                  {t.noscript} <a href={dataUrl("network.json")}>network.json</a>.
                </p>
              </noscript>
            </div>

            <div className="hero-visual">
              <div className="scene-frame">
                <Scene data={data} />
              </div>
              <p className="scene-legend" lang={lang}>
                <span className="legend-line" aria-hidden="true" />
                {t.legend}
              </p>
            </div>
          </div>
        </section>

        {data && <ScoreTable data={data} />}
        {data && <Countries data={data} />}
        {data?.lightning && <Lightning l={data.lightning} />}
        {data?.nostr && <Nostr n={data.nostr} />}
        {data?.events && <Events events={data.events} today={data.snapshot_date} news={data.news} />}
        {data && <WhatIf data={data} />}
        {data?.history && <Trends history={data.history} />}
      </div>
      <NetFooter lang={lang} />
      </div>
    </LangContext.Provider>
  );
}
