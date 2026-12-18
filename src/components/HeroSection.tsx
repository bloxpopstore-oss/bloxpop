"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, Grid, ShieldCheck } from "lucide-react";
import { ComicSparks, CurrencyIcon } from "@/components/ui/ComicAccents";

export function HeroSection({ bannerUrl = "" }: { bannerUrl?: string }) {
  const router = useRouter();
  const [orderQuery, setOrderQuery] = useState("");

  const handleQuickTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const q = orderQuery.trim().toUpperCase();
    router.push(q ? `/cek-order?code=${encodeURIComponent(q)}` : "/cek-order");
  };

  return (
    <section className="relative w-full max-w-full overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-5 sm:pt-7 pb-6 sm:pb-8">
        {/* Optional Admin Promo Banner */}
        {bannerUrl ? (
          <Link
            href="#robux"
            prefetch={false}
            className="mb-5 block overflow-hidden rounded-3xl bp-brutal-card"
          >
            <img
              src={bannerUrl}
              alt="Banner promo BLOXPOP"
              className="max-h-64 w-full object-cover"
            />
          </Link>
        ) : null}

        {/* 12-Column Asymmetric Comic Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* === LEFT MAIN COMIC STAGE (lg:col-span-8) === */}
          <div className="lg:col-span-8 relative overflow-hidden rounded-3xl border-[3px] border-[#161616] shadow-[7px_7px_0_#161616] bp-halftone-blue flex flex-col justify-between p-5 sm:p-7">
            {/* Diagonal Red Comic Split on Top-Left */}
            <div
              className="absolute inset-y-0 left-0 w-[62%] bp-halftone-red pointer-events-none"
              style={{ clipPath: "polygon(0 0, 100% 0, 68% 100%, 0 100%)" }}
              aria-hidden="true"
            />

            {/* Bottom Yellow Corner Burst */}
            <div
              className="hidden sm:block absolute -right-12 -bottom-12 h-56 w-56 rounded-full bp-halftone-yellow border-[3px] border-[#161616] pointer-events-none opacity-95"
              aria-hidden="true"
            />

            {/* White Comic Starburst Behind Mascot on Right */}
            <div
              className="hidden sm:flex items-center justify-end absolute inset-y-0 right-2 w-[54%] pointer-events-none"
              aria-hidden="true"
            >
              <svg viewBox="0 0 360 360" className="h-[105%] w-auto opacity-95">
                <polygon
                  points="180,10 212,86 290,34 260,116 346,118 278,176 348,236 262,240 286,322 206,278 180,350 150,276 74,320 102,238 14,230 88,174 22,114 106,118 82,36 156,88"
                  fill="#FFF8EF"
                  stroke="#161616"
                  strokeWidth="6"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-center gap-6 my-auto">
              {/* Text Side */}
              <div className="md:col-span-7">
                <div className="inline-flex items-center gap-2 mb-3">
                  <span className="-rotate-2 rounded-xl border-[2.5px] border-[#161616] bg-[#FFCC00] px-3.5 py-1 text-[11px] sm:text-xs font-black tracking-wider uppercase text-[#161616] shadow-[3px_3px_0_#161616]">
                    TOP UP. POP OFF!
                  </span>
                  <ComicSparks className="h-6 w-6" />
                </div>

                <h1 className="text-3xl min-[380px]:text-4xl sm:text-5xl text-white bp-comic-title uppercase tracking-tight">
                  TOP UP ROBUX{" "}
                  <span className="block text-[#FFCC00]">LANGSUNG POP OFF!</span>
                </h1>

                <div className="mt-4 -rotate-1 inline-block rounded-2xl border-[2.5px] border-[#161616] bg-white px-4 py-2.5 shadow-[4px_4px_0_#161616]">
                  <p className="text-xs sm:text-sm font-bold text-[#161616] leading-snug">
                    Pilih paket Robux &amp; game favoritmu tanpa password akun. Alur jelas, status langsung terpantau.
                  </p>
                </div>

                <div className="mt-6 flex flex-col min-[420px]:flex-row items-stretch min-[420px]:items-center gap-3">
                  <Link
                    href="#robux"
                    prefetch={false}
                    className="bp-brutal-btn-hero inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm sm:text-base font-black cursor-pointer"
                  >
                    <span>Pilih Paket Robux</span>
                    <ArrowRight className="h-4.5 w-4.5 shrink-0" strokeWidth={2.5} />
                  </Link>
                  <Link
                    href="#katalog"
                    prefetch={false}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border-[2.5px] border-[#161616] bg-white px-4 py-3 text-xs sm:text-sm font-black text-[#161616] shadow-[3px_3px_0_#161616] hover:bg-[#FFF0B3] transition-colors"
                  >
                    <Grid className="h-4 w-4 text-[#164BCB]" strokeWidth={2.5} />
                    <span>Game Lainnya</span>
                  </Link>
                </div>
              </div>

              {/* Mascot Burst Side */}
              <div className="md:col-span-5 flex justify-center md:justify-end">
                <div className="relative w-52 sm:w-60 md:w-full max-w-[260px]">
                  <div className="absolute -top-3 -left-3 z-20 rounded-2xl border-2 border-[#161616] bg-white p-1.5 shadow-[3px_3px_0_#161616] -rotate-6">
                    <CurrencyIcon gameId="roblox" size="md" />
                  </div>
                  <div className="relative aspect-square rounded-3xl border-[3px] border-[#161616] bg-[#FCEBD5] shadow-[5px_5px_0_#161616] overflow-hidden">
                    <Image
                      src="/brand/bloxpop-mascot.png"
                      alt="Maskot BLOXPOP"
                      fill
                      sizes="(max-width: 768px) 240px, 260px"
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* === RIGHT SINGLE UTILITY CARD: LACAK ORDER CEPAT (lg:col-span-4) === */}
          <div className="lg:col-span-4 rounded-3xl border-[3px] border-[#161616] bg-[#FFCC00] shadow-[6px_6px_0_#161616] p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#161616] bg-[#FF3030] px-3 py-1 text-[11px] font-black uppercase tracking-wider text-white shadow-[2px_2px_0_#161616]">
                <Search className="h-3 w-3" strokeWidth={3} />
                <span>LACAK ORDER CEPAT</span>
              </div>
              <h2 className="mt-3 text-xl sm:text-2xl font-black text-[#161616] leading-tight">
                Cek Status Pesananmu
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm font-bold text-[#161616]/85 leading-relaxed">
                Sudah konfirmasi ke Admin WA? Masukkan Order ID dari admin untuk melihat status verifikasi dan pengiriman.
              </p>
            </div>

            <form onSubmit={handleQuickTrack} className="space-y-3">
              <input
                type="text"
                value={orderQuery}
                onChange={(e) => setOrderQuery(e.target.value.toUpperCase())}
                placeholder="Masukkan Order ID dari Admin WA"
                aria-label="Order ID dari Admin WA"
                className="w-full rounded-xl border-[2.5px] border-[#161616] bg-white px-3.5 py-2.5 text-xs sm:text-sm font-black uppercase text-[#161616] placeholder:text-[#4A4A57]/70 placeholder:normal-case placeholder:font-bold focus:outline-none focus:ring-2 focus:ring-[#164BCB]"
              />
              <button
                type="submit"
                className="bp-brutal-btn-red w-full rounded-xl px-4 py-2.5 text-sm font-black cursor-pointer flex items-center justify-center gap-2"
              >
                <Search className="h-4 w-4" strokeWidth={2.5} />
                <span>Cek Status Sekarang →</span>
              </button>
            </form>

            <div className="rounded-2xl border-2 border-[#161616] bg-white/90 px-3.5 py-2.5 flex items-center gap-2 text-[11px] sm:text-xs font-bold text-[#161616]">
              <ShieldCheck className="h-4 w-4 text-[#164BCB] shrink-0" strokeWidth={2.5} />
              <span>Tanpa password akun • Lacak dengan Order ID resmi</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
