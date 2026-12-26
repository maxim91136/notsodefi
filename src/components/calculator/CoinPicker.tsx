'use client';

import { useEffect, useRef, useState } from 'react';
import { exactCoin, matchCoins } from '@/lib/data/coin-names';
import { NAME_MAX } from '@/lib/calculator';

/** Combobox: pick a coin from the list or type any other name (WAI-ARIA combobox pattern). */
export function CoinPicker({ value, onChange, de }: { value: string; onChange: (v: string) => void; de: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  // Only typed text filters the list. Opened by the arrow, or after a pick, it shows every coin.
  const [typing, setTyping] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  const hits = matchCoins(typing ? value : '');
  const shown = open && hits.length > 0;

  useEffect(() => {
    if (active >= 0) list.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const close = () => { setOpen(false); setActive(-1); };
  const pick = (name: string) => { onChange(name); setTyping(false); close(); };
  /** A fully typed name or symbol becomes the listed spelling; any other name stays as typed. */
  const settle = () => {
    const exact = exactCoin(value);
    if (typing && exact) pick(exact[0]);
    else close();
  };

  return (
    <div className="relative mt-3 w-full max-w-md">
      <input
        id="calc-name"
        type="text"
        role="combobox"
        aria-expanded={shown}
        aria-controls="calc-name-list"
        aria-autocomplete="list"
        aria-activedescendant={shown && active >= 0 ? `calc-name-${active}` : undefined}
        aria-describedby="calc-name-note"
        value={value}
        maxLength={NAME_MAX}
        autoComplete="off"
        placeholder={de ? 'Wählen oder eintippen' : 'Choose or type a name'}
        onChange={(e) => { onChange(e.target.value); setTyping(true); setOpen(true); setActive(-1); }}
        onClick={() => setOpen(true)}
        onBlur={settle}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            const step = e.key === 'ArrowDown' ? 1 : -1;
            setOpen(true);
            setActive(shown && hits.length ? (active < 0 && step < 0 ? hits.length - 1 : (active + step + hits.length) % hits.length) : 0);
          } else if (e.key === 'Enter') {
            if (shown && active >= 0) pick(hits[active][0]);
            else settle();
          } else if (e.key === 'Escape') close();
        }}
        className="min-h-12 w-full rounded-sm border border-[#e8b85a]/70 bg-[#1b140d] pl-4 pr-14 text-lg text-white"
      />
      <button
        type="button"
        tabIndex={-1}
        aria-label={de ? 'Liste zeigen' : 'Show the list'}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => { if (open) close(); else { setTyping(false); setOpen(true); } }}
        className="arrow-down absolute inset-y-0 right-0 w-12"
      />
      <ul
        id="calc-name-list"
        ref={list}
        role="listbox"
        aria-label={de ? 'Coins' : 'Coins'}
        hidden={!shown}
        onMouseDown={(e) => e.preventDefault()}
        className="absolute z-50 mt-1 max-h-72 w-full overflow-y-auto rounded-sm border border-[#e8b85a]/70 bg-[#1b140d] shadow-2xl"
      >
        {hits.map(([name, symbol], i) => (
          <li
            key={symbol}
            id={`calc-name-${i}`}
            role="option"
            aria-selected={i === active}
            onClick={() => pick(name)}
            className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 px-4 text-white ${i === active ? 'bg-[#e8b85a]/25' : 'hover:bg-white/10'}`}
          >
            <span>{name}</span>
            <span className="font-mono text-xs text-white/60">{symbol}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
