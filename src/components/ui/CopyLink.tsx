'use client';

import { useState } from 'react';

/** Own link of one section: a plain anchor that also copies the full address. */
export function CopyLink({ url, id, label, done }: { url: string; id: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <a
      href={`#${id}`}
      className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs text-[#e8b85a] hover:text-[#ffe2a0]"
      onClick={() => {
        navigator.clipboard?.writeText(`${url}#${id}`).then(
          () => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          },
          () => {},
        );
      }}
    >
      <span aria-hidden="true">#</span>
      <span aria-live="polite">{copied ? done : label}</span>
    </a>
  );
}
