import Image from "next/image";
import type { GameConfig } from "@/lib/games";
import { ComicSparks, CurrencyIcon } from "@/components/ui/ComicAccents";

export function GameComicBanner({ gameConfig }: { gameConfig: GameConfig }) {
  return (
    <section
      className="relative w-full max-w-full overflow-hidden border-b-[3px] border-[#161616]"
      aria-label={`Banner Top Up ${gameConfig.name}`}
    >
      {/* === DESKTOP BANNER (>= md): Diagonal Red/Yellow Halftone + Starburst + Mascot + Title + Currency === */}
      <div className="hidden md:block relative overflow-hidden bg-[#FFF8EF] py-6 lg:py-7">
        {/* Diagonal Red Left & Yellow Right Halftone Halves */}
        <div
          className="absolute inset-y-0 left-0 w-[56%] bp-halftone-red pointer-events-none"
          style={{ clipPath: "polygon(0 0, 100% 0, 82% 100%, 0 100%)" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-y-0 right-0 w-[56%] bp-halftone-yellow pointer-events-none"
          style={{ clipPath: "polygon(18% 0, 100% 0, 100% 100%, 0 100%)" }}
          aria-hidden="true"
        />
        {/* Central White Comic Starburst */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 700 220" className="h-[115%] w-auto max-w-none opacity-95">
            <polygon
              points="350,4 395,62 495,12 462,80 610,55 505,112 655,155 495,165 550,214 405,180 350,216 290,180 155,212 205,162 45,152 190,110 85,55 235,80 205,14 305,62"
              fill="#FFF8EF"
              stroke="#161616"
              strokeWidth="5"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-6 flex items-center justify-between gap-6">
          {/* Left: Official Mascot Burst Frame + ComicSparks */}
          <div className="relative flex items-center shrink-0">
            <div className="relative h-28 w-28 lg:h-34 lg:w-34 overflow-hidden rounded-full border-[3px] border-[#161616] bg-[#FCEBD5] shadow-[4px_4px_0_#161616]">
              <Image
                src="/brand/bloxpop-mascot.png"
                alt="Maskot BLOXPOP"
                fill
                sizes="136px"
                className="object-cover object-top scale-110"
                priority
              />
            </div>
            <ComicSparks flip className="ml-1 -mt-12" />
          </div>

          {/* Center: Expressive Comic Title + Tilted White Subtitle Pill */}
          <div className="flex flex-col items-center text-center min-w-0 flex-1">
            <h1 className="text-3xl lg:text-5xl text-white bp-comic-title tracking-tight">
              Top Up{" "}
              <span className="text-[#FFCC00] inline-block">{gameConfig.shortName}</span>
            </h1>
            <div className="mt-2.5 -rotate-1 inline-flex items-center gap-2 rounded-2xl border-[2.5px] border-[#161616] bg-white px-4 py-1.5 shadow-[3px_3px_0_#161616] max-w-xl">
              <p className="text-xs lg:text-sm font-black text-[#161616] leading-snug">
                {gameConfig.tagline}
              </p>
            </div>
          </div>

          {/* Right: Stylized Currency Cluster */}
          <div className="relative flex items-center justify-end gap-1.5 shrink-0">
            <div className="rounded-2xl border-[3px] border-[#161616] bg-white p-2.5 shadow-[4px_4px_0_#161616] rotate-3">
              <CurrencyIcon gameId={gameConfig.id} size="lg" />
            </div>
            <ComicSparks className="-ml-2 -mt-14" />
          </div>
        </div>
      </div>

      {/* === MOBILE BANNER (< md): Halftone Blue + Tilted Red/Yellow Title + Mascot === */}
      <div className="md:hidden relative overflow-hidden bp-halftone-blue px-4 pt-5 pb-7">
        {/* Bottom Red Diagonal Accent Strip */}
        <div
          className="absolute inset-x-0 bottom-0 h-10 bp-halftone-red border-t-[2.5px] border-[#161616] pointer-events-none"
          style={{ clipPath: "polygon(0 45%, 100% 0, 100% 100%, 0 100%)" }}
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center justify-between gap-3">
          {/* Left: Eyebrow + Comic Title + Subtitle Pill */}
          <div className="min-w-0 flex-1">
            <div className="inline-block -rotate-3 rounded-lg border-2 border-[#161616] bg-[#FF3030] px-2.5 py-0.5 text-[10px] font-black tracking-wider uppercase text-white shadow-[2px_2px_0_#161616]">
              TOP UP
            </div>

            <div className="mt-1.5 flex items-center gap-1.5">
              <div className="inline-block -rotate-2 rounded-xl border-[2.5px] border-[#161616] bg-[#FFCC00] px-3 py-1 shadow-[3px_3px_0_#161616]">
                <h1 className="text-2xl min-[380px]:text-3xl font-black uppercase tracking-tight text-white bp-comic-title leading-none">
                  {gameConfig.shortName}
                </h1>
              </div>
              <ComicSparks className="h-5 w-5 -mt-4" />
            </div>

            <div className="mt-2.5 inline-block -rotate-1 rounded-xl border-2 border-[#161616] bg-white px-3 py-1 shadow-[2px_2px_0_#161616] max-w-full">
              <p className="text-[11px] font-black text-[#161616] leading-snug line-clamp-2">
                {gameConfig.tagline}
              </p>
            </div>
          </div>

          {/* Right: Mascot Frame + Currency Badge */}
          <div className="relative shrink-0">
            <div className="relative h-28 w-28 min-[380px]:h-32 min-[380px]:w-32 overflow-hidden rounded-2xl border-[2.5px] border-[#161616] bg-[#FCEBD5] shadow-[4px_4px_0_#161616]">
              <Image
                src="/brand/bloxpop-mascot.png"
                alt="Maskot BLOXPOP"
                fill
                sizes="128px"
                className="object-cover object-top scale-105"
                priority
              />
            </div>
            <div className="absolute -bottom-2 -left-2 rounded-xl border-2 border-[#161616] bg-white p-1 shadow-[2px_2px_0_#161616]">
              <CurrencyIcon gameId={gameConfig.id} size="sm" className="h-6 w-6" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
