import Link from "next/link";
import { Gamepad2, Search, HelpCircle, Grid } from "lucide-react";
import { BloxpopLogo } from "@/components/ui/BloxpopLogo";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full max-w-full overflow-hidden bg-[#FFF8EF] text-[#161616] border-b-[3px] border-[#161616]">
      <div className="mx-auto flex max-w-6xl items-center justify-between h-16 sm:h-18 px-3 sm:px-6 gap-2">
        <div className="flex items-center gap-3.5 shrink-0">
          <Link href="/" prefetch={false} className="flex shrink-0 items-center group transition-transform hover:scale-[1.02]">
            <BloxpopLogo variant="wordmark" size="md" />
          </Link>
          <span className="hidden md:block h-6 w-[2px] bg-[#161616]/25" aria-hidden="true" />
          <Link
            href="/topup/roblox"
            prefetch={false}
            className="hidden md:inline-flex items-center gap-1.5 rounded-xl border-[2.5px] border-[#161616] bg-[#FFCC00] px-3.5 py-1.5 text-xs font-black text-[#161616] shadow-[3px_3px_0_#161616] hover:bg-[#F0BE00] active:translate-y-0.5 transition-all"
          >
            <Gamepad2 className="h-4 w-4 shrink-0" strokeWidth={2.5} />
            <span>Top Up Roblox</span>
          </Link>
        </div>

        <nav className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href="/cek-order"
            prefetch={false}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs sm:text-sm font-bold text-[#161616] hover:text-[#164BCB] transition-colors"
          >
            <Search className="h-4 w-4 shrink-0 text-[#161616]" strokeWidth={2.5} />
            <span>Cek Transaksi</span>
          </Link>
          <Link
            href="/#faq"
            prefetch={false}
            className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs sm:text-sm font-bold text-[#161616] hover:text-[#164BCB] transition-colors"
          >
            <HelpCircle className="h-4 w-4 shrink-0 text-[#161616]" strokeWidth={2.5} />
            <span>Bantuan (FAQ)</span>
          </Link>

          {/* Mobile Lacak button */}
          <Link
            href="/cek-order"
            prefetch={false}
            className="sm:hidden inline-flex items-center justify-center gap-1 h-9 px-2.5 rounded-xl text-[11px] font-black border-2 border-[#161616] bg-white text-[#161616] shadow-[2px_2px_0_#161616]"
          >
            <Search className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
            <span>Lacak</span>
          </Link>

          {/* Primary Red Comic CTA */}
          <Link
            href="/#katalog"
            prefetch={false}
            className="inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-3 sm:px-4 rounded-xl text-[11px] sm:text-xs font-black bg-[#FF3030] text-white border-[2.5px] border-[#161616] shadow-[3px_3px_0_#161616] hover:bg-[#E02424] active:translate-y-0.5 transition-all"
          >
            <Grid className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
            <span className="hidden sm:inline">Katalog Game</span>
            <span className="sm:hidden">Top Up</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
