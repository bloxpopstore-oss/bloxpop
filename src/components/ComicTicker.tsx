"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

const TICKER_ITEMS = [
  "TOP UP. POP OFF!",
  "ROBUX VIA GAMEPASS & GROUP PAYOUT",
  "TANPA PASSWORD AKUN",
  "MOBILE LEGENDS",
  "FREE FIRE",
  "PUBG MOBILE",
  "FC MOBILE",
  "LACAK STATUS ORDER",
];

function TickerGroup({ prefix }: { prefix: string }) {
  return (
    <div className="flex items-center shrink-0">
      {TICKER_ITEMS.map((item, idx) => (
        <div key={`${prefix}-${idx}`} className="flex items-center shrink-0">
          <span className="px-4 text-xs sm:text-sm font-black uppercase tracking-wider whitespace-nowrap">
            {item}
          </span>
          <span className="text-[#FF3030] text-xs font-black select-none" aria-hidden="true">
            •
          </span>
        </div>
      ))}
    </div>
  );
}

export function ComicTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      data-paused={paused ? "true" : "false"}
      className="relative w-full max-w-full overflow-hidden border-y-[3px] border-[#161616] bg-[#161616] text-[#FFCC00] py-2.5 pr-11"
      aria-label="Sorotan BLOXPOP"
    >
      <div className="animate-ticker">
        <TickerGroup prefix="a" />
        <TickerGroup prefix="b" />
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? "Putar teks berjalan" : "Jeda teks berjalan"}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#FFCC00]/40 bg-[#292932] text-[#FFCC00] hover:bg-[#FFCC00] hover:text-[#161616] transition-colors cursor-pointer"
      >
        {paused ? <Play className="h-3 w-3" aria-hidden="true" /> : <Pause className="h-3 w-3" aria-hidden="true" />}
      </button>
    </div>
  );
}
