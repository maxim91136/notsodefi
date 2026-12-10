import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import './globals.css';

// Eigene 404-Seite im Stil der Seite (Standardseite ist weiß). Zweisprachig, weil hier keine Sprache bekannt ist.
export const metadata = { title: '404 – NotSoDeFi.com', metadataBase: new URL('https://notsodefi.com') };

export default function GlobalNotFound() {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen">
        <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">404</h1>
          <p className="text-white/80 mb-2">This page could not be found.</p>
          <p lang="de" className="text-white/80 mb-6">Diese Seite gibt es nicht.</p>
          <p>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" className="text-blue-400 hover:text-blue-300 underline">Back to the overview</a>
            {' · '}
            <a href="/de" lang="de" className="text-blue-400 hover:text-blue-300 underline">Zur Übersicht</a>
          </p>
        </main>
      </body>
    </html>
  );
}
