"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight, Flame } from "lucide-react";
import { formatRupiah, cn } from "@/lib/utils";
import type { UniversalGamePackage } from "@/services/defaults";
import { ComicSparks, CurrencyIcon } from "@/components/ui/ComicAccents";

export function RobloxSpotlightSection({
  packages,
}: {
  packages: UniversalGamePackage[];
}) {
  const defaultSelected =
    packages.find((p) => p.popular) || packages[0] || {
      id: "rbx-2000",
      name: "2.000 Robux",
      amount: 2000,
      price: 35000,
    };

  const [selectedId, setSelectedId] = useState(defaultSelected.id);
  const selected =
    packages.find((p) => p.id === selectedId) || defaultSelected;

  if (packages.length === 0) return null;

  return (
    <section
      id="robux"
      className="w-full max-w-full overflow-hidden py-8 sm:py-10 scroll-mt-18"
      aria-label="Pilihan Cepat Robux"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border-[3px] border-[#161616] bg-white shadow-[6px_6px_0_#161616] p-4 sm:p-6 lg:p-7">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center gap-2.5 mb-5 sm:mb-6">
            <span className="bp-ribbon-red rounded-full px-3.5 py-1 text-[11px] font-black uppercase tracking-wider">
              FOKUS UTAMA • ROBLOX
            </span>
            <div className="bp-ribbon-yellow inline-block rounded-xl px-4 py-1">
              <h2 className="text-lg sm:text-2xl font-black text-[#161616] skew-x-[6deg]">
                Pilih Paket Robux
              </h2>
            </div>
            <ComicSparks className="hidden sm:block" />
          </div>

          {/* Interactive Package Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-3 gap-y-4 sm:gap-4 pt-1">
            {packages.map((item) => {
              const isSelected = selected.id === item.id;
              const isBestSeller = Boolean(item.popular || item.price === 100000);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    "relative rounded-2xl border-[2.5px] border-[#161616] p-3 pt-4 text-center transition-all duration-150 cursor-pointer flex flex-col items-center justify-between min-w-0",
                    isSelected
                      ? cn("bg-[#FFCC00] shadow-[4px_4px_0_#161616] -translate-y-0.5", isBestSeller && "ring-2 ring-[#164BCB]")
                      : isBestSeller
                        ? "bg-[#FFF0B3] ring-2 ring-[#FFCC00] shadow-[4px_4px_0_#161616] hover:bg-[#FFE680]"
                        : "bg-[#FFF8EF] hover:bg-white hover:shadow-[3px_3px_0_#161616]"
                  )}
                >
                  {isBestSeller && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-1 whitespace-nowrap rounded-full border-2 border-[#161616] bg-[#164BCB] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white shadow-[2px_2px_0_#161616]">
                      <Flame className="h-3 w-3 text-[#FFCC00] fill-[#FFCC00]" aria-hidden="true" />
                      Best Seller
                    </span>
                  )}

                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-2 -right-2 z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#161616] bg-[#FF3030] text-white shadow-[1px_1px_0_#161616]"
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                  )}

                  <div className="mt-0.5 mb-1.5 flex items-center justify-center">
                    <CurrencyIcon gameId="roblox" size="md" />
                  </div>

                  <div className="text-sm sm:text-base font-black tracking-tight text-[#161616] leading-tight line-clamp-2">
                    {item.name}
                  </div>

                  <div className="mt-2.5 w-full rounded-full border-[2px] border-[#161616] bg-[#FF3030] px-2.5 py-1 text-xs sm:text-sm font-black text-white">
                    {formatRupiah(item.price)}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Bottom Action Bar */}
          <div className="mt-5 sm:mt-6 rounded-2xl border-[2.5px] border-[#161616] bg-[#FFF0B3] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-baseline justify-between sm:justify-start gap-2 sm:gap-3">
              <span className="text-xs sm:text-sm font-bold text-[#161616]">
                Paket terpilih:{" "}
                <strong className="font-black">{selected.name}</strong>
              </span>
              <span className="text-lg sm:text-xl font-black text-[#FF3030]">
                {formatRupiah(selected.price)}
              </span>
            </div>

            <Link
              href={`/topup/roblox?package=${encodeURIComponent(selected.id)}`}
              prefetch={false}
              className="bp-brutal-btn-hero inline-flex items-center justify-center gap-2 rounded-2xl px-5 sm:px-6 py-3 text-xs sm:text-sm font-black cursor-pointer shrink-0"
            >
              <span>Lanjut Top Up {selected.name}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
