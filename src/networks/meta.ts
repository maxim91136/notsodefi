// Metadaten einer Seite im Bereich „Netze“: Titel, Beschreibung, hreflang und eigene Vorschau-Angaben.
import type { Metadata } from "next";
import { alternates } from "@/lib/i18n/meta";
import type { Lang } from "./paths";

export function netMeta(lang: Lang, path: string, title: string, description: string, image = "/opengraph-image.png"): Metadata {
  const full = `${title} – NotSoDeFi.com`;
  return {
    title: full,
    description,
    alternates: alternates(path, lang),
    openGraph: {
      type: "website",
      title: full,
      description,
      url: `https://notsodefi.com${lang === "de" ? "/de" : ""}${path}`,
      siteName: "NotSoDeFi.com",
      locale: lang === "de" ? "de_DE" : "en_US",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
  };
}
