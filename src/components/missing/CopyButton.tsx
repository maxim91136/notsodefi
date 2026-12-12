'use client';

import { useState } from 'react';

/** Copies a text to the clipboard. Nothing is sent anywhere; without JavaScript the text stays selectable. */
export function CopyButton({ text, label, done }: { text: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="rounded-md border border-white/25 px-3 py-1.5 text-sm font-medium text-white hover:border-white/60 transition-colors"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          setCopied(false);
        }
      }}
    >
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  );
}
