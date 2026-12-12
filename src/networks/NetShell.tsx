// Hülle jeder Seite im Bereich „Netze“: eingehegte Gestaltung (.nsp), Bereichsleiste, Fußzeile mit Daten und Feed.
// Kopf und Fuß von NotSoDeFi liefert das Wurzel-Layout.
import { FEED, data, net, type Lang } from "./paths";
import "./globals.css";
import "./net.css";

const NAV: Record<Lang, { title: string; items: [string, string][]; aria: string }> = {
  en: {
    title: "Networks",
    aria: "Networks section",
    items: [
      ["", "Live data"],
      ["/guide", "Guide"],
      ["/reports", "Reports"],
      ["/hosts", "Providers"],
      ["/embed", "Embed"],
    ],
  },
  de: {
    title: "Netze",
    aria: "Bereich Netze",
    items: [
      ["", "Tageswerte"],
      ["/guide", "Einführung"],
      ["/reports", "Berichte"],
      ["/hosts", "Hoster"],
      ["/embed", "Einbinden"],
    ],
  },
};

export function NetNav({ lang, current }: { lang: Lang; current?: string }) {
  const t = NAV[lang];
  return (
    <div className="netbar">
      <div className="wrap netbar-inner">
        <a href={net(lang)} className="netbar-title">
          {t.title}
        </a>
        <nav aria-label={t.aria} className="netbar-nav">
          {t.items.map(([p, label]) => (
            <a key={p} href={net(lang, p)} aria-current={current === p ? "page" : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}

export function NetFooter({ lang }: { lang: Lang }) {
  const de = lang === "de";
  return (
    <div className="netfoot">
      <div className="wrap netfoot-inner">
        <span>
          {de
            ? "Tägliche, offene Daten dazu, wie stark Bitcoin, Tor, Lightning und Nostr bei wenigen Hostern gebündelt sind."
            : "Daily, open data on how concentrated Bitcoin, Tor, Lightning and Nostr are at a few hosting providers."}
        </span>
        <a href={net(lang, "/reports")}>{de ? "Monatsberichte" : "Monthly reports"}</a>
        <a href={net(lang, "/hosts")}>{de ? "Hoster" : "Hosting providers"}</a>
        <a href={net(lang, "/embed")}>{de ? "Einbinden" : "Embed"}</a>
        <a href={net(lang, "/share")}>{de ? "Bilder teilen" : "Share cards"}</a>
        <a href={data("network.json")}>{de ? "Offene Daten (JSON)" : "Open data (JSON)"}</a>
        <a href={FEED} type="application/atom+xml">
          Feed
        </a>
      </div>
    </div>
  );
}

/** Ganze Seite: Leiste, Inhalt, Fuß. `current` markiert den aktiven Menüpunkt. */
export function NetShell({ lang, current, className, children }: { lang: Lang; current?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className="nsp" lang={lang}>
      <NetNav lang={lang} current={current} />
      <div className={className}>{children}</div>
      <NetFooter lang={lang} />
    </div>
  );
}
