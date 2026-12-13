import type { ReactNode } from 'react';

/**
 * Section that folds open and shut, so long pages stay short. Native <details>: works without
 * JavaScript, keyboard and screen readers know it, and the browser's find-in-page opens it.
 */
export function Collapse({
  title,
  hint,
  defaultOpen = false,
  className = '',
  children,
}: {
  title: ReactNode;
  hint?: ReactNode;
  defaultOpen?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <details className={`group collapse-x border-t border-white/15 ${className}`} open={defaultOpen}>
      <summary className="flex cursor-pointer list-none items-center gap-4 py-4 [&::-webkit-details-marker]:hidden">
        <span className="flex-1 min-w-0">
          <span className="block font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-white">{title}</span>
          {hint && <span className="mt-0.5 block text-sm text-white/60">{hint}</span>}
        </span>
        <span aria-hidden="true" className="grid h-9 w-9 flex-none place-items-center rounded-full border border-[#7cf7ff]/50 font-mono text-lg text-[#7cf7ff] transition-transform group-open:rotate-45 shadow-[0_0_14px_rgb(124_247_255/0.25)]">+</span>
      </summary>
      <div className="pb-6">{children}</div>
    </details>
  );
}
