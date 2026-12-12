// Preview card for a shared provider page: its name and its share in Bitcoin and Tor.
// Drawn at build time from the same data as the page; own colours, no logos.
import { ImageResponse } from "next/og";
import { fmtShare, loadHosts } from "@/networks/hosts/data";

export const dynamic = "force-static";
export const dynamicParams = false;
const size = { width: 1200, height: 630 };

// Fester Pfad /networks/og/<slug>.png, damit englische und deutsche Hoster-Seite dasselbe Vorschaubild nutzen.
export function generateStaticParams() {
  return loadHosts().map((h) => ({ name: `${h.slug}.png` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const slug = (await params).name.replace(/\.png$/, "");
  const h = loadHosts().find((x) => x.slug === slug)!;
  const stat = (label: string, value: string, color: string) => (
    <div style={{ display: "flex", flexDirection: "column", marginRight: 90 }}>
      <div style={{ fontSize: 120, fontWeight: 700, color }}>{value}</div>
      <div style={{ fontSize: 34, color: "#8d929a" }}>{label}</div>
    </div>
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#150d19",
          color: "#f7f0dc",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#8d929a" }}>NotSoDeFi Networks · hosting provider</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700 }}>{h.name}</div>
          <div style={{ display: "flex", fontSize: 34, color: "#8d929a", marginBottom: 40 }}>
            {h.asn} · {h.country}
          </div>
          <div style={{ display: "flex" }}>
            {stat("of Bitcoin nodes", fmtShare(h.bitcoin.share), "#d9862f")}
            {stat("of Tor relays", fmtShare(h.tor.share), "#5b8ce6")}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#8d929a" }}>notsodefi.com/networks · daily open data</div>
      </div>
    ),
    size,
  );
}
