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
          <span className="text-[#FF3030] text-sm font-black select-none" aria-hidden="true">
            ★
          </span>
        </div>
      ))}
    </div>
  );
}

export function ComicTicker() {
  return (
    <div
      className="w-full max-w-full overflow-hidden border-y-[3px] border-[#161616] bg-[#161616] text-[#FFCC00] py-2.5"
      aria-label="Sorotan BLOXPOP"
    >
      <div className="animate-ticker">
        <TickerGroup prefix="a" />
        <TickerGroup prefix="b" />
      </div>
    </div>
  );
}
