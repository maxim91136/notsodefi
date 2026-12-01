import Link from 'next/link';

// Eigene 404-Seite im Stil der Seite: Die Standardseite von Next.js ist weiß und macht den hellen Fußtext unlesbar.
export default function NotFound() {
  return (
    <main className="min-h-[60vh] bg-black text-white flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-5xl font-bold mb-4">404</h1>
      <p className="text-white/80 mb-6">This page could not be found.</p>
      <Link href="/" className="text-blue-400 hover:text-blue-300 underline">
        Back to the overview
      </Link>
    </main>
  );
}
