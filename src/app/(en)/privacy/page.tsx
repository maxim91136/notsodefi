import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <Link href="/" className="text-blue-400 hover:text-blue-300 text-sm">
          &larr; Back to Home
        </Link>
      </div>

      <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>

      <div className="space-y-6 text-gray-300">
        <p>
          NotSoDeFi is a project by Dreier Labs. The privacy policy for this site and all Dreier Labs projects
          (in German and English) is maintained in one place:
        </p>
        <p>
          <a
            href="https://dreierlabs.com/datenschutz.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 underline"
          >
            dreierlabs.com/datenschutz.html
          </a>
        </p>
        <p>
          The controller is named in the{' '}
          <a
            href="https://dreierlabs.com/impressum.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 underline"
          >
            legal notice (Impressum)
          </a>
          .
        </p>
        <p>
          Browser storage: the box &ldquo;Since your last visit&rdquo; on the home page saves a small snapshot of public network
          numbers (for example node counts) in your browser&rsquo;s local storage, so it can show what changed. It stays on your
          device, is never sent to a server, and you can delete it with the &ldquo;Forget it&rdquo; button there.
        </p>
      </div>
    </div>
  );
}
