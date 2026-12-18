"use client";

import { useMemo, useState } from "react";
import { Star, CheckCircle, Pause, Play } from "lucide-react";
import { ComicSparks } from "@/components/ui/ComicAccents";

export interface Testimonial {
  name: string;
  quote: string;
  game?: string;
  robux?: number;
  time?: string;
}

function TestimonialCard({ item }: { item: Testimonial }) {
  const isUsername = item.name.includes("_") || item.name.includes(".");
  const badgeLabel =
    item.game?.trim() ||
    (item.robux && item.robux > 0
      ? `${item.robux.toLocaleString("id-ID")} Robux`
      : "");

  return (
    <div className="w-[260px] sm:w-[340px] shrink-0 rounded-2xl bp-brutal-card-sm p-4 sm:p-5 transition-all duration-200 hover:border-[#164BCB] flex flex-col justify-between select-none">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-0.5 text-[#FFCC00]">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ))}
          </div>
          {item.time && (
            <span className="text-[11px] font-bold text-[#4A4A57]">
              {item.time}
            </span>
          )}
        </div>

        <blockquote className="text-xs sm:text-sm text-[#161616] leading-relaxed italic line-clamp-3 font-medium">
          “{item.quote}”
        </blockquote>
      </div>

      <div className="mt-3.5 pt-3 border-t-2 border-[#161616]/15 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 truncate">
          <CheckCircle className="h-3.5 w-3.5 text-[#164BCB] shrink-0" />
          <span
            className={`text-xs font-black truncate text-[#161616] ${
              isUsername ? "font-mono tracking-tight" : ""
            }`}
          >
            {item.name}
          </span>
        </div>

        {badgeLabel && (
          <span className="shrink-0 text-[10px] font-black text-[#161616] rounded-full bg-[#FFCC00] px-2.5 py-0.5 border border-[#161616]">
            {badgeLabel}
          </span>
        )}
      </div>
    </div>
  );
}

export function Testimonials({ items }: { items: Testimonial[] }) {
  const [paused, setPaused] = useState(false);
  const validItems = useMemo(() => {
    return Array.isArray(items)
      ? items.filter((it) => it && (it.quote?.trim() || it.name?.trim()))
      : [];
  }, [items]);

  if (!validItems.length) return null;

  // Split into 2 rows for bidirectional marquee
  const mid = Math.ceil(validItems.length / 2);
  const row1 = validItems.slice(0, mid);
  const row2 = validItems.slice(mid);

  // Duplicate arrays to achieve seamless infinite looping
  const marqueeRow1 = [...row1, ...row1];
  const marqueeRow2 = row2.length > 0 ? [...row2, ...row2] : [];

  return (
    <section
      className="w-full max-w-full min-w-0 overflow-hidden border-t-[3px] border-[#161616] py-12 sm:py-20 bg-[#FFF8EF]"
      aria-label="Ulasan pelanggan"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 mb-8 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="bp-ribbon-red rounded-full px-3.5 py-1 text-[11px] font-black uppercase tracking-wider">
            Komunitas BLOXPOP
          </span>
          <ComicSparks className="h-5 w-5" />
        </div>
        <div className="flex items-center justify-center sm:justify-start gap-2.5">
          <div className="bp-ribbon-yellow inline-block rounded-xl px-4 py-1.5">
            <h2 className="text-xl sm:text-3xl text-[#161616] font-black tracking-tight skew-x-[6deg]">
              Cerita Pembeli BLOXPOP
            </h2>
          </div>
          <ComicSparks className="hidden sm:block" />
        </div>
        <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-medium text-[#4A4A57] max-w-xl mx-auto sm:mx-0">
            Ulasan pelanggan yang dibagikan di BLOXPOP.
          </p>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="self-center sm:self-auto inline-flex items-center gap-1.5 rounded-full border-2 border-[#161616] bg-white px-3.5 py-1.5 text-xs font-black text-[#161616] shadow-[2px_2px_0_#161616] hover:bg-[#FFCC00] transition-colors cursor-pointer"
          >
            {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{paused ? "Putar ulasan" : "Jeda ulasan"}</span>
          </button>
        </div>
      </div>

      {/* Marquee Container strictly isolated with overflow-hidden and min-w-0 */}
      <div data-paused={paused ? "true" : "false"} className="relative w-full max-w-full min-w-0 overflow-hidden space-y-4">
        {/* Left & Right Gradient Shadows */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-28 bg-gradient-to-r from-[#FFF8EF] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-28 bg-gradient-to-l from-[#FFF8EF] to-transparent z-10" />

        {/* Row 1: Leftward Infinite Marquee */}
        <div className="w-full max-w-full min-w-0 overflow-hidden py-1">
          <div
            className="animate-marquee-left flex gap-3.5 sm:gap-4 px-2"
            style={{ animationDuration: `${Math.max(45, row1.length * 7)}s` }}
          >
            {marqueeRow1.map((item, idx) => (
              <TestimonialCard key={`r1-${idx}`} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2: Rightward Infinite Marquee */}
        {marqueeRow2.length > 0 && (
          <div className="w-full max-w-full min-w-0 overflow-hidden py-1">
            <div
              className="animate-marquee-right flex gap-3.5 sm:gap-4 px-2"
              style={{ animationDuration: `${Math.max(45, row2.length * 7)}s` }}
            >
              {marqueeRow2.map((item, idx) => (
                <TestimonialCard key={`r2-${idx}`} item={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
